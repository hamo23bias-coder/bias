import { Router, type IRouter, type Response } from "express";
import { z } from "@workspace/api-zod";
import {
  pool,
  db,
  pageViewsTable,
  projectRequestsTable,
  portfolioItemsTable,
  blogPostsTable,
  apiKeysTable,
  adminUsersTable,
} from "@workspace/db";
import { desc, gte } from "drizzle-orm";
import { requireAuth, requireAdmin, type AuthRequest } from "../middlewares/auth";
import { isGeminiConfigured } from "../lib/gemini";

const router: IRouter = Router();

const MAX_RANGE_DAYS = 365;
const MAX_SCANNED_PAGE_VIEWS = 50_000;
const DAY_MS = 24 * 60 * 60 * 1000;
const HOUR_MS = 60 * 60 * 1000;
const INACTIVE_ROLES = new Set(["inactive", "disabled", "suspended"]);

const OverviewQuerySchema = z
  .object({
    range: z.enum(["today", "7d", "30d", "90d", "custom"]).optional().default("30d"),
    from: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/, "from must be YYYY-MM-DD")
      .optional(),
    to: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/, "to must be YYYY-MM-DD")
      .optional(),
  })
  .strict();

type DivisionKey = "marketing" | "ai" | "tech" | "core";
type LeadDivisionKey = "marketing" | "ai" | "tech" | "aiAssistant";

interface ResolvedRange {
  key: "today" | "7d" | "30d" | "90d" | "custom";
  start: Date;
  end: Date;
  prevStart: Date;
  prevEnd: Date;
  granularity: "hour" | "day";
  daysCount: number;
}

function resolveDateRange(input: z.infer<typeof OverviewQuerySchema>): ResolvedRange | { error: string } {
  const now = new Date();

  if (input.range === "today") {
    const start = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate(), 0, 0, 0, 0));
    const end = now;
    const prevStart = new Date(start.getTime() - DAY_MS);
    const prevEnd = new Date(end.getTime() - DAY_MS);
    return { key: "today", start, end, prevStart, prevEnd, granularity: "hour", daysCount: 1 };
  }

  if (input.range === "custom") {
    if (!input.from || !input.to) {
      return { error: "Custom range requires both 'from' and 'to' (YYYY-MM-DD)." };
    }
    const start = new Date(`${input.from}T00:00:00.000Z`);
    const end = new Date(`${input.to}T23:59:59.999Z`);
    if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
      return { error: "Invalid custom date values." };
    }
    if (start.getTime() > end.getTime()) {
      return { error: "'from' date must be on or before 'to' date." };
    }
    const spanMs = end.getTime() - start.getTime();
    const daysCount = Math.max(1, Math.ceil(spanMs / DAY_MS));
    if (daysCount > MAX_RANGE_DAYS) {
      return { error: `Custom range cannot exceed ${MAX_RANGE_DAYS} days.` };
    }
    const prevEnd = new Date(start.getTime() - 1);
    const prevStart = new Date(prevEnd.getTime() - spanMs);
    return {
      key: "custom",
      start,
      end,
      prevStart,
      prevEnd,
      granularity: daysCount <= 2 ? "hour" : "day",
      daysCount,
    };
  }

  const daysCount = input.range === "7d" ? 7 : input.range === "90d" ? 90 : 30;
  const startOfTodayUtc = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate(), 0, 0, 0, 0);
  const start = new Date(startOfTodayUtc - (daysCount - 1) * DAY_MS);
  const end = now;
  const durationMs = end.getTime() - start.getTime();
  const prevEnd = new Date(start.getTime() - 1);
  const prevStart = new Date(prevEnd.getTime() - durationMs);

  return {
    key: input.range,
    start,
    end,
    prevStart,
    prevEnd,
    granularity: "day",
    daysCount,
  };
}

function calcDeltaPct(current: number, previous: number): number | null {
  if (previous === 0) return null;
  return Number((((current - previous) / previous) * 100).toFixed(1));
}

function classifyPathDivision(rawPath: string): DivisionKey {
  const path = (rawPath || "/").toLowerCase();
  if (path.startsWith("/marketing")) return "marketing";
  if (path.startsWith("/ai-studio")) return "ai";
  if (path.startsWith("/services") || path.startsWith("/work") || path.startsWith("/start-project")) {
    return "tech";
  }
  return "core";
}

