import { env } from "cloudflare:workers";

const schema = `CREATE TABLE IF NOT EXISTS reader_messages (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  content TEXT NOT NULL,
  created_at INTEGER NOT NULL
)`;

async function ensureTable() {
  await env.DB.batch([
    env.DB.prepare(schema),
    env.DB.prepare("CREATE INDEX IF NOT EXISTS idx_reader_messages_created_at ON reader_messages(created_at DESC)"),
  ]);
}

export async function GET() {
  await ensureTable();
  const result = await env.DB.prepare("SELECT id, content, created_at AS createdAt FROM reader_messages ORDER BY created_at DESC LIMIT 30").all();
  return Response.json({ messages: result.results });
}

export async function POST(request: Request) {
  const body = await request.json() as { content?: string };
  const content = body.content?.trim().slice(0, 300);
  if (!content) return Response.json({ error: "留言不能为空" }, { status: 400 });
  await ensureTable();
  const createdAt = Date.now();
  const result = await env.DB.prepare("INSERT INTO reader_messages (content, created_at) VALUES (?, ?) RETURNING id").bind(content, createdAt).first<{ id: number }>();
  return Response.json({ ok: true, message: { id: result?.id, content, createdAt } });
}
