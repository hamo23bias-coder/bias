import { Router, type IRouter } from "express";
import { db, portfolioItemsTable } from "@workspace/db";
import {
  PortfolioIdParams,
  PortfolioItemValidatedBody,
  CreatePortfolioItemResponse,
  UpdatePortfolioItemResponse,
  type PortfolioIdParamsValidatedInput,
  type PortfolioItemValidatedInput,
} from "@workspace/api-zod";
import { eq } from "drizzle-orm";
import { requireAuth, requireAdmin, type AuthRequest } from "../middlewares/auth";
import { validateRequest, getValidated } from "../middlewares/validate";

const router: IRouter = Router();

// POST /api/admin/portfolio
router.post(
  "/admin/portfolio",
  requireAuth,
  requireAdmin,
  validateRequest({ body: PortfolioItemValidatedBody }),
  async (req: AuthRequest, res): Promise<void> => {
    const { body } = getValidated<PortfolioItemValidatedInput>(res);

    const [item] = await db
      .insert(portfolioItemsTable)
      .values({
        title: body.title,
        description: body.description,
        category: body.category,
        tags: body.tags,
        imageUrl: body.imageUrl,
        featured: body.featured,
        clientName: body.clientName ?? null,
        year: body.year ?? null,
      })
      .returning();

    req.log.info({ id: item.id }, "Portfolio item created");
    res.status(201).json(CreatePortfolioItemResponse.parse(item));
  },
);

// PUT /api/admin/portfolio/:id
router.put(
  "/admin/portfolio/:id",
  requireAuth,
  requireAdmin,
  validateRequest({ params: PortfolioIdParams, body: PortfolioItemValidatedBody }),
  async (req: AuthRequest, res): Promise<void> => {
    const {
      params: { id },
      body,
    } = getValidated<PortfolioItemValidatedInput, never, PortfolioIdParamsValidatedInput>(res);

    const [updated] = await db
      .update(portfolioItemsTable)
      .set({
        title: body.title,
        description: body.description,
        category: body.category,
        tags: body.tags,
        imageUrl: body.imageUrl,
        featured: body.featured,
        clientName: body.clientName ?? null,
        year: body.year ?? null,
      })
      .where(eq(portfolioItemsTable.id, id))
      .returning();

    if (!updated) {
      res.status(404).json({ error: "Portfolio item not found" });
      return;
    }

    req.log.info({ id }, "Portfolio item updated");
    res.json(UpdatePortfolioItemResponse.parse(updated));
  },
);

// DELETE /api/admin/portfolio/:id
router.delete(
  "/admin/portfolio/:id",
  requireAuth,
  requireAdmin,
  validateRequest({ params: PortfolioIdParams }),
  async (req: AuthRequest, res): Promise<void> => {
    const {
      params: { id },
    } = getValidated<never, never, PortfolioIdParamsValidatedInput>(res);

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
  },
);

export default router;
