const PRODUCTION_ORIGINS = [
  "https://wbias.com",
  "https://www.wbias.com",
  "https://bias-api-server.vercel.app",
];

const DEV_LOCALHOST_ORIGINS = [
  "http://localhost:3000",
  "http://localhost:4173",
  "http://localhost:5173",
  "http://127.0.0.1:3000",
  "http://127.0.0.1:4173",
  "http://127.0.0.1:5173",
];

export function normalizeOrigin(raw: string | undefined | null): string | null {
  const trimmed = raw?.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
      return null;
    }
    return parsed.origin;
  } catch {
    return null;
  }
}

export function getAllowedOrigins(): Set<string> {
  const allowed = new Set<string>(PRODUCTION_ORIGINS);

  if (process.env.NODE_ENV !== "production") {
    for (const origin of DEV_LOCALHOST_ORIGINS) {
      allowed.add(origin);
    }
  }

  for (const vercelHost of [
    process.env.VERCEL_URL,
    process.env.VERCEL_BRANCH_URL,
    process.env.VERCEL_PROJECT_PRODUCTION_URL,
  ]) {
    const host = vercelHost?.trim().replace(/^https?:\/\//, "").replace(/\/+$/, "");
    if (host && /^[a-z0-9.-]+$/i.test(host)) {
      allowed.add(`https://${host}`);
    }
  }

  const extraOrigins = (process.env.CORS_ORIGINS ?? "")
    .split(",")
    .map((origin) => normalizeOrigin(origin))
    .filter((origin): origin is string => Boolean(origin));

  for (const origin of extraOrigins) {
    allowed.add(origin);
  }

  return allowed;
}
