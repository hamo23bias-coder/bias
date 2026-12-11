import { GoogleGenAI, ThinkingLevel, Type, type FunctionDeclaration } from "@google/genai";
import { triggerQuotaCooldown } from "./aiQuotaGuard";

export const GEMINI_MODEL = "gemini-4-hydrogen" as const;

export { ThinkingLevel, Type, type FunctionDeclaration };

export type GeminiErrorCode =
  | "AI_NOT_CONFIGURED"
  | "AI_QUOTA_EXCEEDED"
  | "AI_MODEL_UNAVAILABLE"
  | "AI_TIMEOUT"
  | "AI_UPSTREAM_ERROR";

export function sanitizeUpstreamMessage(raw: string): string {
  return raw
    .replace(/AIza[0-9A-Za-z_-]{10,}/g, "[REDACTED_KEY]")
    .replace(/Bearer\s+[^\s]+/gi, "Bearer [REDACTED]")
    .replace(/([?&]key=)[^&\s]+/gi, "$1[REDACTED]")
    .slice(0, 300);
}

export class GeminiServiceError extends Error {
  public readonly code: GeminiErrorCode;
  public readonly statusCode: number;
  public readonly upstreamStatus?: number;
  public readonly upstreamReason?: string;

  constructor(
    code: GeminiErrorCode,
    statusCode: number,
    message: string,
    options?: { upstreamStatus?: number; upstreamReason?: string },
  ) {
    super(message);
    this.name = "GeminiServiceError";
    this.code = code;
    this.statusCode = statusCode;
    this.upstreamStatus = options?.upstreamStatus;
    this.upstreamReason = options?.upstreamReason;
  }
}

export function getGeminiApiKey(): string {
  return process.env.GEMINI_API_KEY?.trim() ?? "";
}

export function isGeminiConfigured(): boolean {
  return getGeminiApiKey().length > 0;
}

export function createGeminiClient(): GoogleGenAI {
  const apiKey = getGeminiApiKey();
  if (!apiKey) {
    throw new GeminiServiceError(
      "AI_NOT_CONFIGURED",
      503,
      "Gemini API key is not configured on the server.",
    );
  }

  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

export function classifyGeminiError(err: unknown): GeminiServiceError {
  if (err instanceof GeminiServiceError) {
    return err;
  }

  const errObj = err && typeof err === "object" ? (err as { status?: unknown; message?: unknown }) : {};
  const upstreamStatus = typeof errObj.status === "number" ? errObj.status : undefined;
  const rawMsg = err instanceof Error ? err.message : typeof errObj.message === "string" ? errObj.message : String(err ?? "");
  const upstreamReason = sanitizeUpstreamMessage(rawMsg);
  const lower = rawMsg.toLowerCase();

  if (lower.includes("timed out") || lower.includes("timeout") || lower.includes("abort")) {
    return new GeminiServiceError(
      "AI_TIMEOUT",
      504,
      "AI request timed out while waiting for a response.",
      { upstreamStatus, upstreamReason },
    );
  }

  if (
    upstreamStatus === 429 ||
    lower.includes("429") ||
    lower.includes("resource_exhausted") ||
    lower.includes("quota") ||
    lower.includes("rate limit")
  ) {
    // Activate short cooldown circuit breaker so no repeated calls hammer exhausted quota
    triggerQuotaCooldown(60_000);
    return new GeminiServiceError(
      "AI_QUOTA_EXCEEDED",
      429,
      "AI service quota temporarily reached. Please try again later.",
      { upstreamStatus: upstreamStatus ?? 429, upstreamReason },
    );
  }

  if (
    upstreamStatus === 401 ||
    upstreamStatus === 403 ||
    lower.includes("api key") ||
    lower.includes("api_key_invalid") ||
    lower.includes("permission_denied") ||
    lower.includes("unauthorized") ||
    lower.includes("401")
  ) {
    return new GeminiServiceError(
      "AI_NOT_CONFIGURED",
      503,
      "Server Gemini credentials are invalid, restricted, or missing.",
      { upstreamStatus, upstreamReason },
    );
  }

  if (upstreamStatus === 404 || lower.includes("not found") || lower.includes("is not supported")) {
    return new GeminiServiceError(
      "AI_MODEL_UNAVAILABLE",
      502,
      "Configured Gemini model is currently unavailable for this project.",
      { upstreamStatus, upstreamReason },
    );
  }

  return new GeminiServiceError(
    "AI_UPSTREAM_ERROR",
    502,
    "Unable to reach AI service right now. Please try again shortly.",
    { upstreamStatus, upstreamReason },
  );
}

export async function withTimeout<T>(promise: Promise<T>, timeoutMs = 20_000): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    return await Promise.race([
      promise,
      new Promise<never>((_resolve, reject) => {
        timer = setTimeout(() => {
          reject(
            new GeminiServiceError(
              "AI_TIMEOUT",
              504,
              "AI request timed out while waiting for a response.",
            ),
          );
        }, timeoutMs);
      }),
    ]);
  } finally {
    if (timer) clearTimeout(timer);
  }
}
