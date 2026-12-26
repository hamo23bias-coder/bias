import { Router, type IRouter, type Response } from "express";
import { z } from "@workspace/api-zod";
import { db, pageViewsTable, projectRequestsTable } from "@workspace/db";
import { count, countDistinct, desc, gte, sql } from "drizzle-orm";
import { requireAuth, requireAdmin, type AuthRequest } from "../middlewares/auth";
import { adminAiRateLimiter } from "../middlewares/rateLimit";
import {
  GEMINI_MODEL,
  ThinkingLevel,
  Type,
  classifyGeminiError,
  createGeminiClient,
  getGeminiKeyDiagnostic,
  isGeminiConfigured,
  withGeminiRetry,
  withTimeout,
} from "../lib/gemini";
import {
  GEMINI_4_HYDROGEN_PRICING,
  MAX_ADMIN_BI_INPUT_TOKENS,
  MAX_ADMIN_BI_OUTPUT_TOKENS,
  calculateTheoreticalMaxDailyCost,
  checkQuotaCooldown,
  consumeDailyQuota,
  enforceAdminBiTokenBudget,
  getDailyQuotaStatus,
} from "../lib/aiQuotaGuard";

const router: IRouter = Router();

const adminInsightsBodySchema = z
  .object({
    days: z.number().int().min(7).max(90).optional().default(30),
  })
  .strict()
  .optional();

/**
 * Redacts common PII patterns (emails and phone numbers) before passing free-text
 * goal excerpts to an upstream LLM provider.
 */
function redactPiiText(text: string): string {
  return text
    .replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, "[REDACTED_EMAIL]")
    .replace(/\+?\d[\d\s\-()]{6,}\d/g, "[REDACTED_PHONE]");
}

// GET /api/admin/ai/health
// Strictly read-only, zero-generation-token diagnostic check.
router.get(
  "/admin/ai/health",
  requireAuth,
  requireAdmin,
  async (_req: AuthRequest, res: Response): Promise<void> => {
    const publicDaily = getDailyQuotaStatus("public");
    const adminDaily = getDailyQuotaStatus("admin");
    const cooldown = checkQuotaCooldown();
    const costCeiling = calculateTheoreticalMaxDailyCost();
    const dataPolicyNotice = GEMINI_4_HYDROGEN_PRICING.freeTier;
    const keyDiag = getGeminiKeyDiagnostic();

    if (!keyDiag.configured) {
      res.json({
        configured: false,
        keyStatus: keyDiag.status,
        model: GEMINI_MODEL,
        modelVerified: false,
        errorCode: "GEMINI_API_KEY_MISSING",
        dailyQuota: { public: publicDaily, admin: adminDaily },
        theoreticalPaidCostCeiling: costCeiling,
        dataPolicyNotice,
        cooldown,
      });
      return;
    }

    try {
      const ai = createGeminiClient();
      const modelMeta = await withTimeout(
        ai.models.get({ model: GEMINI_MODEL }),
        10_000,
      );

      res.json({
        configured: true,
        keyStatus: keyDiag.status,
        model: GEMINI_MODEL,
        modelVerified: true,
        displayName: modelMeta.displayName ?? GEMINI_MODEL,
        inputTokenLimit: modelMeta.inputTokenLimit ?? null,
        outputTokenLimit: modelMeta.outputTokenLimit ?? null,
        supportedActions: modelMeta.supportedActions ?? [],
        thinkingLevel: ThinkingLevel.LOW,
        dailyQuota: { public: publicDaily, admin: adminDaily },
        theoreticalPaidCostCeiling: costCeiling,
        dataPolicyNotice,
        cooldown,
      });
    } catch (err) {
      const classified = classifyGeminiError(err);
      res.json({
        configured: true,
        keyStatus: keyDiag.status,
        model: GEMINI_MODEL,
        modelVerified: false,
        errorCode: classified.code,
        upstreamStatus: classified.upstreamStatus ?? null,
        upstreamReason: classified.upstreamReason ?? classified.message,
        dailyQuota: { public: publicDaily, admin: adminDaily },
        theoreticalPaidCostCeiling: costCeiling,
        dataPolicyNotice,
        cooldown,
      });
    }
  },
);

// POST /api/admin/ai/health/probe
// Active minimal generation probe moved off GET to enforce idempotency and rate limits.
router.post(
  "/admin/ai/health/probe",
  requireAuth,
  requireAdmin,
  adminAiRateLimiter,
  async (_req: AuthRequest, res: Response): Promise<void> => {
    const keyDiag = getGeminiKeyDiagnostic();
    if (!keyDiag.configured) {
      res.status(503).json({
        verified: false,
        errorCode: "GEMINI_API_KEY_MISSING",
      });
      return;
    }

    try {
      const ai = createGeminiClient();
      const gen = await withTimeout(
        ai.models.generateContent({
          model: GEMINI_MODEL,
          contents: "Reply with exactly: OK",
          config: { thinkingConfig: { thinkingLevel: ThinkingLevel.LOW } },
        }),
        15_000,
      );
      res.json({
        verified: Boolean(gen.text && gen.text.trim().length > 0),
        thinkingLevel: ThinkingLevel.LOW,
        usageMetadata: gen.usageMetadata ?? undefined,
      });
    } catch (probeErr) {
      const classifiedProbe = classifyGeminiError(probeErr);
      res.status(classifiedProbe.statusCode).json({
        verified: false,
        thinkingLevel: ThinkingLevel.LOW,
        errorCode: classifiedProbe.code,
        upstreamReason: classifiedProbe.upstreamReason,
      });
    }
  },
);

