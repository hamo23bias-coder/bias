import { Router, type IRouter } from "express";
import { db, apiKeysTable } from "@workspace/db";
import { eq, and, lt, sql } from "drizzle-orm";
import { createHash, randomBytes } from "crypto";
import {
  AiChatBody,
  CreateApiKeyBody,
  ApiKeyIdParams,
  ALLOWED_AI_MODELS,
  type AiChatValidatedInput,
  type CreateApiKeyValidatedInput,
  type ApiKeyIdParamsValidatedInput,
} from "@workspace/api-zod";
import { requireAuth, requireAdmin, type AuthRequest } from "../middlewares/auth";
import { logger } from "../lib/logger";
import { aiChatRateLimiter } from "../middlewares/rateLimit";
import { validateRequest, getValidated } from "../middlewares/validate";

const router: IRouter = Router();

const AI_REQUEST_TIMEOUT_MS = 15_000;

function hashKey(key: string): string {
  return createHash("sha256").update(key).digest("hex");
}

function generateApiKey(): string {
  return "bias_" + randomBytes(32).toString("hex");
}

async function refundUsageSlot(keyId: number): Promise<void> {
  try {
    await db
      .update(apiKeysTable)
      .set({
        usageCount: sql`GREATEST(${apiKeysTable.usageCount} - 1, 0)`,
      })
      .where(eq(apiKeysTable.id, keyId));
  } catch (refundErr) {
    logger.error(
      { keyId, errName: refundErr instanceof Error ? refundErr.name : typeof refundErr },
      "Failed to refund AI usage slot",
    );
  }
}

