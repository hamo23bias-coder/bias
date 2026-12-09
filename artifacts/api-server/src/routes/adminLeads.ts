import { Router, type IRouter } from "express";
import { db, projectRequestsTable } from "@workspace/db";
import { eq, desc } from "drizzle-orm";
import {
  ListLeadsQueryParams,
  LeadIdParams,
  UpdateLeadStatusBody,
  type ListLeadsQueryValidatedInput,
  type LeadIdParamsValidatedInput,
  type UpdateLeadStatusValidatedInput,
} from "@workspace/api-zod";
import { requireAuth, requireAdmin, type AuthRequest } from "../middlewares/auth";
import { validateRequest, getValidated } from "../middlewares/validate";

const router: IRouter = Router();

// GET /api/admin/leads
router.get(
  "/admin/leads",
  requireAuth,
  requireAdmin,
  validateRequest({ query: ListLeadsQueryParams }),
  async (_req: AuthRequest, res): Promise<void> => {
    const {
      query: { status },
    } = getValidated<never, ListLeadsQueryValidatedInput>(res);

    const rows = status
      ? await db
          .select()
          .from(projectRequestsTable)
          .where(eq(projectRequestsTable.status, status))
          .orderBy(desc(projectRequestsTable.createdAt))
      : await db
          .select()
          .from(projectRequestsTable)
          .orderBy(desc(projectRequestsTable.createdAt));

    res.json(rows);
  },
);

// PATCH /api/admin/leads/:id/status
router.patch(
  "/admin/leads/:id/status",
  requireAuth,
  requireAdmin,
  validateRequest({ params: LeadIdParams, body: UpdateLeadStatusBody }),
  async (req: AuthRequest, res): Promise<void> => {
    const {
      params: { id },
      body: { status, notes },
    } = getValidated<UpdateLeadStatusValidatedInput, never, LeadIdParamsValidatedInput>(res);

    const updateData: { status: string; notes?: string | null } = { status };
    if (notes !== undefined) updateData.notes = notes;

    const [updated] = await db
      .update(projectRequestsTable)
      .set(updateData)
      .where(eq(projectRequestsTable.id, id))
      .returning();

    if (!updated) {
      res.status(404).json({ error: "Lead not found" });
      return;
    }

    req.log.info({ id, status }, "Lead status updated");
    res.json(updated);
  },
);

export default router;
