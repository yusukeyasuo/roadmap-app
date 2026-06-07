import type { Metadata } from "next";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

export const metadata: Metadata = {
  title: "ロードマップ | 目的ファーストの人生設計ツール",
  description:
    "MB著『ロードマップ』の思想を体現した個人向けライフロードマップ管理アプリ。目的を先に定め、努力の戦略を可視化する。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className="font-sans antialiased">
        {children}
        <Toaster richColors />
      </body>
    </html>
  );
}
