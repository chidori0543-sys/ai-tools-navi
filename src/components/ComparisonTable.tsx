import type { Tool } from "@/data/tools";
import StarRating from "@/components/StarRating";

type ComparisonTableProps = {
  tools: Tool[];
};

export default function ComparisonTable({ tools }: ComparisonTableProps) {
  return (
    <div className="overflow-x-auto rounded-2xl" style={{ border: "1px solid var(--border-color)" }}>
      <table className="w-full text-sm" style={{ minWidth: 800 }}>
        <thead>
          <tr style={{ backgroundColor: "var(--bg-secondary)" }}>
            <th
              className="text-left py-4 px-4 font-semibold sticky left-0 z-10"
              style={{ backgroundColor: "var(--bg-secondary)" }}
            >
              ツール名
            </th>
            <th className="text-left py-4 px-4 font-semibold">料金</th>
            <th className="text-left py-4 px-4 font-semibold">報酬率</th>
            <th className="text-left py-4 px-4 font-semibold">評価</th>
            <th className="text-left py-4 px-4 font-semibold">主な機能</th>
            <th className="text-center py-4 px-4 font-semibold">リンク</th>
          </tr>
        </thead>
        <tbody>
          {tools.map((tool, i) => {
            const isHighlight = tool.tier === "A";
            const rowBg =
              i % 2 === 0 ? "var(--bg-card)" : "var(--bg-primary)";

            return (
              <tr
                key={tool.slug}
                style={{
                  backgroundColor: rowBg,
                  borderLeft: isHighlight
                    ? "3px solid var(--accent-primary)"
                    : "3px solid transparent",
                }}
              >
                {/* Name - sticky */}
                <td
                  className="py-4 px-4 font-semibold sticky left-0 z-10"
                  style={{ backgroundColor: rowBg }}
                >
                  <div className="flex items-center gap-2">
                    <span>{tool.icon}</span>
                    <span>{tool.name}</span>
                    {isHighlight && (
                      <span className="badge-tier-a px-1.5 py-0.5 rounded text-[10px] font-bold">
                        A
                      </span>
                    )}
                  </div>
                </td>

                {/* Pricing */}
                <td className="py-4 px-4">
                  <div>{tool.pricing}</div>
                  {tool.pricingNote && (
                    <div
                      className="text-xs mt-0.5"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {tool.pricingNote}
                    </div>
                  )}
                </td>

                {/* Commission */}
                <td className="py-4 px-4">
                  <span
                    className="font-bold"
                    style={{ color: "var(--accent-primary)" }}
                  >
                    {tool.commission}
                  </span>
                </td>

                {/* Rating */}
                <td className="py-4 px-4">
                  <StarRating rating={tool.rating} size="sm" />
                </td>

                {/* Features */}
                <td className="py-4 px-4">
                  <div className="flex flex-wrap gap-1">
                    {tool.features.slice(0, 3).map((f) => (
                      <span
                        key={f}
                        className="px-2 py-0.5 rounded text-xs"
                        style={{
                          backgroundColor: "var(--bg-secondary)",
                          color: "var(--text-secondary)",
                        }}
                      >
                        {f}
                      </span>
                    ))}
                  </div>
                </td>

                {/* CTA */}
                <td className="py-4 px-4 text-center">
                  <a
                    href={tool.affiliateUrl}
                    target="_blank"
                    rel="noopener noreferrer sponsored"
                    className="cta-button inline-block py-2 px-4 rounded-lg text-xs font-bold text-white whitespace-nowrap"
                  >
                    詳細を見る
                  </a>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
