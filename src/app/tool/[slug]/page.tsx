import type { Metadata } from "next";
import Link from "next/link";
import { tools, categories, getToolBySlug, getToolsByCategory } from "@/data/tools";
import StarRating from "@/components/StarRating";
import ToolCard from "@/components/ToolCard";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return tools.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const tool = getToolBySlug(slug);
  if (!tool) return {};
  return {
    title: `${tool.name} レビュー・料金・アフィリエイト報酬`,
    description: `${tool.name}の詳細レビュー。${tool.tagline}。料金${tool.pricing}、報酬${tool.commission}。機能・メリット・デメリットを徹底解説。`,
  };
}

function JsonLd({ tool }: { tool: NonNullable<ReturnType<typeof getToolBySlug>> }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: tool.name,
    description: tool.description,
    review: {
      "@type": "Review",
      reviewRating: {
        "@type": "Rating",
        ratingValue: tool.rating,
        bestRating: 5,
      },
      author: { "@type": "Organization", name: "AIツールナビ" },
    },
    offers: {
      "@type": "Offer",
      price: tool.pricing,
      priceCurrency: "USD",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

export default async function ToolDetailPage({ params }: Props) {
  const { slug } = await params;
  const tool = getToolBySlug(slug);
  if (!tool) return <div className="p-8 text-center">ツールが見つかりません</div>;

  const primaryCategory = categories.find((c) => c.slug === tool.category[0]);
  const relatedTools = getToolsByCategory(tool.category[0]).filter(
    (t) => t.slug !== tool.slug
  );

  return (
    <>
      <JsonLd tool={tool} />

      <div className="max-w-4xl mx-auto px-4 py-12">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm mb-8" style={{ color: "var(--text-secondary)" }}>
          <Link href="/" className="hover:underline">ホーム</Link>
          <span>/</span>
          {primaryCategory && (
            <>
              <Link href={`/category/${primaryCategory.slug}`} className="hover:underline">
                {primaryCategory.name}
              </Link>
              <span>/</span>
            </>
          )}
          <span style={{ color: "var(--text-primary)" }}>{tool.name}</span>
        </nav>

        {/* Hero */}
        <section className="animate-fade-in rounded-2xl p-8 mb-12" style={{ background: "var(--bg-card)", border: "1px solid var(--border-color)" }}>
          <div className="flex flex-col md:flex-row md:items-center gap-6">
            <div className="text-6xl">{tool.icon}</div>
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-3xl font-bold">{tool.name}</h1>
                <span className={`px-3 py-1 rounded-full text-xs font-bold ${tool.tier === "A" ? "badge-tier-a" : "badge-tier-b"}`}>
                  Tier {tool.tier}
                </span>
              </div>
              <p className="text-lg mb-3" style={{ color: "var(--text-secondary)" }}>
                {tool.tagline}
              </p>
              <div className="flex flex-wrap items-center gap-4 mb-4">
                <StarRating rating={tool.rating} />
                <span className="font-bold">{tool.rating}/5.0</span>
                <span className="px-3 py-1 rounded-full text-sm" style={{ background: "var(--bg-secondary)", color: "var(--text-secondary)" }}>
                  {tool.pricing}
                </span>
              </div>
              {tool.pricingNote && (
                <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
                  💡 {tool.pricingNote}
                </p>
              )}
            </div>
            <div>
              <a
                href={tool.affiliateUrl}
                target="_blank"
                rel="noopener noreferrer sponsored"
                className="cta-button inline-block px-8 py-4 rounded-xl text-white font-bold text-lg whitespace-nowrap"
              >
                {tool.name}を無料で試す →
              </a>
            </div>
          </div>
        </section>

        {/* Description */}
        <section className="animate-fade-in mb-12">
          <p className="text-lg leading-relaxed" style={{ color: "var(--text-secondary)" }}>
            {tool.description}
          </p>
        </section>

        {/* 特徴 */}
        <section className="animate-fade-in mb-12">
          <h2 className="text-2xl font-bold mb-6">✨ 特徴</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {tool.features.map((feature) => (
              <div
                key={feature}
                className="flex items-center gap-3 p-3 rounded-lg"
                style={{ background: "var(--bg-card)" }}
              >
                <span className="text-green-400">✓</span>
                <span>{feature}</span>
              </div>
            ))}
          </div>
        </section>

        {/* メリット */}
        <section className="animate-fade-in mb-12">
          <h2 className="text-2xl font-bold mb-6">👍 メリット</h2>
          <ul className="space-y-3">
            {tool.pros.map((pro) => (
              <li key={pro} className="flex items-start gap-3">
                <span className="text-green-400 mt-1">●</span>
                <span>{pro}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* デメリット */}
        <section className="animate-fade-in mb-12">
          <h2 className="text-2xl font-bold mb-6">👎 デメリット</h2>
          <ul className="space-y-3">
            {tool.cons.map((con) => (
              <li key={con} className="flex items-start gap-3">
                <span className="text-red-400 mt-1">●</span>
                <span>{con}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* 活用シーン */}
        <section className="animate-fade-in mb-12">
          <h2 className="text-2xl font-bold mb-6">💡 活用シーン</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {tool.useCases.map((useCase) => (
              <div
                key={useCase}
                className="p-4 rounded-lg"
                style={{ background: "var(--bg-card)", border: "1px solid var(--border-color)" }}
              >
                {useCase}
              </div>
            ))}
          </div>
        </section>

        {/* Commission Highlight */}
        <section className="animate-fade-in mb-12">
          <div
            className="rounded-2xl p-6 text-center glow"
            style={{ background: "var(--bg-card)", border: "1px solid var(--accent-primary)" }}
          >
            <p className="text-sm mb-2" style={{ color: "var(--text-secondary)" }}>
              このツールのアフィリエイト報酬
            </p>
            <p className="text-3xl font-bold gradient-text mb-1">
              {tool.commission}
            </p>
            <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
              {tool.commissionType === "recurring"
                ? "継続報酬（毎月発生）"
                : tool.commissionType === "first-year"
                  ? "初年度報酬"
                  : "単発報酬"}
            </p>
          </div>
        </section>

        {/* Large CTA */}
        <section className="animate-fade-in mb-16 text-center">
          <a
            href={tool.affiliateUrl}
            target="_blank"
            rel="noopener noreferrer sponsored"
            className="cta-button inline-block px-12 py-5 rounded-2xl text-white font-bold text-xl"
          >
            {tool.name}を無料で試す →
          </a>
        </section>

        {/* Related Tools */}
        {relatedTools.length > 0 && (
          <section className="animate-fade-in">
            <h2 className="text-2xl font-bold mb-6">関連ツール</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedTools.slice(0, 3).map((t) => (
                <ToolCard key={t.slug} tool={t} />
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
}
