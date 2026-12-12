import { drizzle, type NodePgDatabase } from "drizzle-orm/node-postgres";
import pg from "pg";
import * as schema from "./schema";
import { createMockDb } from "./mockDb";

const { Pool } = pg;

const isProduction = process.env.NODE_ENV === "production";
const isVercel = process.env.VERCEL === "1" || Boolean(process.env.VERCEL_ENV);
const dbUrl = process.env.SUPABASE_DATABASE_URL?.trim() || process.env.DATABASE_URL?.trim();
const poolConfig = dbUrl
  ? {
      connectionString: dbUrl,
      max: process.env.VERCEL ? 5 : 10,
      idleTimeoutMillis: 10_000,
      connectionTimeoutMillis: 10_000,
    }
  : null;

let pool: pg.Pool | null = null;
let db: NodePgDatabase<typeof schema>;

if (isProduction && isVercel) {
  if (!poolConfig) {
    throw new Error(
      "Database connection string is required on Vercel when NODE_ENV=production. Set SUPABASE_DATABASE_URL or DATABASE_URL.",
    );
  }
  pool = new Pool(poolConfig);
  db = drizzle(pool, { schema });
} else if (poolConfig) {
  try {
    pool = new Pool(poolConfig);
    db = drizzle(pool, { schema });
  } catch (err) {
    console.warn("[Server] Database connection failed — using in-memory store", err);
    db = createMockDb() as unknown as NodePgDatabase<typeof schema>;
  }
} else {
  console.warn(
    isProduction
      ? "[CloudRun] DATABASE_URL not set — using ephemeral in-memory store"
      : "[Dev] DATABASE_URL not set — using in-memory store",
  );
  db = createMockDb() as unknown as NodePgDatabase<typeof schema>;
}

export { pool, db };
export * from "./schema";
