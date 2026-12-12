import { randomBytes } from "node:crypto";
import jwt from "jsonwebtoken";

const JWT_EXPIRES_IN = "7d";

export function resolveJwtSecret(): string {
  const envSecret = process.env.JWT_SECRET?.trim();
  const isProduction = process.env.NODE_ENV === "production";
  const isVercel = process.env.VERCEL === "1" || Boolean(process.env.VERCEL_ENV);

  if (isProduction && isVercel) {
    if (!envSecret) {
      throw new Error(
        "JWT_SECRET environment variable is required on Vercel when NODE_ENV=production.",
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
  return jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
}

export function verifyToken(token: string): JwtPayload {
  return jwt.verify(token, JWT_SECRET) as JwtPayload;
}
