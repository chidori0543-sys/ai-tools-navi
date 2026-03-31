import Link from "next/link";
import type { Category } from "@/data/tools";
import { tools } from "@/data/tools";

type CategoryCardProps = {
  category: Category;
};

export default function CategoryCard({ category }: CategoryCardProps) {
  const toolCount = tools.filter((t) =>
    t.category.includes(category.slug)
  ).length;

  return (
    <Link href={`/category/${category.slug}`}>
      <div
        className="card-hover rounded-2xl p-6 h-full"
        style={{
          backgroundColor: "var(--bg-card)",
          border: "1px solid var(--border-color)",
        }}
      >
        <span className="text-4xl block mb-3">{category.icon}</span>
        <h3 className="font-bold text-lg mb-1">{category.name}</h3>
        <p
          className="text-sm mb-4 leading-relaxed"
          style={{ color: "var(--text-secondary)" }}
        >
          {category.description}
        </p>
        <span
          className="text-xs font-semibold"
          style={{ color: "var(--accent-primary)" }}
        >
          {toolCount} ツール →
        </span>
      </div>
    </Link>
  );
}
