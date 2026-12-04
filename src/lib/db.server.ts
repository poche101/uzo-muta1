// Server-only MySQL/MariaDB access for shared hosting. Load with
// `await import("@/lib/db.server")` inside server function handlers.
//
// Configure with one environment variable, e.g. in cPanel → Setup Node.js App:
//   DATABASE_URL=mysql://DB_USER:URL_ENCODED_PASSWORD@localhost:3306/DB_NAME
import { createPool, type Pool, type ResultSetHeader } from "mysql2/promise";

let pool: Pool | undefined;
let ready: Promise<void> | undefined;

function getPool() {
  if (pool) return pool;
  const url = process.env["DATABASE_URL"];
  if (!url) throw new Error("DATABASE_URL is not set.");
  pool = createPool({
    uri: url,
    connectionLimit: 5,
    timezone: "Z", // store and read everything as UTC
    dateStrings: true,
    charset: "utf8mb4",
  });
  return pool;
}

// Same as database/schema.sql. Running it on first use means there is no manual migration step.
const schema = [
  `CREATE TABLE IF NOT EXISTS inquiries (
    id CHAR(36) NOT NULL PRIMARY KEY,
    contact_name VARCHAR(120) NOT NULL,
    contact_email VARCHAR(254) NOT NULL,
    phone VARCHAR(40) NULL,
    organization VARCHAR(160) NULL,
    interest VARCHAR(60) NOT NULL,
    message TEXT NOT NULL,
    preferred_date DATE NULL,
    child_age INT NULL,
    participant_count INT NULL,
    activity_preferences VARCHAR(500) NULL,
    created_at DATETIME(3) NOT NULL,
    reviewed_at DATETIME(3) NULL,
    INDEX idx_inquiries_created (created_at)
  ) CHARACTER SET utf8mb4`,
  `CREATE TABLE IF NOT EXISTS registrations (
    id CHAR(36) NOT NULL PRIMARY KEY,
    guardian_name VARCHAR(120) NOT NULL,
    guardian_email VARCHAR(254) NOT NULL,
    guardian_phone VARCHAR(40) NULL,
    participant_name VARCHAR(80) NOT NULL,
    participant_age INT NOT NULL,
    program VARCHAR(120) NOT NULL,
    preferred_session VARCHAR(160) NULL,
    notes TEXT NULL,
    guardian_consent_at DATETIME(3) NOT NULL,
    created_at DATETIME(3) NOT NULL,
    reviewed_at DATETIME(3) NULL,
    INDEX idx_registrations_created (created_at)
  ) CHARACTER SET utf8mb4`,
];

function ensureSchema() {
  ready ??= (async () => {
    const db = getPool();
    for (const statement of schema) await db.query(statement);
  })().catch((error) => {
    ready = undefined; // retry on the next request
    throw error;
  });
  return ready;
}

export async function select<T>(sql: string, params: unknown[] = []): Promise<T[]> {
  await ensureSchema();
  const [rows] = await getPool().query(sql, params);
  return rows as T[];
}

export async function execute(sql: string, params: unknown[] = []): Promise<ResultSetHeader> {
  await ensureSchema();
  const [result] = await getPool().query(sql, params);
  return result as ResultSetHeader;
}

/** "2026-12-02 04:57:58.260" (UTC) -> "2026-12-02T04:57:58.260Z" */
export function toIso(value: string | null): string | null {
  return value ? `${value.replace(" ", "T")}Z` : null;
}