function classifyLeadDivision(projectType: string): LeadDivisionKey {
  const lower = (projectType || "").toLowerCase();
  if (lower.includes("[ai assistant")) return "aiAssistant";
  if (lower.includes("[bias marketing]") || lower.includes("marketing") || lower.includes("تسويق")) {
    return "marketing";
  }
  if (lower.includes("ai") || lower.includes("ذكاء") || lower.includes("agent") || lower.includes("llm")) {
    return "ai";
  }
  return "tech";
}

function classifyTrafficSource(referrer: string | null | undefined): string {
  const raw = (referrer ?? "").trim();
  if (!raw) return "Direct";
  try {
    const parsed = new URL(raw);
    const host = parsed.hostname.toLowerCase().replace(/^www\./, "");
    if (!host) return "Direct";
    if (
      host === "wbias.com" ||
      host.endsWith(".wbias.com") ||
      host.includes("bias-api-server.vercel.app") ||
      host === "bias.tech" ||
      host.endsWith(".bias.tech")
    ) {
      return "Internal";
    }
    if (host.includes("google.")) return "Google";
    if (host.includes("bing.") || host.includes("yahoo.") || host.includes("duckduckgo.")) return "Search (Other)";
    if (
      host.includes("facebook.") ||
      host.includes("fb.") ||
      host.includes("instagram.") ||
      host.includes("linkedin.") ||
      host.includes("tiktok.") ||
      host.includes("twitter.") ||
      host === "x.com" ||
      host === "t.co" ||
      host.includes("youtube.")
    ) {
      return "Social";
    }
    if (host.includes("whatsapp.") || host.includes("t.me") || host.includes("telegram.")) return "Messaging";
    return host;
  } catch {
    return "Other Referral";
  }
}

function classifyDevice(userAgent: string | null | undefined): "Desktop" | "Mobile" | "Tablet" | "Bot" | "Unknown" {
  const ua = (userAgent ?? "").toLowerCase();
  if (!ua) return "Unknown";
  if (/bot|crawler|spider|preview|lighthouse|curl|wget|uptime|monitor|slurp|bingpreview/.test(ua)) {
    return "Bot";
  }
  if (/ipad|tablet|playbook|silk/.test(ua) || (/android/.test(ua) && !/mobile/.test(ua))) {
    return "Tablet";
  }
  if (/mobi|iphone|ipod|android.*mobile|iemobile|blackberry|opera mini/.test(ua)) {
    return "Mobile";
  }
  return "Desktop";
}

function formatUtcDayKey(date: Date): string {
  return date.toISOString().slice(0, 10);
}

function formatUtcHourKey(date: Date): string {
  return `${date.toISOString().slice(0, 13)}:00`;
}

function safeTimestamp(value: Date | string | null | undefined): Date | null {
  if (!value) return null;
  const d = value instanceof Date ? value : new Date(value);
  return Number.isNaN(d.getTime()) ? null : d;
}

async function checkDatabaseHealth(): Promise<{
  ok: boolean;
  mode: "postgres" | "mock";
  latencyMs: number;
  error?: string;
}> {
  if (!pool) {
    return { ok: true, mode: "mock", latencyMs: 0 };
  }
  const started = Date.now();
  try {
    await pool.query("SELECT 1");
    return { ok: true, mode: "postgres", latencyMs: Date.now() - started };
  } catch (err) {
    return {
      ok: false,
      mode: "postgres",
      latencyMs: Date.now() - started,
      error: err instanceof Error ? err.name : "DatabaseError",
    };
  }
}

function buildSystemSnapshot(dbHealth: Awaited<ReturnType<typeof checkDatabaseHealth>>) {
  return {
    apiStatus: "ok" as const,
    db: dbHealth,
    runtime: {
      nodeEnv: process.env.NODE_ENV ?? "development",
      region: process.env.VERCEL_REGION ?? null,
      deploymentId: process.env.VERCEL_DEPLOYMENT_ID ?? null,
      gitCommitSha: process.env.VERCEL_GIT_COMMIT_SHA ?? null,
      gitBranch: process.env.VERCEL_GIT_COMMIT_REF ?? null,
      isVercel: Boolean(process.env.VERCEL),
      uptimeSec: Math.round(process.uptime()),
    },
    integrations: {
      geminiConfigured: isGeminiConfigured(),
      openaiConfigured: Boolean(process.env.OPENAI_API_KEY?.trim()),
      emailConfigured: Boolean(
        process.env.SMTP_HOST?.trim() ||
          process.env.EMAIL_USER?.trim() ||
          process.env.RESEND_API_KEY?.trim(),
      ),
      cronConfigured: Boolean(process.env.CRON_SECRET?.trim()),
    },
    checkedAt: new Date().toISOString(),
  };
}

