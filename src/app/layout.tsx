import type { Metadata } from "next";
import { Inter, Noto_Sans_JP } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const notoSansJP = Noto_Sans_JP({
  subsets: ["latin"],
  variable: "--font-noto-sans-jp",
  display: "swap",
});

export const metadata: Metadata = {
  title: "AIツールナビ | 2026年最新AIツール比較・おすすめランキング",
  description:
    "2026年最新のAIツールを徹底比較。ChatGPT、Jasper、Midjourney、Notion AIなど15以上のAIツールの料金・機能・口コミを比較して、あなたに最適なAIツールが見つかります。",
  keywords:
    "AIツール,AI比較,AIおすすめ,ChatGPT,Jasper,Midjourney,Notion AI,AIランキング",
  openGraph: {
    title: "AIツールナビ | 2026年最新AIツール比較・おすすめランキング",
    description:
      "15以上のAIツールを徹底比較。料金・機能・報酬率で最適なAIツールが見つかる。",
    type: "website",
    locale: "ja_JP",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja" className={`${inter.variable} ${notoSansJP.variable}`}>
      <body className="min-h-screen flex flex-col antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
