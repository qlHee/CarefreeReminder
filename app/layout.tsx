import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Carefree Reminder",
  description: "管理您的提醒事项",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <body className="bg-gray-50" suppressHydrationWarning>{children}</body>
    </html>
  );
}

