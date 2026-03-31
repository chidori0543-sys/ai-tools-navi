import Link from "next/link";
import { categories } from "@/data/tools";

export default function Footer() {
  return (
    <footer
      className="mt-20 pt-16 pb-8 px-4"
      style={{
        backgroundColor: "var(--bg-secondary)",
        borderTop: "1px solid var(--border-color)",
      }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Site info */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl">🤖</span>
              <span className="gradient-text text-xl font-bold">
                AIツールナビ
              </span>
            </div>
            <p
              className="text-sm leading-relaxed"
              style={{ color: "var(--text-secondary)" }}
            >
              最新のAIツールを徹底比較。料金・機能・使いやすさを多角的に評価し、あなたに最適なAIツール選びをサポートします。
            </p>
          </div>

          {/* Category links */}
          <div>
            <h3 className="font-bold mb-4">カテゴリ</h3>
            <ul className="space-y-2">
              {categories.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/category/${cat.slug}`}
                    className="text-sm transition-colors hover:text-white"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {cat.icon} {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-bold mb-4">サイト情報</h3>
            <ul className="space-y-2">
              {[
                { href: "/ranking", label: "ランキング" },
                { href: "/compare", label: "ツール比較" },
                { href: "/blog", label: "ブログ" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm transition-colors hover:text-white"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Disclaimer */}
        <div
          className="rounded-lg p-4 mb-8 text-xs leading-relaxed"
          style={{
            backgroundColor: "var(--bg-card)",
            border: "1px solid var(--border-color)",
            color: "var(--text-secondary)",
          }}
        >
          ※当サイトはアフィリエイトプログラムに参加しています。リンク経由の購入で紹介報酬を受け取る場合があります。
        </div>

        {/* Copyright */}
        <div
          className="text-center text-xs"
          style={{ color: "var(--text-secondary)" }}
        >
          © 2026 AIツールナビ All rights reserved.
        </div>
      </div>
    </footer>
  );
}
