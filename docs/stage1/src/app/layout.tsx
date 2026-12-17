import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "习惯打卡系统",
  description: "简单的每日习惯打卡工具",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
