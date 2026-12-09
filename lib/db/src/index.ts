import { drizzle, type NodePgDatabase } from "drizzle-orm/node-postgres";
import pg from "pg";
import * as schema from "./schema";
import { createMockDb } from "./mockDb";

const { Pool } = pg;

const isProduction = process.env.NODE_ENV === "production";
const dbUrl = process.env.SUPABASE_DATABASE_URL || process.env.DATABASE_URL;

let pool: pg.Pool | null = null;
let db: NodePgDatabase<typeof schema>;

if (isProduction) {
  if (!dbUrl) {
    throw new Error(
      "Database connection string is required when NODE_ENV=production. Set SUPABASE_DATABASE_URL or DATABASE_URL.",
    );
  }
  pool = new Pool({ connectionString: dbUrl });
  db = drizzle(pool, { schema });
} else if (dbUrl) {
  try {
    pool = new Pool({ connectionString: dbUrl });
    db = drizzle(pool, { schema });
  } catch (err) {
    console.warn("[Dev] Database connection failed — using in-memory store", err);
    db = createMockDb() as unknown as NodePgDatabase<typeof schema>;
  }
} else {
  console.warn("[Dev] DATABASE_URL not set — using in-memory store");
  db = createMockDb() as unknown as NodePgDatabase<typeof schema>;
}

export { pool, db };
export * from "./schema";
