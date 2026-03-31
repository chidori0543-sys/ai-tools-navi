import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "AIツール最新情報",
  description: "AIツールに関する最新ニュース、活用術、比較記事を毎日自動更新でお届けします。",
};

type BlogPost = {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  category: string;
};

const blogPosts: BlogPost[] = [
  {
    slug: "chatgpt-vs-claude-2026",
    title: "【2026年最新】ChatGPT vs Claude 徹底比較！どっちを選ぶべき？",
    date: "2026-01-15",
    excerpt:
      "ChatGPT PlusとClaude Proを料金・性能・日本語対応・アフィリエイト報酬の4つの観点で徹底比較。あなたに最適なAIアシスタントが見つかります。",
    category: "比較",
  },
  {
    slug: "ai-writing-tools-guide",
    title: "AIライティングツール完全ガイド｜Jasper・Copy.ai・Writesonicを徹底解説",
    date: "2026-01-12",
    excerpt:
      "ブログ記事、広告コピー、SNS投稿の自動生成に最適なAIライティングツールを3つ厳選。機能・料金・報酬を詳しく解説します。",
    category: "ガイド",
  },
  {
    slug: "midjourney-tips-2026",
    title: "Midjourney v7 活用術｜プロ級画像を生成する10のプロンプトテクニック",
    date: "2026-01-10",
    excerpt:
      "Midjourneyの最新バージョンで高品質な画像を生成するためのプロンプトテクニックをまとめました。初心者でも今日から実践できます。",
    category: "活用術",
  },
  {
    slug: "ai-affiliate-income-report",
    title: "AIツールアフィリエイトで月10万円を達成した方法【収益レポート】",
    date: "2026-01-08",
    excerpt:
      "AIツールナビを使って月10万円のアフィリエイト収益を達成するまでの実践記録。おすすめの高報酬プログラムと戦略を公開。",
    category: "収益化",
  },
  {
    slug: "notion-ai-productivity",
    title: "Notion AI で生産性を3倍にする使い方｜実践テンプレート付き",
    date: "2026-01-05",
    excerpt:
      "Notion AIの機能を最大限に活用して業務効率化を実現する方法。すぐに使えるテンプレートも無料配布中。",
    category: "活用術",
  },
  {
    slug: "github-copilot-review",
    title: "GitHub Copilot 最新レビュー｜コーディング効率は本当に上がるのか？",
    date: "2026-01-03",
    excerpt:
      "GitHub Copilotを6ヶ月使い込んだ正直レビュー。対応言語、精度、料金、チーム利用のメリット・デメリットを解説。",
    category: "レビュー",
  },
];

function categoryColor(category: string): string {
  switch (category) {
    case "比較": return "bg-blue-600";
    case "ガイド": return "bg-green-600";
    case "活用術": return "bg-purple-600";
    case "収益化": return "bg-yellow-600";
    case "レビュー": return "bg-pink-600";
    default: return "bg-gray-600";
  }
}

export default function BlogPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-center mb-4">
        <span className="gradient-text">AIツール最新情報</span>
      </h1>
      <p className="text-center mb-2" style={{ color: "var(--text-secondary)" }}>
        AIツールに関する最新ニュース・活用術・比較記事
      </p>
      <p className="text-center text-sm mb-12" style={{ color: "var(--accent-primary)" }}>
        🔄 記事は毎日自動更新されます
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {blogPosts.map((post) => (
          <article
            key={post.slug}
            className="rounded-2xl overflow-hidden card-hover"
            style={{ background: "var(--bg-card)", border: "1px solid var(--border-color)" }}
          >
            {/* Placeholder Image Area */}
            <div
              className="h-40 flex items-center justify-center"
              style={{ background: "var(--bg-secondary)" }}
            >
              <span className="text-4xl opacity-50">📝</span>
            </div>

            <div className="p-6">
              <div className="flex items-center gap-3 mb-3">
                <span className={`${categoryColor(post.category)} px-2 py-1 rounded text-xs text-white font-medium`}>
                  {post.category}
                </span>
                <time className="text-xs" style={{ color: "var(--text-secondary)" }}>
                  {post.date}
                </time>
              </div>
              <h2 className="font-bold text-lg mb-2 line-clamp-2">
                <Link href={`/blog/${post.slug}`} className="hover:underline">
                  {post.title}
                </Link>
              </h2>
              <p className="text-sm line-clamp-3" style={{ color: "var(--text-secondary)" }}>
                {post.excerpt}
              </p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
