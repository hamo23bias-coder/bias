import { createHash } from "crypto";

/**
 * AI Token Budget & Per-Instance Quota Guard
 *
 * IMPORTANT SERVERLESS / CONCURRENCY LIMITATION:
 * - Counters below live strictly in process memory (`MemoryStore`).
 * - On Vercel Serverless, cold starts and horizontal scaling across N warm
 *   function instances mean each instance maintains an independent counter;
 *   this does NOT enforce a unified global cap across all Serverless instances,
 *   and restarting an instance resets its counter to 0.
 * - Within a single Node.js process, `consumeDailyQuota` runs synchronously
 *   (no `await` between check and increment), making concurrent requests on
 *   the same instance atomic. Across multiple instances, total requests can
 *   reach up to `N_instances * INSTANCE_DAILY_CAP`.
 * - Future centralized alternative without Redis or paid services: persist
 *   `(scope, utc_date, count)` and `cooldown_until` inside the existing
 *   Supabase PostgreSQL database via an atomic Drizzle query:
 *   `INSERT INTO ai_daily_usage ... ON CONFLICT (scope, utc_date) DO UPDATE
 *    SET count = ai_daily_usage.count + 1 WHERE ai_daily_usage.count < $cap`.
 */

export const MAX_CONVERSATION_INPUT_TOKENS = 4500;
export const MAX_ASSISTANT_OUTPUT_TOKENS = 700;
export const MAX_ADMIN_BI_INPUT_TOKENS = 4000;
export const MAX_ADMIN_BI_OUTPUT_TOKENS = 1400;

// Conservative upper-bound token budgets so Arabic multi-byte text, tool schemas,
// and up to 1024px multi-tile screenshots never overflow the enforced input cap.
export const IMAGE_ESTIMATED_TOKENS = 1100;
export const TOOL_DECLARATIONS_RESERVED_TOKENS = 380;
export const ADMIN_BI_SCHEMA_RESERVED_TOKENS = 350;

export const PUBLIC_INSTANCE_DAILY_CAP = parsePositiveIntEnv(
  process.env.AI_PUBLIC_DAILY_CAP,
  300,
);
export const ADMIN_INSTANCE_DAILY_CAP = parsePositiveIntEnv(
  process.env.AI_ADMIN_DAILY_CAP,
  30,
);

export const GEMINI_4_HYDROGEN_PRICING = {
  model: "gemini-4-hydrogen",
  freeTier: {
    inputPer1MTokensUsd: 0,
    outputPer1MTokensUsd: 0,
    dataPolicyNoticeAr:
      "في خطة Free Tier مجانية الاستخدام، قد تخضع المدخلات والمخرجات لمراجعة بشرية أو تُستخدم لتحسين منتجات ونماذج Google؛ يُنصح بعدم إرسال بيانات عملاء حساسة أو أسرار عمل إلا على خطة مدفوعة (Paid Tier).",
    dataPolicyNoticeEn:
      "On Google AI Studio Free Tier, prompts and responses may be reviewed and used by Google to improve products and models. Avoid sending sensitive customer PII or confidential secrets unless using a Paid Tier.",
  },
  paidStandardGlobal: {
    inputPer1MTokensUsd: 1.5,
    outputPer1MTokensUsd: 7.5, // includes thinking tokens
  },
  paidStandardNonGlobal: {
    inputPer1MTokensUsd: 1.65,
    outputPer1MTokensUsd: 16.5, // includes thinking tokens
  },
} as const;

export function calculateTheoreticalMaxDailyCost(options?: {
  publicDailyCap?: number;
  adminDailyCap?: number;
}) {
  const publicCap = options?.publicDailyCap ?? PUBLIC_INSTANCE_DAILY_CAP;
  const adminCap = options?.adminDailyCap ?? ADMIN_INSTANCE_DAILY_CAP;

  const publicInputTokens = publicCap * MAX_CONVERSATION_INPUT_TOKENS;
  const publicOutputTokens = publicCap * MAX_ASSISTANT_OUTPUT_TOKENS;
  const adminInputTokens = adminCap * MAX_ADMIN_BI_INPUT_TOKENS;
  const adminOutputTokens = adminCap * MAX_ADMIN_BI_OUTPUT_TOKENS;

  const totalInputTokens = publicInputTokens + adminInputTokens;
  const totalOutputTokens = publicOutputTokens + adminOutputTokens;

  const computeCost = (inRate: number, outRate: number) => {
    const publicCost =
      (publicInputTokens / 1_000_000) * inRate +
      (publicOutputTokens / 1_000_000) * outRate;
    const adminCost =
      (adminInputTokens / 1_000_000) * inRate +
      (adminOutputTokens / 1_000_000) * outRate;
    return {
      publicUsd: Number(publicCost.toFixed(4)),
      adminBiUsd: Number(adminCost.toFixed(4)),
      totalPerInstanceUsd: Number((publicCost + adminCost).toFixed(4)),
    };
  };

  return {
    scopeNote: "Per-warm-instance theoretical ceiling; multi-instance serverless scales by N active instances.",
    tokens: {
      publicInputTokens,
      publicOutputTokens,
      adminInputTokens,
      adminOutputTokens,
      totalInputTokens,
      totalOutputTokens,
    },
    globalPaidTier: computeCost(
      GEMINI_4_HYDROGEN_PRICING.paidStandardGlobal.inputPer1MTokensUsd,
      GEMINI_4_HYDROGEN_PRICING.paidStandardGlobal.outputPer1MTokensUsd,
    ),
    nonGlobalPaidTier: computeCost(
      GEMINI_4_HYDROGEN_PRICING.paidStandardNonGlobal.inputPer1MTokensUsd,
      GEMINI_4_HYDROGEN_PRICING.paidStandardNonGlobal.outputPer1MTokensUsd,
    ),
  };
}

