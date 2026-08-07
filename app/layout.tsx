import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "人是一个奥秘｜陀思妥耶夫斯基数字文学博物馆",
  description: "中文世界的陀思妥耶夫斯基电子博物馆：生平、作品版本、研究动态、现实馆藏与读者对话。",
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="zh-CN"><body>{children}</body></html>;
}
