/**
 * Seeds an initial admin user if none exists.
 * Run once on startup.
 */
import bcrypt from "bcryptjs";
import { db, adminUsersTable } from "@workspace/db";
import { sql } from "drizzle-orm";
import { logger } from "./logger";

export async function seedAdminUser() {
  try {
    const [existing] = await db
      .select({ count: sql<number>`count(*)::int` })
      .from(adminUsersTable);

    if (existing.count > 0) return;

    const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
    const adminPassword = process.env.ADMIN_DEFAULT_PASSWORD;

    if (!adminEmail || !adminPassword || adminPassword.trim().length === 0) {
      logger.warn(
        "Initial admin seeding skipped: ADMIN_EMAIL and ADMIN_DEFAULT_PASSWORD are not configured",
      );
      return;
    }

    const passwordHash = await bcrypt.hash(adminPassword, 12);

    await db.insert(adminUsersTable).values({
      email: adminEmail,
      passwordHash,
      name: "Admin",
      role: "admin",
    });

    logger.info("Initial admin user seeded");
  } catch (err) {
    logger.error(
      { errName: err instanceof Error ? err.name : typeof err },
      "Failed to seed admin user",
    );
  }
}
