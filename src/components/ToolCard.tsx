import type { Tool } from "@/data/tools";
import StarRating from "@/components/StarRating";

type ToolCardProps = {
  tool: Tool;
};

function commissionLabel(type: Tool["commissionType"]): string {
  switch (type) {
    case "recurring":
      return "継続報酬";
    case "first-year":
      return "初年度報酬";
    case "one-time":
      return "一回報酬";
  }
}

export default function ToolCard({ tool }: ToolCardProps) {
  return (
    <div
      className="card-hover rounded-2xl p-6 flex flex-col h-full"
      style={{
        backgroundColor: "var(--bg-card)",
        border: "1px solid var(--border-color)",
      }}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <span className="text-3xl">{tool.icon}</span>
          <div>
            <h3 className="font-bold text-lg">{tool.name}</h3>
            <p
              className="text-xs mt-0.5"
              style={{ color: "var(--text-secondary)" }}
            >
              {tool.tagline}
            </p>
          </div>
        </div>
        <span
          className={`px-2.5 py-1 rounded-full text-xs font-bold ${
            tool.tier === "A" ? "badge-tier-a" : "badge-tier-b"
          }`}
        >
          Tier {tool.tier}
        </span>
      </div>

      {/* Categories */}
      <div className="flex flex-wrap gap-2 mb-3">
        {tool.category.map((cat) => (
          <span
            key={cat}
            className="px-2 py-0.5 rounded text-xs"
            style={{
              backgroundColor: "var(--bg-secondary)",
              color: "var(--text-secondary)",
              border: "1px solid var(--border-color)",
            }}
          >
            {cat}
          </span>
        ))}
      </div>

      {/* Rating */}
      <div className="mb-3">
        <StarRating rating={tool.rating} size="sm" />
      </div>

      {/* Commission */}
      <div
        className="rounded-lg p-3 mb-3"
        style={{ backgroundColor: "var(--bg-secondary)" }}
      >
        <span
          className="text-lg font-bold"
          style={{ color: "var(--accent-primary)" }}
        >
          {tool.commission}
        </span>{" "}
        <span
          className="text-sm"
          style={{ color: "var(--text-secondary)" }}
        >
          {commissionLabel(tool.commissionType)}
        </span>
      </div>

      {/* Pricing */}
      <div className="mb-4 flex-1">
        <p className="text-sm font-semibold">{tool.pricing}</p>
        {tool.pricingNote && (
          <p
            className="text-xs mt-0.5"
            style={{ color: "var(--text-secondary)" }}
          >
            {tool.pricingNote}
          </p>
        )}
      </div>

      {/* CTA */}
      <a
        href={tool.affiliateUrl}
        target="_blank"
        rel="noopener noreferrer sponsored"
        className="cta-button block text-center py-3 px-4 rounded-xl font-bold text-sm text-white"
      >
        無料で試してみる →
      </a>
    </div>
  );
}
