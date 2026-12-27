import { neon } from "@neondatabase/serverless";
export function sqlClient() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL is not configured. Add your Neon connection string in environment variables.");
  return neon(url);
}
export async function ensureTable() {
  const sql=sqlClient();
  await sql`CREATE TABLE IF NOT EXISTS scenarios (
    id TEXT PRIMARY KEY, name TEXT NOT NULL, workload JSONB NOT NULL,
    result JSONB NOT NULL, created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )`;
  return sql;
}
