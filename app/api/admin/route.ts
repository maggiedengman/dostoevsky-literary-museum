import { env } from "cloudflare:workers";
import { getChatGPTUser } from "../../chatgpt-auth";
import { ensureUpdatesTable } from "../updates/route";

async function requireCurator() {
  const user = await getChatGPTUser();
  const adminEmail = (env as unknown as { ADMIN_EMAIL?: string }).ADMIN_EMAIL;
  return Boolean(user && adminEmail && user.email.toLowerCase() === adminEmail.toLowerCase());
}

export async function GET() {
  if (!(await requireCurator())) return Response.json({ error: "无馆长权限" }, { status: 403 });
  await ensureUpdatesTable();
  const [updates, messages] = await Promise.all([
    env.DB.prepare("SELECT id, category, title, summary, event_date AS eventDate, url, published, created_at AS createdAt FROM curator_updates ORDER BY created_at DESC").all(),
    env.DB.prepare("SELECT id, content, created_at AS createdAt FROM reader_messages ORDER BY created_at DESC LIMIT 100").all(),
  ]);
  return Response.json({ updates: updates.results, messages: messages.results });
}

export async function POST(request: Request) {
  if (!(await requireCurator())) return Response.json({ error: "无馆长权限" }, { status: 403 });
  await ensureUpdatesTable();
  const body = await request.json() as { category?: string; title?: string; summary?: string; eventDate?: string; url?: string; published?: boolean };
  const category = body.category?.trim(); const title = body.title?.trim(); const summary = body.summary?.trim(); const eventDate = body.eventDate?.trim(); const url = body.url?.trim();
  if (!category || !title || !summary || !eventDate || !url) return Response.json({ error: "请完整填写动态信息" }, { status: 400 });
  const createdAt = Date.now();
  const result = await env.DB.prepare("INSERT INTO curator_updates (category, title, summary, event_date, url, published, created_at) VALUES (?, ?, ?, ?, ?, ?, ?) RETURNING id").bind(category, title, summary, eventDate, url, body.published === false ? 0 : 1, createdAt).first<{ id: number }>();
  return Response.json({ update: { id: result?.id, category, title, summary, eventDate, url, published: body.published === false ? 0 : 1, createdAt } });
}

export async function DELETE(request: Request) {
  if (!(await requireCurator())) return Response.json({ error: "无馆长权限" }, { status: 403 });
  const { searchParams } = new URL(request.url); const type = searchParams.get("type"); const id = Number(searchParams.get("id"));
  if (!Number.isInteger(id) || id < 1) return Response.json({ error: "无效记录" }, { status: 400 });
  if (type === "message") await env.DB.prepare("DELETE FROM reader_messages WHERE id = ?").bind(id).run();
  else if (type === "update") await env.DB.prepare("DELETE FROM curator_updates WHERE id = ?").bind(id).run();
  else return Response.json({ error: "无效类型" }, { status: 400 });
  return Response.json({ ok: true });
}