// GET /api/admin/overview?range=today|7d|30d|90d|custom&from=YYYY-MM-DD&to=YYYY-MM-DD
router.get(
  "/admin/overview",
  requireAuth,
  requireAdmin,
  async (req: AuthRequest, res: Response): Promise<void> => {
    const parsed = OverviewQuerySchema.safeParse(req.query);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.issues[0]?.message ?? "Invalid query parameters" });
      return;
    }

    const range = resolveDateRange(parsed.data);
    if ("error" in range) {
      res.status(400).json({ error: range.error });
      return;
    }

    try {
      const [
        pageViewRows,
        allLeads,
        portfolioRows,
        blogRows,
        apiKeyRows,
        adminRows,
        dbHealth,
      ] = await Promise.all([
        db
          .select({
            path: pageViewsTable.path,
            referrer: pageViewsTable.referrer,
            userAgent: pageViewsTable.userAgent,
            sessionId: pageViewsTable.sessionId,
            createdAt: pageViewsTable.createdAt,
          })
          .from(pageViewsTable)
          .where(gte(pageViewsTable.createdAt, range.prevStart))
          .orderBy(desc(pageViewsTable.createdAt))
          .limit(MAX_SCANNED_PAGE_VIEWS),
        db
          .select({
            id: projectRequestsTable.id,
            name: projectRequestsTable.name,
            projectType: projectRequestsTable.projectType,
            industry: projectRequestsTable.industry,
            budget: projectRequestsTable.budget,
            status: projectRequestsTable.status,
            createdAt: projectRequestsTable.createdAt,
            updatedAt: projectRequestsTable.updatedAt,
          })
          .from(projectRequestsTable)
          .orderBy(desc(projectRequestsTable.createdAt)),
        db
          .select({
            id: portfolioItemsTable.id,
            title: portfolioItemsTable.title,
            category: portfolioItemsTable.category,
            featured: portfolioItemsTable.featured,
            createdAt: portfolioItemsTable.createdAt,
          })
          .from(portfolioItemsTable)
          .orderBy(desc(portfolioItemsTable.createdAt)),
        db
          .select({
            id: blogPostsTable.id,
            title: blogPostsTable.title,
            slug: blogPostsTable.slug,
            published: blogPostsTable.published,
            publishedAt: blogPostsTable.publishedAt,
            createdAt: blogPostsTable.createdAt,
            updatedAt: blogPostsTable.updatedAt,
          })
          .from(blogPostsTable)
          .orderBy(desc(blogPostsTable.updatedAt)),
        db
          .select({
            id: apiKeysTable.id,
            clientName: apiKeysTable.clientName,
            active: apiKeysTable.active,
            usageCount: apiKeysTable.usageCount,
            usageLimit: apiKeysTable.usageLimit,
            createdAt: apiKeysTable.createdAt,
            lastUsedAt: apiKeysTable.lastUsedAt,
          })
          .from(apiKeysTable),
        db
          .select({
            id: adminUsersTable.id,
            name: adminUsersTable.name,
            role: adminUsersTable.role,
            createdAt: adminUsersTable.createdAt,
            updatedAt: adminUsersTable.updatedAt,
          })
          .from(adminUsersTable),
        checkDatabaseHealth(),
      ]);

      const truncated = pageViewRows.length >= MAX_SCANNED_PAGE_VIEWS;
      const startMs = range.start.getTime();
      const endMs = range.end.getTime();
      const prevStartMs = range.prevStart.getTime();
      const prevEndMs = range.prevEnd.getTime();

      // Prepare time-series buckets
      const bucketMap = new Map<string, { label: string; views: number; sessions: Set<string>; leads: number }>();
      if (range.granularity === "hour") {
        const cursor = new Date(startMs);
        while (cursor.getTime() <= endMs) {
          const key = formatUtcHourKey(cursor);
          bucketMap.set(key, {
            label: `${String(cursor.getUTCHours()).padStart(2, "0")}:00`,
            views: 0,
            sessions: new Set<string>(),
            leads: 0,
          });
          cursor.setTime(cursor.getTime() + HOUR_MS);
        }
      } else {
        const cursor = new Date(Date.UTC(range.start.getUTCFullYear(), range.start.getUTCMonth(), range.start.getUTCDate()));
        const endDay = Date.UTC(range.end.getUTCFullYear(), range.end.getUTCMonth(), range.end.getUTCDate());
        while (cursor.getTime() <= endDay) {
          const key = formatUtcDayKey(cursor);
          bucketMap.set(key, {
            label: key.slice(5), // MM-DD
            views: 0,
            sessions: new Set<string>(),
            leads: 0,
          });
          cursor.setTime(cursor.getTime() + DAY_MS);
        }
      }

      let currentViews = 0;
      let prevViews = 0;
      const currentSessions = new Set<string>();
      const prevSessions = new Set<string>();
      const pathCounts = new Map<string, number>();
      const sourceCounts = new Map<string, number>();
      const deviceCounts = new Map<string, number>();
      const divisionViews: Record<DivisionKey, number> = {
        marketing: 0,
        ai: 0,
        tech: 0,
        core: 0,
      };

      for (const row of pageViewRows) {
        const ts = safeTimestamp(row.createdAt);
        if (!ts) continue;
        const ms = ts.getTime();

        if (ms >= startMs && ms <= endMs) {
          currentViews += 1;
          if (row.sessionId) currentSessions.add(row.sessionId);

          const p = row.path || "/";
          pathCounts.set(p, (pathCounts.get(p) ?? 0) + 1);
          divisionViews[classifyPathDivision(p)] += 1;

          const source = classifyTrafficSource(row.referrer);
          sourceCounts.set(source, (sourceCounts.get(source) ?? 0) + 1);

          const device = classifyDevice(row.userAgent);
          deviceCounts.set(device, (deviceCounts.get(device) ?? 0) + 1);

          const bucketKey = range.granularity === "hour" ? formatUtcHourKey(ts) : formatUtcDayKey(ts);
          const bucket = bucketMap.get(bucketKey);
          if (bucket) {
            bucket.views += 1;
            if (row.sessionId) bucket.sessions.add(row.sessionId);
          }
        } else if (ms >= prevStartMs && ms <= prevEndMs) {
          prevViews += 1;
          if (row.sessionId) prevSessions.add(row.sessionId);
        }
      }

      // Leads aggregation (inRange + allTime)
      const allTimeLeads = { total: allLeads.length, new: 0, contacted: 0, closed: 0 };
      const inRangeLeads = {
        total: 0,
        new: 0,
        contacted: 0,
        closed: 0,
        byDivision: { tech: 0, marketing: 0, ai: 0, aiAssistant: 0 } as Record<LeadDivisionKey, number>,
      };
      let prevLeadsTotal = 0;
      const serviceInterestMap = new Map<string, number>();

      for (const lead of allLeads) {
        if (lead.status === "new") allTimeLeads.new += 1;
        else if (lead.status === "contacted") allTimeLeads.contacted += 1;
        else if (lead.status === "closed") allTimeLeads.closed += 1;

        const ts = safeTimestamp(lead.createdAt);
        if (!ts) continue;
        const ms = ts.getTime();

        if (ms >= startMs && ms <= endMs) {
          inRangeLeads.total += 1;
          if (lead.status === "new") inRangeLeads.new += 1;
          else if (lead.status === "contacted") inRangeLeads.contacted += 1;
          else if (lead.status === "closed") inRangeLeads.closed += 1;

          inRangeLeads.byDivision[classifyLeadDivision(lead.projectType)] += 1;
          const label = lead.projectType.trim() || "General";
          serviceInterestMap.set(label, (serviceInterestMap.get(label) ?? 0) + 1);

          const bucketKey = range.granularity === "hour" ? formatUtcHourKey(ts) : formatUtcDayKey(ts);
          const bucket = bucketMap.get(bucketKey);
          if (bucket) bucket.leads += 1;
        } else if (ms >= prevStartMs && ms <= prevEndMs) {
          prevLeadsTotal += 1;
        }
      }

      // All-time portfolio & blog breakdown
      const portfolioByCategory = new Map<string, number>();
      let portfolioFeatured = 0;
      for (const item of portfolioRows) {
        if (item.featured) portfolioFeatured += 1;
        const cat = item.category || "other";
        portfolioByCategory.set(cat, (portfolioByCategory.get(cat) ?? 0) + 1);
      }

      let blogPublished = 0;
      let blogDrafts = 0;
      for (const post of blogRows) {
        if (post.published) blogPublished += 1;
        else blogDrafts += 1;
      }

      let activeApiKeys = 0;
      let totalApiUsage = 0;
      let totalApiLimit = 0;
      for (const key of apiKeyRows) {
        if (key.active) activeApiKeys += 1;
        totalApiUsage += key.usageCount;
        totalApiLimit += key.usageLimit;
      }

      const activeAdmins = adminRows.filter((a) => !INACTIVE_ROLES.has(a.role.toLowerCase())).length;

      // Top pages (sorted)
      const topPages = Array.from(pathCounts.entries())
        .sort((a, b) => b[1] - a[1])
        .slice(0, 15)
        .map(([path, count]) => ({
          path,
          count,
          sharePct: currentViews > 0 ? Number(((count / currentViews) * 100).toFixed(1)) : 0,
          division: classifyPathDivision(path),
        }));

      const pathViewMap = Array.from(pathCounts.entries())
        .sort((a, b) => b[1] - a[1])
        .slice(0, 100)
        .map(([path, count]) => ({ path, count }));

      const trafficSources = Array.from(sourceCounts.entries())
        .sort((a, b) => b[1] - a[1])
        .slice(0, 10)
        .map(([source, count]) => ({
          source,
          count,
          sharePct: currentViews > 0 ? Number(((count / currentViews) * 100).toFixed(1)) : 0,
        }));

      const devices = Array.from(deviceCounts.entries())
        .sort((a, b) => b[1] - a[1])
        .map(([device, count]) => ({
          device,
          count,
          sharePct: currentViews > 0 ? Number(((count / currentViews) * 100).toFixed(1)) : 0,
        }));

      const serviceInterest = Array.from(serviceInterestMap.entries())
        .sort((a, b) => b[1] - a[1])
        .slice(0, 10)
        .map(([name, count]) => ({ name, count }));

      const timeSeries = Array.from(bucketMap.entries()).map(([key, bucket]) => ({
        date: key,
        label: bucket.label,
        views: bucket.views,
        sessions: bucket.sessions.size,
        leads: bucket.leads,
      }));

      // Real timestamped activity feed from existing DB records (no synthetic logs)
      type ActivityEntry = {
        id: string;
        type: "lead" | "blog" | "portfolio" | "api_key" | "admin";
        action: string;
        title: string;
        meta?: string;
        timestamp: string;
        href: string;
      };
      const activity: ActivityEntry[] = [];

      for (const lead of allLeads.slice(0, 10)) {
        const ts = safeTimestamp(lead.createdAt);
        if (!ts) continue;
        activity.push({
          id: `lead-${lead.id}`,
          type: "lead",
          action: lead.status === "new" ? "new_request" : `status_${lead.status}`,
          title: lead.name,
          meta: lead.projectType,
          timestamp: ts.toISOString(),
          href: "/admin/leads",
        });
      }

      for (const post of blogRows.slice(0, 6)) {
        const ts = safeTimestamp(post.publishedAt ?? post.updatedAt ?? post.createdAt);
        if (!ts) continue;
        activity.push({
          id: `blog-${post.id}`,
          type: "blog",
          action: post.published ? "published" : "draft_updated",
          title: post.title,
          meta: `/${post.slug}`,
          timestamp: ts.toISOString(),
          href: "/admin/blog",
        });
      }

      for (const item of portfolioRows.slice(0, 6)) {
        const ts = safeTimestamp(item.createdAt);
        if (!ts) continue;
        activity.push({
          id: `portfolio-${item.id}`,
          type: "portfolio",
          action: item.featured ? "featured_project" : "project_added",
          title: item.title,
          meta: item.category,
          timestamp: ts.toISOString(),
          href: "/admin/portfolio",
        });
      }

      for (const key of apiKeyRows) {
        const ts = safeTimestamp(key.lastUsedAt ?? key.createdAt);
        if (!ts) continue;
        activity.push({
          id: `apikey-${key.id}`,
          type: "api_key",
          action: key.active ? (key.lastUsedAt ? "key_used" : "key_created") : "key_revoked",
          title: key.clientName,
          meta: `${key.usageCount}/${key.usageLimit}`,
          timestamp: ts.toISOString(),
          href: "/admin/ai-keys",
        });
      }

      activity.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

      const uniqueSessionsCount = currentSessions.size;
      const prevSessionsCount = prevSessions.size;
      const conversionRate =
        currentViews > 0 ? Number(((inRangeLeads.total / currentViews) * 100).toFixed(2)) : 0;

      res.json({
        range: {
          key: range.key,
          start: range.start.toISOString(),
          end: range.end.toISOString(),
          prevStart: range.prevStart.toISOString(),
          prevEnd: range.prevEnd.toISOString(),
          granularity: range.granularity,
          daysCount: range.daysCount,
          truncated,
        },
        trackingMethodology: {
          uniqueMetric: "sessions_per_tab",
          supportsReturningVisitors: false,
          note: "PageViewTracker stores sessionId in sessionStorage (per browser tab), so unique sessions are counted accurately while cross-session returning visitors are not tracked yet.",
        },
        kpis: {
          totalViews: currentViews,
          prevTotalViews: prevViews,
          viewsDeltaPct: calcDeltaPct(currentViews, prevViews),
          uniqueSessions: uniqueSessionsCount,
          prevUniqueSessions: prevSessionsCount,
          sessionsDeltaPct: calcDeltaPct(uniqueSessionsCount, prevSessionsCount),
          uniquePaths: pathCounts.size,
          leadsInRange: inRangeLeads.total,
          prevLeadsInRange: prevLeadsTotal,
          leadsDeltaPct: calcDeltaPct(inRangeLeads.total, prevLeadsTotal),
          conversionRate,
        },
        divisionViews,
        timeSeries,
        topPages,
        pathViewMap,
        trafficSources,
        devices,
        serviceInterest,
        leads: {
          inRange: inRangeLeads,
          allTime: allTimeLeads,
          recent: allLeads.slice(0, 6).map((l) => ({
            id: l.id,
            name: l.name,
            projectType: l.projectType,
            industry: l.industry,
            budget: l.budget,
            status: l.status,
            createdAt: safeTimestamp(l.createdAt)?.toISOString() ?? "",
          })),
        },
        content: {
          portfolio: {
            total: portfolioRows.length,
            featured: portfolioFeatured,
            byCategory: Array.from(portfolioByCategory.entries()).map(([category, count]) => ({
              category,
              count,
            })),
          },
          blog: {
            total: blogRows.length,
            published: blogPublished,
            drafts: blogDrafts,
          },
          apiKeys: {
            total: apiKeyRows.length,
            active: activeApiKeys,
            totalUsage: totalApiUsage,
            totalLimit: totalApiLimit,
          },
          admins: {
            total: adminRows.length,
            active: activeAdmins,
          },
        },
        activity: activity.slice(0, 15),
        system: buildSystemSnapshot(dbHealth),
      });
    } catch (err) {
      req.log?.error({ err }, "Failed to compute admin overview");
      res.status(500).json({ error: "Failed to load dashboard overview" });
    }
  },
);

// GET /api/admin/system-status
router.get(
  "/admin/system-status",
  requireAuth,
  requireAdmin,
  async (_req: AuthRequest, res: Response): Promise<void> => {
    const dbHealth = await checkDatabaseHealth();
    res.json(buildSystemSnapshot(dbHealth));
  },
);

// GET /api/admin/users — strictly excludes passwordHash
router.get(
  "/admin/users",
  requireAuth,
  requireAdmin,
  async (_req: AuthRequest, res: Response): Promise<void> => {
    const users = await db
      .select({
        id: adminUsersTable.id,
        email: adminUsersTable.email,
        name: adminUsersTable.name,
        role: adminUsersTable.role,
        createdAt: adminUsersTable.createdAt,
        updatedAt: adminUsersTable.updatedAt,
      })
      .from(adminUsersTable)
      .orderBy(desc(adminUsersTable.createdAt));

    res.json(users);
  },
);

export default router;
