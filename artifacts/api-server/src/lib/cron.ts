import cron from "node-cron";
import { db, pool, projectRequestsTable } from "@workspace/db";
import { eq, lt, and } from "drizzle-orm";
import { sendFollowUpEmail } from "./email";
import { logger } from "./logger";

const FOLLOW_UP_CUTOFF_MS = 48 * 60 * 60 * 1000;
const FOLLOW_UP_ADVISORY_LOCK_ID = 48484848;

export interface FollowUpJobResult {
  ran: boolean;
  skippedReason?: string;
  checked: number;
  sent: number;
  failed: number;
}

interface AdvisoryLockClient {
  query<T = Record<string, unknown>>(
    text: string,
    values?: unknown[],
  ): Promise<{ rows: T[] }>;
  release(): void;
}

let activeRunPromise: Promise<FollowUpJobResult> | null = null;

async function executeFollowUpJob(): Promise<FollowUpJobResult> {
  let lockClient: AdvisoryLockClient | null = null;
  let hasAdvisoryLock = false;

  if (pool) {
    const connected = await (
      pool as unknown as { connect(): Promise<AdvisoryLockClient> }
    ).connect();
    lockClient = connected;
    try {
      const lockRes = await connected.query<{ acquired: boolean }>(
        "SELECT pg_try_advisory_lock($1) AS acquired",
        [FOLLOW_UP_ADVISORY_LOCK_ID],
      );
      hasAdvisoryLock = Boolean(lockRes.rows[0]?.acquired);
      if (!hasAdvisoryLock) {
        logger.info("Follow-up email job skipped: another instance holds the lock");
        return { ran: false, skippedReason: "locked", checked: 0, sent: 0, failed: 0 };
      }
    } catch (err) {
      connected.release();
      lockClient = null;
      throw err;
    }
  }

  try {
    logger.info("Running follow-up email job");

    const cutoff = new Date(Date.now() - FOLLOW_UP_CUTOFF_MS);

    const staleLeads = await db
      .select()
      .from(projectRequestsTable)
      .where(
        and(
          eq(projectRequestsTable.status, "new"),
          lt(projectRequestsTable.createdAt, cutoff),
        ),
      );

    let sent = 0;
    let failed = 0;

    for (const lead of staleLeads) {
      const delivered = await sendFollowUpEmail(lead.email, lead.name, lead.id);
      if (!delivered) {
        failed += 1;
        continue;
      }

      const [updated] = await db
        .update(projectRequestsTable)
        .set({ status: "contacted" })
        .where(
          and(
            eq(projectRequestsTable.id, lead.id),
            eq(projectRequestsTable.status, "new"),
          ),
        )
        .returning({ id: projectRequestsTable.id });

      if (updated) {
        sent += 1;
      }
    }

    if (staleLeads.length > 0) {
      logger.info({ checked: staleLeads.length, sent, failed }, "Follow-up email job completed");
    }

    return {
      ran: true,
      checked: staleLeads.length,
      sent,
      failed,
    };
  } finally {
    if (lockClient) {
      try {
        if (hasAdvisoryLock) {
          await lockClient.query("SELECT pg_advisory_unlock($1)", [
            FOLLOW_UP_ADVISORY_LOCK_ID,
          ]);
        }
      } catch (unlockErr) {
        logger.warn(
          { errName: unlockErr instanceof Error ? unlockErr.name : typeof unlockErr },
          "Failed to release follow-up advisory lock",
        );
      } finally {
        lockClient.release();
      }
    }
  }
}

/**
 * Check for leads that are still "new" after 48h and send a follow-up email.
 * Safe to invoke from Vercel Cron (/api/cron/follow-up) or local scheduler.
 */
export async function runFollowUpEmailJob(): Promise<FollowUpJobResult> {
  if (activeRunPromise) {
    return { ran: false, skippedReason: "already_running", checked: 0, sent: 0, failed: 0 };
  }

  activeRunPromise = executeFollowUpJob();
  try {
    return await activeRunPromise;
  } finally {
    activeRunPromise = null;
  }
}

/**
 * Local/development in-process scheduler only.
 * Vercel Serverless uses /api/cron/follow-up triggered by Vercel Cron Jobs.
 */
export function startCronJobs() {
  if (process.env.VERCEL === "1" || process.env.NODE_ENV === "production") {
    logger.info(
      "Skipping in-process node-cron scheduler in production/serverless environment",
    );
    return;
  }

  cron.schedule("0 * * * *", async () => {
    try {
      await runFollowUpEmailJob();
    } catch (err) {
      logger.error(
        { errName: err instanceof Error ? err.name : typeof err },
        "Error in follow-up email cron",
      );
    }
  });

  logger.info("Development cron jobs started");
}
