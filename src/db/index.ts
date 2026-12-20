import { sql } from "drizzle-orm";
import { drizzle, type MySql2Database } from "drizzle-orm/mysql2";
import mysql from "mysql2/promise";
import * as schema from "./schema";

export type AppDatabase = MySql2Database<typeof schema>;

let cachedPool: mysql.Pool | null = null;
let cachedDb: AppDatabase | null = null;

/**
 * Returns a singleton Drizzle ORM instance backed by a mysql2 connection pool.
 */
export function getDb(): AppDatabase {
  if (cachedDb) {
    return cachedDb;
  }

  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) {
    throw new Error("DATABASE_URL is not configured");
  }

  cachedPool = mysql.createPool(databaseUrl);
  cachedDb = drizzle(cachedPool, {
    schema,
    mode: "default",
  });

  return cachedDb;
}

/**
 * Verifies that the MySQL connection is alive.
 */
export async function checkDbConnection(): Promise<void> {
  const db = getDb();
  await db.execute(sql`SELECT 1`);
}