// POST /api/ai/chat — public endpoint, requires API key in body
router.post(
  "/ai/chat",
  aiChatRateLimiter,
  validateRequest({ body: AiChatBody }),
  async (_req, res): Promise<void> => {
    const {
      body: { message, apiKey, model: selectedModel, systemPrompt },
    } = getValidated<AiChatValidatedInput>(res);

    if (!ALLOWED_AI_MODELS.includes(selectedModel)) {
      res.status(400).json({ error: "Unsupported AI model" });
      return;
    }

    const keyHash = hashKey(apiKey);
    const openAiApiKey = process.env.OPENAI_API_KEY?.trim();

    // In demo mode (no OPENAI_API_KEY), verify key status without consuming usage quota
    if (!openAiApiKey) {
      const [existingKey] = await db
        .select({
          active: apiKeysTable.active,
          usageCount: apiKeysTable.usageCount,
          usageLimit: apiKeysTable.usageLimit,
        })
        .from(apiKeysTable)
        .where(eq(apiKeysTable.keyHash, keyHash));

      if (!existingKey || !existingKey.active) {
        res.status(401).json({ error: "Invalid or inactive API key" });
        return;
      }

      logger.warn("OPENAI_API_KEY not configured, returning mock response without charging usage");
      res.json({
        reply: `[Demo mode — OPENAI_API_KEY not set] You said: "${message}"`,
        model: selectedModel,
        usageCount: existingKey.usageCount,
        usageLimit: existingKey.usageLimit,
      });
      return;
    }

    // Atomically verify active key + reserve 1 usage slot under usageLimit
    const [reserved] = await db
      .update(apiKeysTable)
      .set({
        usageCount: sql`${apiKeysTable.usageCount} + 1`,
        lastUsedAt: new Date(),
      })
      .where(
        and(
          eq(apiKeysTable.keyHash, keyHash),
          eq(apiKeysTable.active, true),
          lt(apiKeysTable.usageCount, apiKeysTable.usageLimit),
        ),
      )
      .returning({
        id: apiKeysTable.id,
        usageCount: apiKeysTable.usageCount,
        usageLimit: apiKeysTable.usageLimit,
      });

    if (!reserved) {
      const [existingKey] = await db
        .select({
          active: apiKeysTable.active,
        })
        .from(apiKeysTable)
        .where(eq(apiKeysTable.keyHash, keyHash));

      if (!existingKey || !existingKey.active) {
        res.status(401).json({ error: "Invalid or inactive API key" });
        return;
      }

      res.status(429).json({ error: "Usage limit exceeded for this API key" });
      return;
    }

    let reply = "";
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), AI_REQUEST_TIMEOUT_MS);

    try {
      const response = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${openAiApiKey}`,
          "Content-Type": "application/json",
        },
        signal: controller.signal,
        body: JSON.stringify({
          model: selectedModel,
          messages: [
            ...(systemPrompt ? [{ role: "system", content: systemPrompt }] : []),
            { role: "user", content: message },
          ],
        }),
      });

      if (!response.ok) {
        await refundUsageSlot(reserved.id);
        logger.error({ status: response.status }, "OpenAI API error");
        res.status(502).json({ error: "AI service error" });
        return;
      }

      const data = (await response.json()) as {
        choices?: { message?: { content?: string } }[];
      };
      reply = data?.choices?.[0]?.message?.content ?? "";
    } catch (err) {
      await refundUsageSlot(reserved.id);
      const isTimeout = err instanceof Error && err.name === "AbortError";
      logger.error(
        { errName: err instanceof Error ? err.name : typeof err, isTimeout },
        "OpenAI request failed",
      );
      if (isTimeout) {
        res.status(504).json({ error: "AI service timed out" });
        return;
      }
      res.status(502).json({ error: "AI service unavailable" });
      return;
    } finally {
      clearTimeout(timeoutId);
    }

    res.json({
      reply,
      model: selectedModel,
      usageCount: reserved.usageCount,
      usageLimit: reserved.usageLimit,
    });
  },
);

// GET /api/admin/api-keys
router.get("/admin/api-keys", requireAuth, requireAdmin, async (_req: AuthRequest, res): Promise<void> => {
  const keys = await db
    .select({
      id: apiKeysTable.id,
      clientName: apiKeysTable.clientName,
      keyPrefix: apiKeysTable.keyPrefix,
      usageCount: apiKeysTable.usageCount,
      usageLimit: apiKeysTable.usageLimit,
      active: apiKeysTable.active,
      notes: apiKeysTable.notes,
      createdAt: apiKeysTable.createdAt,
      lastUsedAt: apiKeysTable.lastUsedAt,
    })
    .from(apiKeysTable)
    .orderBy(apiKeysTable.createdAt);

  res.json(keys);
});

// POST /api/admin/api-keys
router.post(
  "/admin/api-keys",
  requireAuth,
  requireAdmin,
  validateRequest({ body: CreateApiKeyBody }),
  async (req: AuthRequest, res): Promise<void> => {
    const {
      body: { clientName, usageLimit, notes },
    } = getValidated<CreateApiKeyValidatedInput>(res);

    const key = generateApiKey();
    const keyHash = hashKey(key);
    const keyPrefix = key.slice(0, 12);

    const [record] = await db
      .insert(apiKeysTable)
      .values({
        clientName,
        keyHash,
        keyPrefix,
        usageLimit,
        notes: notes ?? null,
      })
      .returning();

    req.log.info({ id: record.id, clientName }, "API key created");

    res.status(201).json({
      id: record.id,
      clientName: record.clientName,
      keyPrefix: record.keyPrefix,
      key, // shown only once
      usageLimit: record.usageLimit,
    });
  },
);

// DELETE /api/admin/api-keys/:id
router.delete(
  "/admin/api-keys/:id",
  requireAuth,
  requireAdmin,
  validateRequest({ params: ApiKeyIdParams }),
  async (req: AuthRequest, res): Promise<void> => {
    const {
      params: { id },
    } = getValidated<never, never, ApiKeyIdParamsValidatedInput>(res);

    const [deleted] = await db
      .update(apiKeysTable)
      .set({ active: false })
      .where(eq(apiKeysTable.id, id))
      .returning();

    if (!deleted) {
      res.status(404).json({ error: "API key not found" });
      return;
    }

    req.log.info({ id }, "API key revoked");
    res.sendStatus(204);
  },
);

export default router;
