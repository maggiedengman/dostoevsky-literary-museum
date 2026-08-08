import { env } from "cloudflare:workers";
import { requireChatGPTUser, chatGPTSignOutPath } from "../chatgpt-auth";
import AdminClient from "./AdminClient";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const user = await requireChatGPTUser("/admin");
  const adminEmail = (env as unknown as { ADMIN_EMAIL?: string }).ADMIN_EMAIL;
  if (!adminEmail || user.email.toLowerCase() !== adminEmail.toLowerCase()) return <main className="admin-denied"><p>403</p><h1>这里是馆长工作室</h1><span>当前账号没有管理权限。</span><a href="/">返回纪念馆</a></main>;
  return <AdminClient curator={user.displayName} signOutPath={chatGPTSignOutPath("/")} />;
}
