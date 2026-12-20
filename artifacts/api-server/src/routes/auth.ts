import { Router, type IRouter } from "express";
import bcrypt from "bcryptjs";
import { db, adminUsersTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import { ADMIN_COOKIE_NAME, getAdminCookieOptions, signToken } from "../lib/jwt";
import { requireAuth, type AuthRequest } from "../middlewares/auth";
import { loginRateLimiter } from "../middlewares/rateLimit";

const router: IRouter = Router();

// POST /api/auth/login
router.post("/auth/login", loginRateLimiter, async (req, res): Promise<void> => {
  const { email, password } = req.body as { email?: unknown; password?: unknown };
  if (
    typeof email !== "string" ||
    typeof password !== "string" ||
    !email.trim() ||
    !password
  ) {
    res.status(400).json({ error: "Email and password are required" });
    return;
  }

  const [user] = await db
    .select()
    .from(adminUsersTable)
    .where(eq(adminUsersTable.email, email.trim().toLowerCase()));

  if (!user || ["inactive", "disabled", "suspended"].includes(user.role.toLowerCase())) {
    res.status(401).json({ error: "Invalid credentials" });
    return;
  }

  const valid = await bcrypt.compare(password, user.passwordHash);
  if (!valid) {
    res.status(401).json({ error: "Invalid credentials" });
    return;
  }

  const token = signToken({ id: user.id, email: user.email, role: user.role });
  res.cookie(ADMIN_COOKIE_NAME, token, getAdminCookieOptions());
  req.log.info({ userId: user.id }, "Admin logged in");

  res.json({
    user: { id: user.id, email: user.email, name: user.name, role: user.role },
  });
});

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
router.get("/auth/me", requireAuth, async (req: AuthRequest, res): Promise<void> => {
  const [user] = await db
    .select()
    .from(adminUsersTable)
    .where(eq(adminUsersTable.id, req.admin!.id));

  if (!user) {
    res.status(401).json({ error: "User not found" });
    return;
  }

  res.json({ id: user.id, email: user.email, name: user.name, role: user.role });
});

export default router;
