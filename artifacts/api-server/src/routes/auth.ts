import { Router, type IRouter } from "express";
import crypto from "crypto";
import bcrypt from "bcryptjs";
import { db, adminUsersTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import {
  AdminLoginValidatedBody,
  type AdminLoginValidatedInput,
} from "@workspace/api-zod";
import { ADMIN_COOKIE_NAME, getAdminCookieOptions, signToken } from "../lib/jwt";
import { requireAuth, type AuthRequest } from "../middlewares/auth";
import { adminRateLimiter, loginRateLimiter } from "../middlewares/rateLimit";
import { validateRequest, getValidated } from "../middlewares/validate";

const router: IRouter = Router();

// Lazily generated dummy bcrypt hash (cost 12) used to equalize timing when account is missing/inactive.
// Avoids embedding a static hash literal in source control while preserving constant-cost comparison.
let dummyPasswordHashPromise: Promise<string> | null = null;
function getDummyPasswordHash(): Promise<string> {
  if (!dummyPasswordHashPromise) {
    dummyPasswordHashPromise = bcrypt.hash(crypto.randomBytes(32).toString("hex"), 12);
  }
  return dummyPasswordHashPromise;
}
const INACTIVE_ROLES = new Set(["inactive", "disabled", "suspended"]);

// POST /api/auth/login
router.post(
  "/auth/login",
  loginRateLimiter,
  validateRequest({ body: AdminLoginValidatedBody }),
  async (req, res): Promise<void> => {
    const {
      body: { email, password },
    } = getValidated<AdminLoginValidatedInput>(res);

    const [user] = await db
      .select({
        id: adminUsersTable.id,
        email: adminUsersTable.email,
        name: adminUsersTable.name,
        role: adminUsersTable.role,
        passwordHash: adminUsersTable.passwordHash,
      })
      .from(adminUsersTable)
      .where(eq(adminUsersTable.email, email.toLowerCase()));

    const accountUsable = Boolean(user && !INACTIVE_ROLES.has(user.role.toLowerCase()));
    const passwordMatches = await bcrypt.compare(
      password,
      accountUsable ? user!.passwordHash : await getDummyPasswordHash(),
    );

    if (!accountUsable || !passwordMatches || !user) {
      res.status(401).json({ error: "Invalid credentials" });
      return;
    }

    const token = signToken({ id: user.id, email: user.email, role: user.role });
    res.cookie(ADMIN_COOKIE_NAME, token, getAdminCookieOptions());
    req.log.info({ userId: user.id }, "Admin logged in");

    res.json({
      user: { id: user.id, email: user.email, name: user.name, role: user.role },
    });
  },
);

// POST /api/auth/logout
router.post("/auth/logout", (req, res): void => {
  const cookieOpts = getAdminCookieOptions();
  res.clearCookie(ADMIN_COOKIE_NAME, {
    httpOnly: cookieOpts.httpOnly,
    secure: cookieOpts.secure,
    sameSite: cookieOpts.sameSite,
    path: cookieOpts.path,
  });
  req.log?.info("Admin logged out");
  res.json({ ok: true });
});

// GET /api/auth/me
router.get("/auth/me", adminRateLimiter, requireAuth, async (req: AuthRequest, res): Promise<void> => {
  const [user] = await db
    .select({
      id: adminUsersTable.id,
      email: adminUsersTable.email,
      name: adminUsersTable.name,
      role: adminUsersTable.role,
    })
    .from(adminUsersTable)
    .where(eq(adminUsersTable.id, req.admin!.id));

  if (!user) {
    res.status(401).json({ error: "User not found" });
    return;
  }

  res.json(user);
});

export default router;