function parsePositiveIntEnv(raw: string | undefined, fallback: number): number {
  const num = Number(raw);
  return Number.isInteger(num) && num > 0 ? num : fallback;
}

/**
 * Script-aware conservative token estimator:
 * - Non-ASCII (Arabic script, diacritics, symbols): ~0.70 tokens per char (~1.43 chars/token)
 *   so Arabic prompts never undercount against SentencePiece/BPE tokenizers.
 * - ASCII (English, URLs, JSON keys): ~0.32 tokens per char (~3.1 chars/token).
 */
export function estimateTokens(text: string): number {
  if (!text) return 0;
  let asciiChars = 0;
  let nonAsciiChars = 0;

  for (let i = 0; i < text.length; i++) {
    if (text.charCodeAt(i) <= 0x7f) {
      asciiChars += 1;
    } else {
      nonAsciiChars += 1;
    }
  }

  return Math.ceil(asciiChars * 0.32 + nonAsciiChars * 0.7);
}

export interface ChatTurnInput {
  role: "user" | "assistant";
  content: string;
}

/**
 * Enforces an explicit per-conversation input token ceiling against the REAL
 * rendered systemInstruction, tool schema reservation, image budget, and history turns.
 */
export function enforceConversationTokenBudget(options: {
  messages: ChatTurnInput[];
  systemInstruction: string;
  hasImage: boolean;
}): {
  trimmedMessages: ChatTurnInput[];
  estimatedInputTokens: number;
  wasTrimmed: boolean;
  exceedsCeiling: boolean;
} {
  const { messages, systemInstruction, hasImage } = options;

  const fixedOverhead =
    estimateTokens(systemInstruction) +
    TOOL_DECLARATIONS_RESERVED_TOKENS +
    (hasImage ? IMAGE_ESTIMATED_TOKENS : 0);

  if (messages.length === 0) {
    return {
      trimmedMessages: [],
      estimatedInputTokens: fixedOverhead,
      wasTrimmed: false,
      exceedsCeiling: fixedOverhead > MAX_CONVERSATION_INPUT_TOKENS,
    };
  }

  const latestTurn = messages[messages.length - 1];
  const latestTurnTokens = estimateTokens(latestTurn.content) + 12;

  if (fixedOverhead + latestTurnTokens > MAX_CONVERSATION_INPUT_TOKENS) {
    return {
      trimmedMessages: [latestTurn],
      estimatedInputTokens: fixedOverhead + latestTurnTokens,
      wasTrimmed: messages.length > 1,
      exceedsCeiling: true,
    };
  }

  const availableForHistory = MAX_CONVERSATION_INPUT_TOKENS - fixedOverhead;
  const kept: ChatTurnInput[] = [];
  let runningHistoryTokens = 0;

  for (let i = messages.length - 1; i >= 0; i--) {
    const turn = messages[i];
    const turnTokens = estimateTokens(turn.content) + 12;

    if (runningHistoryTokens + turnTokens <= availableForHistory) {
      kept.unshift(turn);
      runningHistoryTokens += turnTokens;
    } else {
      break;
    }
  }

  return {
    trimmedMessages: kept,
    estimatedInputTokens: fixedOverhead + runningHistoryTokens,
    wasTrimmed: kept.length < messages.length,
    exceedsCeiling: false,
  };
}

/**
 * Bounds Admin BI dataset size so total prompt tokens stay strictly <= MAX_ADMIN_BI_INPUT_TOKENS.
 */
