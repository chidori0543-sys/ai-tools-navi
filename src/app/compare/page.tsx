"use client";

import { useState } from "react";
import { tools, getTierATools } from "@/data/tools";
import type { Tool } from "@/data/tools";
import ComparisonTable from "@/components/ComparisonTable";

export default function ComparePage() {
  const tierASlugs = getTierATools().map((t) => t.slug);
  const [selected, setSelected] = useState<Set<string>>(new Set(tierASlugs));

  const toggleTool = (slug: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(slug)) {
        next.delete(slug);
      } else {
        next.add(slug);
      }
      return next;
    });
  };

  const selectAll = () => setSelected(new Set(tools.map((t) => t.slug)));
  const selectNone = () => setSelected(new Set());
  const selectTierA = () => setSelected(new Set(tierASlugs));

  const selectedTools: Tool[] = tools.filter((t) => selected.has(t.slug));

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-center mb-4">
        <span className="gradient-text">AIツール比較</span>
      </h1>
      <p className="text-center mb-10" style={{ color: "var(--text-secondary)" }}>
        比較したいツールを選択してください
      </p>

      {/* Quick Select Buttons */}
      <div className="flex justify-center gap-3 mb-6">
        <button
          onClick={selectAll}
          className="px-4 py-2 rounded-lg text-sm font-medium border transition-colors hover:opacity-80"
          style={{ borderColor: "var(--border-color)", color: "var(--text-secondary)" }}
        >
          すべて選択
        </button>
        <button
          onClick={selectTierA}
          className="px-4 py-2 rounded-lg text-sm font-medium border transition-colors hover:opacity-80"
          style={{ borderColor: "var(--border-color)", color: "var(--text-secondary)" }}
        >
          Tier-Aのみ
        </button>
        <button
          onClick={selectNone}
          className="px-4 py-2 rounded-lg text-sm font-medium border transition-colors hover:opacity-80"
          style={{ borderColor: "var(--border-color)", color: "var(--text-secondary)" }}
        >
          選択解除
        </button>
      </div>

      {/* Tool Checkboxes */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 mb-12">
        {tools.map((tool) => (
          <label
            key={tool.slug}
            className="flex items-center gap-2 p-3 rounded-lg cursor-pointer transition-all"
            style={{
              background: selected.has(tool.slug) ? "var(--bg-card)" : "transparent",
              border: `1px solid ${selected.has(tool.slug) ? "var(--accent-primary)" : "var(--border-color)"}`,
            }}
          >
            <input
              type="checkbox"
              checked={selected.has(tool.slug)}
              onChange={() => toggleTool(tool.slug)}
              className="accent-indigo-500"
            />
            <span className="mr-1">{tool.icon}</span>
            <span className="text-sm font-medium truncate">{tool.name}</span>
          </label>
        ))}
      </div>

      {/* Comparison */}
      {selectedTools.length > 0 ? (
        <section className="animate-fade-in">
          <h2 className="text-2xl font-bold mb-6">
            比較結果（{selectedTools.length}件）
          </h2>
          <ComparisonTable tools={selectedTools} />

          {/* Feature-by-Feature */}
          <div className="mt-12">
            <h2 className="text-2xl font-bold mb-6">機能比較</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm" style={{ borderCollapse: "separate", borderSpacing: 0 }}>
                <thead>
                  <tr>
                    <th
                      className="text-left p-3 sticky left-0"
                      style={{ background: "var(--bg-secondary)" }}
                    >
                      機能 / ツール
                    </th>
                    {selectedTools.map((tool) => (
                      <th key={tool.slug} className="p-3 text-center min-w-[120px]" style={{ background: "var(--bg-secondary)" }}>
                        <span className="mr-1">{tool.icon}</span>
                        {tool.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {/* Collect all unique features */}
                  {Array.from(
                    new Set(selectedTools.flatMap((t) => t.features))
                  ).map((feature) => (
                    <tr key={feature} style={{ borderBottom: "1px solid var(--border-color)" }}>
                      <td className="p-3 sticky left-0" style={{ background: "var(--bg-primary)" }}>
                        {feature}
                      </td>
                      {selectedTools.map((tool) => (
                        <td key={tool.slug} className="p-3 text-center">
                          {tool.features.includes(feature) ? (
                            <span className="text-green-400">✓</span>
                          ) : (
                            <span style={{ color: "var(--text-secondary)" }}>—</span>
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      ) : (
        <p className="text-center py-12" style={{ color: "var(--text-secondary)" }}>
          比較するツールを選択してください
        </p>
      )}
    </div>
  );
}
