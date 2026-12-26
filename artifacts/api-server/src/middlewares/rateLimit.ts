import rateLimit, { type Options } from "express-rate-limit";

/**
 * Rate limiter factory using express-rate-limit.
 *
 * Serverless limitation:
 * - No external shared store (e.g. Redis / Upstash) is provisioned in this project.
 * - On Vercel Serverless, express-rate-limit's default MemoryStore is scoped per
 *   warm function instance rather than globally shared across concurrent instances.
 * - `passOnStoreError: true` ensures transient store issues fail open rather than
 *   breaking legitimate site functionality.
 */
function createRateLimiter(options: {
  windowMs: number;
  limit: number;
  message: string;
  skipSuccessfulRequests?: boolean;
}) {
  const config: Partial<Options> = {
    windowMs: options.windowMs,
    limit: options.limit,
    standardHeaders: "draft-7",
    legacyHeaders: false,
    skipSuccessfulRequests: options.skipSuccessfulRequests ?? false,
    passOnStoreError: true,
    keyGenerator: (req) => req.ip || "unknown",
    message: { error: options.message },
  };
  return rateLimit(config);
}

// Strict brute-force protection on failed login attempts per client IP
export const loginRateLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000, // 15 minutes
  limit: 5,
  skipSuccessfulRequests: true,
  message: "Too many login attempts. Please try again later.",
});

// Prevent spam floods on project consultation submissions
export const projectRequestRateLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000, // 15 minutes
  limit: 5,
  message: "Too many project requests. Please try again later.",
});

// Protect AI chat & upstream OpenAI quota from rapid abuse
export const aiChatRateLimiter = createRateLimiter({
  windowMs: 60 * 1000, // 1 minute
  limit: 20,
  message: "Too many AI chat requests. Please slow down.",
});

// Allow normal multi-page navigation while blocking analytics table flooding
export const pageviewRateLimiter = createRateLimiter({
  windowMs: 60 * 1000, // 1 minute
  limit: 60,
  message: "Too many requests. Please try again later.",
});

// Protect Gemini API quota from spam or automated flooding on public assistant
export const aiAssistantRateLimiter = createRateLimiter({
  windowMs: 60 * 1000, // 1 minute
  limit: 15,
  message: "Too many AI assistant requests. Please wait a moment before sending another message.",
});

// Per-IP daily request ceiling on public assistant to protect Free Tier RPD
export const aiAssistantDailyLimiter = createRateLimiter({
  windowMs: 24 * 60 * 60 * 1000, // 24 hours
  limit: 40,
  message: "Daily AI assistant request limit reached for this device. Please try again tomorrow or contact our team directly.",
});

// Protect on-demand admin BI insights endpoint
export const adminAiRateLimiter = createRateLimiter({
  windowMs: 5 * 60 * 1000, // 5 minutes
  limit: 10,
  message: "Too many AI insights analyses requested. Please wait a few minutes.",
});

// General ceiling for authenticated admin API endpoints (defense-in-depth)
export const adminRateLimiter = createRateLimiter({
  windowMs: 60 * 1000, // 1 minute
  limit: 120,
  message: "Too many admin requests. Please slow down.",
});