// POST /api/admin/ai/insights
// Read-only, on-demand Business Intelligence summary for Bias admin dashboard.
// Never mutates database records and never sends automated emails.
router.post(
  "/admin/ai/insights",
  requireAuth,
  requireAdmin,
  adminAiRateLimiter,
  async (req: AuthRequest, res: Response): Promise<void> => {
    const parsed = adminInsightsBodySchema.safeParse(req.body ?? {});
    if (!parsed.success) {
      res.status(400).json({ error: "Invalid request parameters" });
      return;
    }

    if (!isGeminiConfigured()) {
      res.status(503).json({
        code: "GEMINI_API_KEY_MISSING",
        error: "GEMINI_API_KEY is missing or still set to a placeholder value on the server.",
      });
      return;
    }

    const cooldown = checkQuotaCooldown();
    if (cooldown.active) {
      res.setHeader("Retry-After", String(cooldown.retryAfterSec));
      res.status(429).json({
        code: "AI_QUOTA_EXCEEDED",
        error: "AI service is cooling down after reaching upstream quota. Please try again shortly.",
        retryAfterSec: cooldown.retryAfterSec,
      });
      return;
    }

    const dailyQuota = consumeDailyQuota("admin");
    if (!dailyQuota.allowed) {
      res.status(429).json({
        code: "AI_DAILY_LIMIT_REACHED",
        error: "Daily admin AI insights limit reached. Try again after UTC midnight.",
        resetAtUtc: dailyQuota.resetAtUtc,
      });
      return;
    }

    const days = parsed.data?.days ?? 30;
    const since = new Date(Date.now() - days * 24 * 60 * 60 * 1000);

    try {
      const [{ totalViews, uniqueVisitors }] = await db
        .select({
          totalViews: count(),
          uniqueVisitors: countDistinct(pageViewsTable.sessionId),
        })
        .from(pageViewsTable)
        .where(gte(pageViewsTable.createdAt, since));

      const topPaths = await db
        .select({ path: pageViewsTable.path, cnt: count().as("cnt") })
        .from(pageViewsTable)
        .where(gte(pageViewsTable.createdAt, since))
        .groupBy(pageViewsTable.path)
        .orderBy(desc(sql`cnt`))
        .limit(15);

      // Select only bounded, privacy-minimized lead fields (omit raw name, email & phone from LLM prompt)
      const recentLeads = await db
        .select({
          id: projectRequestsTable.id,
          projectType: projectRequestsTable.projectType,
          industry: projectRequestsTable.industry,
          budget: projectRequestsTable.budget,
          goal: projectRequestsTable.goal,
          status: projectRequestsTable.status,
          createdAt: projectRequestsTable.createdAt,
        })
        .from(projectRequestsTable)
        .orderBy(desc(projectRequestsTable.createdAt))
        .limit(35);

      const totalLeads = recentLeads.length;
      if (totalViews === 0 && totalLeads === 0) {
        res.json({
          generatedAt: new Date().toISOString(),
          periodDays: days,
          emptyData: true,
          executiveSummary:
            "لا توجد زيارات مسجلة أو طلبات عملاء كافية بعد لتحليلها بالذكاء الاصطناعي. ستظهر التحليلات فور بدء استقبال الزيارات والطلبات.",
          divisionDemand: {
            biasTechCount: 0,
            biasMarketingCount: 0,
            aiStudioCount: 0,
            aiAssistantLeadCount: 0,
            insightAr: "بانتظار تسجيل أولى الزيارات والطلبات لتحديد توزيع الطلب الفعلي بين الأقسام.",
          },
          topCampaignAndPageSignals: [],
          recommendedActions: [
            "تحقق من إرسال أحداث الزيارات من الواجهة الأمامية أو قدّم طلب اختبار عبر نموذج بدء المشروع.",
          ],
          leadPriorities: [],
        });
        return;
      }

      const systemInstruction =
        "You are a senior Business Intelligence analyst for WBIAS. Output strictly factual Arabic analysis grounded ONLY in the supplied JSON numbers and leads. Never invent counts, conversion numbers, or fake leads. Classify leads into biasTechCount (Development), biasMarketingCount (Marketing), aiStudioCount (AI), and count how many have '[AI Assistant]' in projectType for aiAssistantLeadCount. Prioritize open ('new' or 'contacted') leads only as advisory suggestions.";

      const trafficSummary = {
        totalViews,
        uniqueVisitors,
        topPages: topPaths.map((p) => ({ path: p.path, views: p.cnt })),
      };

      const sanitizedLeads = recentLeads.map((l) => ({
        id: l.id,
        clientLabel: `Lead #${l.id}`,
        projectType: l.projectType.slice(0, 100),
        industry: l.industry.slice(0, 80),
        budget: l.budget ?? "غير محدد",
        status: l.status,
        goalExcerpt: redactPiiText(l.goal.slice(0, 220)),
        createdAt: l.createdAt.toISOString().slice(0, 10),
      }));

      const boundedBi = enforceAdminBiTokenBudget({
        systemInstruction,
        periodDays: days,
        traffic: trafficSummary,
        leads: sanitizedLeads,
      });

      const ai = createGeminiClient();
      const response = await withGeminiRetry(
        () =>
          withTimeout(
            ai.models.generateContent({
              model: GEMINI_MODEL,
              contents: [
                "حلّل بيانات الأداء والعملاء المحتملين التالية لمنصة WBIAS وأقسامها (WBIAS Development وWBIAS Studio وWBIAS Digital) وأنتج تقريراً تنفيذياً دقيقاً باللغة العربية.",
                boundedBi.boundedDatasetJson,
              ].join("\n\n"),
          config: {
            systemInstruction,
            thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
            maxOutputTokens: MAX_ADMIN_BI_OUTPUT_TOKENS,
            responseMimeType: "application/json",
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                executiveSummary: {
                  type: Type.STRING,
                  description: "Concise 2-4 sentence Arabic executive summary grounded in the actual numbers.",
                },
                divisionDemand: {
                  type: Type.OBJECT,
                  properties: {
                    biasTechCount: { type: Type.INTEGER },
                    biasMarketingCount: { type: Type.INTEGER },
                    aiStudioCount: { type: Type.INTEGER },
                    aiAssistantLeadCount: { type: Type.INTEGER },
                    insightAr: { type: Type.STRING },
                  },
                  required: [
                    "biasTechCount",
                    "biasMarketingCount",
                    "aiStudioCount",
                    "aiAssistantLeadCount",
                    "insightAr",
                  ],
                },
                topCampaignAndPageSignals: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                  description: "Up to 4 factual observations connecting top pages/campaigns with demand.",
                },
                recommendedActions: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                  description: "Up to 3 concrete advisory actions for the WBIAS team.",
                },
                leadPriorities: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      leadId: { type: Type.INTEGER },
                      clientLabel: { type: Type.STRING },
                      priority: { type: Type.STRING, description: "high, medium, or low" },
                      recommendedDivision: { type: Type.STRING },
                      conciseSummaryAr: { type: Type.STRING },
                      suggestedNextStepAr: { type: Type.STRING },
                    },
                    required: [
                      "leadId",
                      "clientLabel",
                      "priority",
                      "recommendedDivision",
                      "conciseSummaryAr",
                      "suggestedNextStepAr",
                    ],
                  },
                },
              },
              required: [
                "executiveSummary",
                "divisionDemand",
                "topCampaignAndPageSignals",
                "recommendedActions",
                "leadPriorities",
              ],
            },
          },
        }),
            24_000,
          ),
        { maxAttempts: 3, baseDelayMs: 350 },
      );

      const rawText = response.text?.trim();
      if (!rawText) {
        res.status(502).json({
          code: "AI_UPSTREAM_ERROR",
          error: "Empty structured response from Gemini.",
        });
        return;
      }

      const parsedInsight = JSON.parse(rawText);

      res.json({
        generatedAt: new Date().toISOString(),
        periodDays: days,
        emptyData: false,
        tokenBudget: {
          maxInputTokens: MAX_ADMIN_BI_INPUT_TOKENS,
          maxOutputTokens: MAX_ADMIN_BI_OUTPUT_TOKENS,
          estimatedInputTokens: boundedBi.estimatedInputTokens,
          includedLeadsCount: boundedBi.includedLeadsCount,
        },
        dataPolicyNoticeAr: GEMINI_4_HYDROGEN_PRICING.freeTier.dataPolicyNoticeAr,
        usage: response.usageMetadata ?? undefined,
        ...parsedInsight,
      });
    } catch (err) {
      const classified = classifyGeminiError(err);
      req.log.error(
        {
          code: classified.code,
          statusCode: classified.statusCode,
          upstreamStatus: classified.upstreamStatus,
          upstreamReason: classified.upstreamReason,
        },
        "Admin AI insights failed",
      );
      res.status(classified.statusCode).json({
        code: classified.code,
        error: classified.message,
        ...(process.env.NODE_ENV !== "production" && classified.upstreamReason
          ? {
              upstreamStatus: classified.upstreamStatus,
              upstreamReason: classified.upstreamReason,
            }
          : {}),
      });
    }
  },
);

export default router;
