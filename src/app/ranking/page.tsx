"use client";

import { useState } from "react";
import { tools, categories, getToolsByCategory, getTierATools } from "@/data/tools";
import type { Tool } from "@/data/tools";
import ToolCard from "@/components/ToolCard";

const filterTabs = [
  { key: "all", label: "全体" },
  { key: "tier-a", label: "Tier-A" },
  ...categories.map((c) => ({ key: c.slug, label: c.name })),
];

function badgeColor(rank: number): string {
  if (rank === 1) return "bg-yellow-500";
  if (rank === 2) return "bg-gray-400";
  if (rank === 3) return "bg-amber-700";
  return "bg-gray-600";
}

export default function RankingPage() {
  const [activeFilter, setActiveFilter] = useState("all");

  const filtered: Tool[] = (() => {
    if (activeFilter === "all") return [...tools];
    if (activeFilter === "tier-a") return getTierATools();
    return getToolsByCategory(activeFilter);
  })();

  const sorted = filtered.sort((a, b) => b.rating - a.rating);

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-center mb-4">
        <span className="gradient-text">AIツールランキング 2026</span>
      </h1>
      <p className="text-center mb-10" style={{ color: "var(--text-secondary)" }}>
        厳選AIツールを総合評価で徹底ランキング
      </p>

      {/* Filter Tabs */}
      <div className="flex flex-wrap justify-center gap-2 mb-10">
        {filterTabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveFilter(tab.key)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
              activeFilter === tab.key
                ? "cta-button text-white"
                : "border hover:opacity-80"
            }`}
            style={
              activeFilter !== tab.key
                ? { borderColor: "var(--border-color)", color: "var(--text-secondary)" }
                : undefined
            }
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Ranked Tools */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sorted.map((tool, index) => (
          <div key={tool.slug} className="relative">
            {/* Rank Badge */}
            <div
              className={`absolute -top-3 -left-3 z-10 w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm ${badgeColor(index + 1)}`}
            >
              #{index + 1}
            </div>
            {/* Commission Badge */}
            <div
              className="absolute -top-3 -right-3 z-10 px-3 py-1 rounded-full text-xs font-bold text-white"
              style={{ background: "var(--success)" }}
            >
              報酬 {tool.commission}
            </div>
            <ToolCard tool={tool} />
          </div>
        ))}
      </div>
    </div>
  );
}
