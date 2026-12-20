import { Request, Response, NextFunction } from "express";
import { eq } from "drizzle-orm";
import { db, adminUsersTable } from "@workspace/db";
import { ADMIN_COOKIE_NAME, verifyToken, type JwtPayload } from "../lib/jwt";

export interface AuthRequest extends Request {
  admin?: { id: number; email: string; role: string };
}

const INACTIVE_ROLES = new Set(["inactive", "disabled", "suspended"]);

export async function requireAuth(
  req: AuthRequest,
  res: Response,
  next: NextFunction,
): Promise<void> {
  const cookieToken =
    typeof req.cookies?.[ADMIN_COOKIE_NAME] === "string"
      ? (req.cookies[ADMIN_COOKIE_NAME] as string).trim()
      : "";
  const header = req.headers.authorization;
  const bearerToken = header?.startsWith("Bearer ") ? header.slice(7).trim() : "";
  const token = cookieToken || bearerToken;

  if (!token) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }

  let payload: JwtPayload;
  try {
    payload = verifyToken(token);
  } catch {
    res.status(401).json({ error: "Invalid or expired token" });
    return;
  }

  if (
    !payload ||
    typeof payload.id !== "number" ||
    !Number.isInteger(payload.id) ||
    typeof payload.email !== "string" ||
    typeof payload.role !== "string"
  ) {
    res.status(401).json({ error: "Invalid token payload" });
    return;
  }

  try {
    const [user] = await db
      .select({
        id: adminUsersTable.id,
        email: adminUsersTable.email,
        role: adminUsersTable.role,
      })
      .from(adminUsersTable)
      .where(eq(adminUsersTable.id, payload.id));

    if (
      !user ||
      user.email.toLowerCase() !== payload.email.toLowerCase() ||
      INACTIVE_ROLES.has(user.role.toLowerCase())
    ) {
      res.status(401).json({ error: "Account not found or inactive" });
      return;
    }

    req.admin = {
      id: user.id,
      email: user.email,
      role: user.role,
    };
    next();
  } catch (err) {
    req.log?.error({ err }, "Authentication lookup failed");
    res.status(500).json({ error: "Authentication service error" });
  }
}

export function requireRole(...allowedRoles: string[]) {
  return (req: AuthRequest, res: Response, next: NextFunction): void => {
    if (!req.admin) {
      res.status(401).json({ error: "Unauthorized" });
      return;
    }
    if (!allowedRoles.includes(req.admin.role)) {
      res.status(403).json({ error: "Forbidden" });
      return;
    }
    next();
  };
}

export const requireAdmin = requireRole("admin");
