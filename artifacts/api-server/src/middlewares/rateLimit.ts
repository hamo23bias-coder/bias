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
