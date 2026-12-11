import { Router, type IRouter } from "express";
import { db, portfolioItemsTable } from "@workspace/db";
import {
  CreatePortfolioItemBody,
  CreatePortfolioItemResponse,
  UpdatePortfolioItemBody,
  UpdatePortfolioItemResponse,
} from "@workspace/api-zod";
import { eq } from "drizzle-orm";
import { requireAuth, requireAdmin, type AuthRequest } from "../middlewares/auth";

const router: IRouter = Router();

function normalizePortfolioPayload(raw: unknown): Record<string, unknown> {
  const body = raw && typeof raw === "object" ? (raw as Record<string, unknown>) : {};
  return {
    ...body,
    tags: body.tags === undefined || body.tags === null ? [] : body.tags,
    imageUrl: body.imageUrl === undefined || body.imageUrl === null ? "" : body.imageUrl,
    featured: body.featured === undefined || body.featured === null ? false : body.featured,
  };
}

// POST /api/admin/portfolio
router.post("/admin/portfolio", requireAuth, requireAdmin, async (req: AuthRequest, res): Promise<void> => {
  const parsed = CreatePortfolioItemBody.safeParse(normalizePortfolioPayload(req.body));
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [item] = await db
    .insert(portfolioItemsTable)
    .values({
      title: parsed.data.title,
      description: parsed.data.description,
      category: parsed.data.category,
      tags: parsed.data.tags,
      imageUrl: parsed.data.imageUrl,
      featured: parsed.data.featured,
      clientName: parsed.data.clientName ?? null,
      year: parsed.data.year ?? null,
    })
    .returning();

  req.log.info({ id: item.id }, "Portfolio item created");
  res.status(201).json(CreatePortfolioItemResponse.parse(item));
});

// PUT /api/admin/portfolio/:id
router.put("/admin/portfolio/:id", requireAuth, requireAdmin, async (req: AuthRequest, res): Promise<void> => {
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const id = parseInt(raw, 10);
  if (isNaN(id)) {
    res.status(400).json({ error: "Invalid id" });
    return;
  }

  const parsed = UpdatePortfolioItemBody.safeParse(normalizePortfolioPayload(req.body));
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [updated] = await db
    .update(portfolioItemsTable)
    .set({
      title: parsed.data.title,
      description: parsed.data.description,
      category: parsed.data.category,
      tags: parsed.data.tags,
      imageUrl: parsed.data.imageUrl,
      featured: parsed.data.featured,
      clientName: parsed.data.clientName ?? null,
      year: parsed.data.year ?? null,
    })
    .where(eq(portfolioItemsTable.id, id))
    .returning();

  if (!updated) {
    res.status(404).json({ error: "Portfolio item not found" });
    return;
  }

  req.log.info({ id }, "Portfolio item updated");
  res.json(UpdatePortfolioItemResponse.parse(updated));
});

// DELETE /api/admin/portfolio/:id
router.delete("/admin/portfolio/:id", requireAuth, requireAdmin, async (req: AuthRequest, res): Promise<void> => {
  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const id = parseInt(raw, 10);
  if (isNaN(id)) {
    res.status(400).json({ error: "Invalid id" });
    return;
  }

  const [deleted] = await db
    .delete(portfolioItemsTable)
    .where(eq(portfolioItemsTable.id, id))
    .returning();

  if (!deleted) {
    res.status(404).json({ error: "Portfolio item not found" });
    return;
  }

  req.log.info({ id }, "Portfolio item deleted");
  res.sendStatus(204);
});

export default router;
