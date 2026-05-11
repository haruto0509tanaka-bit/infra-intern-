import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "InfraCo - インフラインターン求人",
  description: "インフラ系インターンを探す・募集するプラットフォーム",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}