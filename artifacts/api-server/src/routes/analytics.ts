import { createHash } from "node:crypto";
import { Router, type IRouter } from "express";
import { db, pageViewsTable, projectRequestsTable } from "@workspace/db";
import { gte, sql, desc, count, countDistinct } from "drizzle-orm";
import {
  TrackPageViewBody,
  GetAnalyticsQueryParams,
  type TrackPageViewValidatedInput,
  type GetAnalyticsQueryValidatedInput,
} from "@workspace/api-zod";
import { requireAuth, requireAdmin, type AuthRequest } from "../middlewares/auth";
import { pageviewRateLimiter } from "../middlewares/rateLimit";
import { validateRequest, getValidated } from "../middlewares/validate";

const router: IRouter = Router();

// POST /api/analytics/pageview
router.post(
  "/analytics/pageview",
  pageviewRateLimiter,
  validateRequest({ body: TrackPageViewBody }),
  async (req, res): Promise<void> => {
    const {
      body: { path, referrer, sessionId },
    } = getValidated<TrackPageViewValidatedInput>(res);

    const rawIp = req.ip || req.socket.remoteAddress || null;
    const utcDaySalt = new Date().toISOString().slice(0, 10);
    const hashedIp = rawIp
      ? `ip_${createHash("sha256").update(`${utcDaySalt}:${rawIp}`).digest("hex").slice(0, 16)}`
      : null;
    const rawUserAgent = Array.isArray(req.headers["user-agent"])
      ? req.headers["user-agent"][0]
      : req.headers["user-agent"];
    const userAgent =
      typeof rawUserAgent === "string" && rawUserAgent.trim().length > 0
        ? rawUserAgent.trim().slice(0, 512)
        : null;

    await db.insert(pageViewsTable).values({
      path,
      referrer: referrer ?? null,
      sessionId: sessionId ?? null,
      ip: hashedIp,
      userAgent,
    });

    res.status(201).json({ ok: true });
  },
);

// GET /api/admin/analytics
router.get(
  "/admin/analytics",
  requireAuth,
  requireAdmin,
  validateRequest({ query: GetAnalyticsQueryParams }),
  async (_req: AuthRequest, res): Promise<void> => {
    const {
      query: { days },
    } = getValidated<never, GetAnalyticsQueryValidatedInput>(res);

    const since = new Date(Date.now() - days * 24 * 60 * 60 * 1000);

    // Total views, distinct visited paths, and distinct session visitors in period
    const [{ total, uniquePaths, uniqueVisitors }] = await db
      .select({
        total: count(),
        uniquePaths: countDistinct(pageViewsTable.path),
        uniqueVisitors: countDistinct(pageViewsTable.sessionId),
      })
      .from(pageViewsTable)
      .where(gte(pageViewsTable.createdAt, since));

    // Top 10 pages in period
    const pathRows = await db
      .select({ path: pageViewsTable.path, cnt: count().as("cnt") })
      .from(pageViewsTable)
      .where(gte(pageViewsTable.createdAt, since))
      .groupBy(pageViewsTable.path)
      .orderBy(desc(sql`cnt`))
      .limit(10);

    // Total leads in period
    const [{ leadsTotal }] = await db
      .select({ leadsTotal: count() })
      .from(projectRequestsTable)
      .where(gte(projectRequestsTable.createdAt, since));

    // Recent leads (last 7 days)
    const recentSince = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
    const [{ recentLeads }] = await db
      .select({ recentLeads: count() })
      .from(projectRequestsTable)
      .where(gte(projectRequestsTable.createdAt, recentSince));

    const conversionRate = total > 0 ? parseFloat(((leadsTotal / total) * 100).toFixed(2)) : 0;

    res.json({
      totalViews: total,
      uniquePaths,
      uniqueVisitors,
      topPages: pathRows.map((r) => ({ path: r.path, count: r.cnt })),
      conversionRate,
      leadsCount: leadsTotal,
      recentLeads,
    });
  },
);

export default router;
