import { categories, getTopTools, getTierATools } from "@/data/tools";
import HeroSection from "@/components/HeroSection";
import ToolCard from "@/components/ToolCard";
import CategoryCard from "@/components/CategoryCard";
import ComparisonTable from "@/components/ComparisonTable";

const benefits = [
  {
    icon: "🔍",
    title: "厳選15+ツール",
    description: "主要AIツールを網羅的に比較",
  },
  {
    icon: "💰",
    title: "継続報酬で安定収入",
    description: "最大50%の高報酬プログラム",
  },
  {
    icon: "🔄",
    title: "毎日自動更新",
    description: "最新情報を常にお届け",
  },
];

export default function HomePage() {
  const topTools = getTopTools(6);
  const tierATools = getTierATools();

  return (
    <>
      <HeroSection />

      {/* おすすめAIツール */}
      <section className="animate-fade-in max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-10">
          <span className="gradient-text">おすすめAIツール</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {topTools.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      </section>

      {/* カテゴリから探す */}
      <section className="animate-fade-in max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-10">
          <span className="gradient-text">カテゴリから探す</span>
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {categories.map((category) => (
            <CategoryCard key={category.slug} category={category} />
          ))}
        </div>
      </section>

      {/* 高報酬ツール TOP5 */}
      <section className="animate-fade-in max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-10">
          <span className="gradient-text">高報酬ツール TOP5</span>
        </h2>
        <ComparisonTable tools={tierATools} />
      </section>

      {/* なぜAIツールナビ？ */}
      <section className="animate-fade-in max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-10">
          <span className="gradient-text">なぜAIツールナビ？</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {benefits.map((benefit) => (
            <div
              key={benefit.title}
              className="rounded-2xl p-8 text-center card-hover"
              style={{ background: "var(--bg-card)", border: "1px solid var(--border-color)" }}
            >
              <div className="text-4xl mb-4">{benefit.icon}</div>
              <h3 className="text-xl font-bold mb-2">{benefit.title}</h3>
              <p style={{ color: "var(--text-secondary)" }}>
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
