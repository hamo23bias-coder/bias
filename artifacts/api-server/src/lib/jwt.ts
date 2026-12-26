import { randomBytes } from "node:crypto";
import type { CookieOptions } from "express";
import jwt from "jsonwebtoken";

const JWT_EXPIRES_IN = "24h";
const SESSION_MAX_AGE_MS = 24 * 60 * 60 * 1000;
const MIN_PRODUCTION_JWT_SECRET_LENGTH = 32;
const JWT_ALGORITHM = "HS256" as const;

export const ADMIN_COOKIE_NAME = "bias_admin_session";

export function getAdminCookieOptions(): CookieOptions {
  const isProduction = process.env.NODE_ENV === "production";
  return {
    httpOnly: true,
    secure: isProduction,
    sameSite: "strict",
    path: "/api",
    maxAge: SESSION_MAX_AGE_MS,
  };
}

export function resolveJwtSecret(): string {
  const envSecret = process.env.JWT_SECRET?.trim();
  const isProduction = process.env.NODE_ENV === "production";

  if (isProduction) {
    if (!envSecret) {
      throw new Error(
        "JWT_SECRET environment variable is required when NODE_ENV=production.",
      );
    }
    if (envSecret.length < MIN_PRODUCTION_JWT_SECRET_LENGTH) {
      throw new Error(
        `JWT_SECRET must be at least ${MIN_PRODUCTION_JWT_SECRET_LENGTH} characters long when NODE_ENV=production.`,
      );
    }
    return envSecret;
  }

  if (envSecret) {
    return envSecret;
  }

  return randomBytes(32).toString("hex");
}

const JWT_SECRET = resolveJwtSecret();

export interface JwtPayload {
  id: number;
  email: string;
  role: string;
}

export function signToken(payload: JwtPayload): string {
  return jwt.sign(payload, JWT_SECRET, {
    algorithm: JWT_ALGORITHM,
    expiresIn: JWT_EXPIRES_IN,
  });
}

export function verifyToken(token: string): JwtPayload {
  return jwt.verify(token, JWT_SECRET, {
    algorithms: [JWT_ALGORITHM],
  }) as JwtPayload;
}
