import { env } from "cloudflare:workers";

const schema = `CREATE TABLE IF NOT EXISTS curator_updates (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  category TEXT NOT NULL,
  title TEXT NOT NULL,
  summary TEXT NOT NULL,
  event_date TEXT NOT NULL,
  url TEXT NOT NULL,
  published INTEGER NOT NULL DEFAULT 1,
  created_at INTEGER NOT NULL
)`;

export async function ensureUpdatesTable() {
  await env.DB.batch([
    env.DB.prepare(schema),
    env.DB.prepare("CREATE INDEX IF NOT EXISTS idx_curator_updates_published_created_at ON curator_updates(published, created_at DESC)"),
  ]);
}

export async function GET() {
  await ensureUpdatesTable();
  const result = await env.DB.prepare("SELECT id, category, title, summary, event_date AS eventDate, url, created_at AS createdAt FROM curator_updates WHERE published = 1 ORDER BY created_at DESC LIMIT 12").all();
  return Response.json({ updates: result.results });
}
