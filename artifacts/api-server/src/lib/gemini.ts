import { GoogleGenAI, ThinkingLevel, Type, type FunctionDeclaration } from "@google/genai";
import { triggerQuotaCooldown } from "./aiQuotaGuard";

export const GEMINI_MODEL = "gemini-4-hydrogen" as const;

export { ThinkingLevel, Type, type FunctionDeclaration };

export type GeminiErrorCode =
  | "GEMINI_API_KEY_MISSING"
  | "GEMINI_API_KEY_INVALID"
  | "GEMINI_API_KEY_RESTRICTED"
  | "AI_NOT_CONFIGURED"
  | "AI_QUOTA_EXCEEDED"
  | "AI_MODEL_UNAVAILABLE"
  | "AI_TIMEOUT"
  | "AI_UPSTREAM_ERROR";

export function sanitizeUpstreamMessage(raw: string): string {
  let sanitized = raw
    .replace(/AIza[0-9A-Za-z_-]{10,}/g, "[REDACTED_KEY]")
    .replace(/Bearer\s+[^\s]+/gi, "Bearer [REDACTED]")
    .replace(/([?&]key=)[^&\s]+/gi, "$1[REDACTED]");

  const activeKey = process.env.GEMINI_API_KEY?.trim();
  if (activeKey && activeKey.length >= 8) {
    sanitized = sanitized.split(activeKey).join("[REDACTED_KEY]");
  }

  return sanitized.slice(0, 300);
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

const PLACEHOLDER_KEY_PATTERNS = [
  /^MY_GEMINI_API_KEY$/i,
  /^YOUR_GEMINI_API_KEY$/i,
  /^YOUR_API_KEY$/i,
  /^GEMINI_API_KEY$/i,
  /^PLACEHOLDER$/i,
  /^CHANGE_ME$/i,
];

export function isPlaceholderGeminiKey(key: string): boolean {
  const trimmed = key.trim();
  if (!trimmed) return false;
  return PLACEHOLDER_KEY_PATTERNS.some((re) => re.test(trimmed));
}

export function getGeminiApiKey(): string {
  return process.env.GEMINI_API_KEY?.trim() ?? "";
}

export function getGeminiKeyDiagnostic(): {
  status: "missing" | "placeholder" | "configured";
  configured: boolean;
  keyLength: number;
} {
  const raw = getGeminiApiKey();
  if (!raw) {
    return { status: "missing", configured: false, keyLength: 0 };
  }
  if (isPlaceholderGeminiKey(raw)) {
    return { status: "placeholder", configured: false, keyLength: raw.length };
  }
  return { status: "configured", configured: true, keyLength: raw.length };
}

export function isGeminiConfigured(): boolean {
  return getGeminiKeyDiagnostic().configured;
}

export function createGeminiClient(): GoogleGenAI {
  const diag = getGeminiKeyDiagnostic();
  if (!diag.configured) {
    throw new GeminiServiceError(
      "GEMINI_API_KEY_MISSING",
      503,
      diag.status === "placeholder"
        ? "GEMINI_API_KEY on the server process is still set to a placeholder value rather than an active secret."
        : "GEMINI_API_KEY is missing or empty on the server.",
    );
  }

  return new GoogleGenAI({
    apiKey: getGeminiApiKey(),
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
    upstreamStatus === 403 ||
    lower.includes("permission_denied") ||
    lower.includes("api_key_service_blocked") ||
    lower.includes("api_key_ip_address_blocked") ||
    lower.includes("api_key_http_referrer_blocked") ||
    lower.includes("api_key_android_app_blocked") ||
    lower.includes("api_key_ios_app_blocked") ||
    lower.includes("has not been used in project") ||
    lower.includes("requests to this api") ||
    lower.includes("restricted")
  ) {
    return new GeminiServiceError(
      "GEMINI_API_KEY_RESTRICTED",
      503,
      "Server Gemini API key is restricted (Generative Language API disabled or blocked by API/IP/referrer restrictions).",
      { upstreamStatus: upstreamStatus ?? 403, upstreamReason },
    );
  }

  if (
    upstreamStatus === 401 ||
    lower.includes("api_key_invalid") ||
    lower.includes("api key not valid") ||
    lower.includes("api key") ||
    lower.includes("unauthorized") ||
    lower.includes("401")
  ) {
    return new GeminiServiceError(
      "GEMINI_API_KEY_INVALID",
      503,
      "Server Gemini API key was rejected as invalid by Google Gemini API.",
      { upstreamStatus: upstreamStatus ?? 400, upstreamReason },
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
