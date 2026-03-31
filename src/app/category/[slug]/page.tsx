import type { Metadata } from "next";
import Link from "next/link";
import { categories, getToolsByCategory } from "@/data/tools";
import ToolCard from "@/components/ToolCard";
import ComparisonTable from "@/components/ComparisonTable";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const category = categories.find((c) => c.slug === slug);
  if (!category) return {};
  return {
    title: `${category.name} おすすめAIツール比較`,
    description: `${category.description}。厳選${category.name}ツールを料金・機能・報酬で徹底比較。`,
  };
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const category = categories.find((c) => c.slug === slug);
  if (!category) return <div className="p-8 text-center">カテゴリが見つかりません</div>;

  const categoryTools = getToolsByCategory(slug);

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm mb-8" style={{ color: "var(--text-secondary)" }}>
        <Link href="/" className="hover:underline">ホーム</Link>
        <span>/</span>
        <span>カテゴリ</span>
        <span>/</span>
        <span style={{ color: "var(--text-primary)" }}>{category.name}</span>
      </nav>

      {/* Category Header */}
      <div className="text-center mb-12 animate-fade-in">
        <div className="text-5xl mb-4">{category.icon}</div>
        <h1 className="text-4xl font-bold mb-3">
          <span className="gradient-text">{category.name}</span>
        </h1>
        <p className="text-lg" style={{ color: "var(--text-secondary)" }}>
          {category.description}
        </p>
      </div>

      {/* Tools Grid */}
      <section className="animate-fade-in mb-16">
        <h2 className="text-2xl font-bold mb-6">
          {category.name}のおすすめツール（{categoryTools.length}件）
        </h2>
        {categoryTools.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categoryTools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        ) : (
          <p style={{ color: "var(--text-secondary)" }}>
            このカテゴリにはまだツールが登録されていません。
          </p>
        )}
      </section>

      {/* Comparison Table */}
      {categoryTools.length > 1 && (
        <section className="animate-fade-in">
          <h2 className="text-2xl font-bold mb-6">
            {category.name}ツール 比較表
          </h2>
          <ComparisonTable tools={categoryTools} />
        </section>
      )}
    </div>
  );
}
