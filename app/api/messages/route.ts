import { env } from "cloudflare:workers";

const schema = `CREATE TABLE IF NOT EXISTS reader_messages (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  content TEXT NOT NULL,
  created_at INTEGER NOT NULL
)`;

export async function POST(request: Request) {
  const body = await request.json() as { content?: string };
  const content = body.content?.trim().slice(0, 300);
  if (!content) return Response.json({ error: "留言不能为空" }, { status: 400 });
  await env.DB.prepare(schema).run();
  await env.DB.prepare("INSERT INTO reader_messages (content, created_at) VALUES (?, ?)").bind(content, Date.now()).run();
  return Response.json({ ok: true });
}