export function enforceAdminBiTokenBudget<T>(options: {
  systemInstruction: string;
  periodDays: number;
  traffic: unknown;
  leads: T[];
}): {
  boundedDatasetJson: string;
  includedLeadsCount: number;
  estimatedInputTokens: number;
} {
  const { systemInstruction, periodDays, traffic, leads } = options;
  const fixedOverhead =
    estimateTokens(systemInstruction) + ADMIN_BI_SCHEMA_RESERVED_TOKENS + 60;

  let sliceCount = leads.length;
  while (sliceCount >= 0) {
    const candidate = JSON.stringify({
      periodDays,
      traffic,
      leadsSampleCount: sliceCount,
      leads: leads.slice(0, sliceCount),
    });
    const totalTokens = fixedOverhead + estimateTokens(candidate);
    if (totalTokens <= MAX_ADMIN_BI_INPUT_TOKENS || sliceCount === 0) {
      return {
        boundedDatasetJson: candidate,
        includedLeadsCount: sliceCount,
        estimatedInputTokens: totalTokens,
      };
    }
    sliceCount = Math.max(0, sliceCount - Math.max(1, Math.ceil(sliceCount * 0.2)));
  }

  const fallbackJson = JSON.stringify({
    periodDays,
    traffic,
    leadsSampleCount: 0,
    leads: [],
  });
  return {
    boundedDatasetJson: fallbackJson,
    includedLeadsCount: 0,
    estimatedInputTokens: fixedOverhead + estimateTokens(fallbackJson),
  };
}

// ── Per-Instance Daily Request Cap & 429 Cooldown Circuit Breaker ──────────

interface DailyCounter {
  utcDate: string;
  count: number;
}

function getUtcDateString(): string {
  return new Date().toISOString().slice(0, 10);
}

function getNextUtcMidnightIso(): string {
  const now = new Date();
  const next = new Date(
    Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + 1, 0, 0, 0),
  );
  return next.toISOString();
}

const dailyCounters: Record<"public" | "admin", DailyCounter> = {
  public: { utcDate: getUtcDateString(), count: 0 },
  admin: { utcDate: getUtcDateString(), count: 0 },
};

let quotaCooldownUntil = 0;

export function checkQuotaCooldown(): { active: boolean; retryAfterSec: number } {
  const now = Date.now();
  if (now < quotaCooldownUntil) {
    return {
      active: true,
      retryAfterSec: Math.max(1, Math.ceil((quotaCooldownUntil - now) / 1000)),
    };
  }
  return { active: false, retryAfterSec: 0 };
}

export function triggerQuotaCooldown(durationMs = 60_000): void {
  const until = Date.now() + durationMs;
  if (until > quotaCooldownUntil) {
    quotaCooldownUntil = until;
  }
}

export function getDailyQuotaStatus(scope: "public" | "admin"): {
  scope: "per-instance-memory";
  used: number;
  limit: number;
  remaining: number;
  resetAtUtc: string;
} {
  const today = getUtcDateString();
  const counter = dailyCounters[scope];
  if (counter.utcDate !== today) {
    counter.utcDate = today;
    counter.count = 0;
  }
  const limit =
    scope === "public" ? PUBLIC_INSTANCE_DAILY_CAP : ADMIN_INSTANCE_DAILY_CAP;
  return {
    scope: "per-instance-memory",
    used: counter.count,
    limit,
    remaining: Math.max(0, limit - counter.count),
    resetAtUtc: getNextUtcMidnightIso(),
  };
}

export function consumeDailyQuota(scope: "public" | "admin"): {
  allowed: boolean;
  scope: "per-instance-memory";
  used: number;
  limit: number;
  remaining: number;
  resetAtUtc: string;
} {
  const status = getDailyQuotaStatus(scope);
  if (status.used >= status.limit) {
    return { allowed: false, ...status };
  }
  dailyCounters[scope].count += 1;
  return {
    allowed: true,
    scope: "per-instance-memory",
    used: dailyCounters[scope].count,
    limit: status.limit,
    remaining: Math.max(0, status.limit - dailyCounters[scope].count),
    resetAtUtc: status.resetAtUtc,
  };
}

// ── Duplicate / Accidental Double-Click Guard ───────────────────────────────

const recentPromptHashes = new Map<string, number>();

export function isDuplicateRecentRequest(
  clientKey: string,
  payloadSummary: string,
  windowMs = 2500,
): boolean {
  const now = Date.now();
  if (recentPromptHashes.size > 500) {
    for (const [k, exp] of recentPromptHashes.entries()) {
      if (exp <= now) recentPromptHashes.delete(k);
    }
  }

  const fingerprint = createHash("sha256")
    .update(`${clientKey}:${payloadSummary}`)
    .digest("hex");

  const existingExpiry = recentPromptHashes.get(fingerprint);
  if (existingExpiry && existingExpiry > now) {
    return true;
  }

  recentPromptHashes.set(fingerprint, now + windowMs);
  return false;
}
