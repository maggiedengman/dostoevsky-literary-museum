import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "人是一个奥秘｜陀思妥耶夫斯基数字文学博物馆",
  description: "中文世界的陀思妥耶夫斯基电子博物馆：生平、作品版本、研究动态、现实馆藏与读者对话。",
  icons: { icon: "/favicon.svg" },
  metadataBase: new URL("https://dostoevsky-museum-cn.maggiedengman.chatgpt.site"),
  openGraph: {
    title: "陀思妥耶夫斯基数字文学博物馆",
    description: "生平、作品、研究动态、现实馆藏与读者对话。",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "陀思妥耶夫斯基数字文学博物馆" }],
    type: "website",
  },
  twitter: { card: "summary_large_image", images: ["/og.png"] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="zh-CN"><body>{children}</body></html>;
}
