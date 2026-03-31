import Link from "next/link";

const stats = [
  { value: "15+", label: "ツール比較" },
  { value: "最大50%", label: "継続報酬" },
  { value: "毎日", label: "更新" },
];

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden py-20 sm:py-28 px-4">
      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 0%, rgba(99,102,241,0.15) 0%, transparent 70%)",
        }}
      />

      <div className="relative max-w-4xl mx-auto text-center">
        {/* Headline */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight mb-6 animate-fade-in">
          2026年、
          <span className="gradient-text">最強のAIツール</span>
          を見つけよう
        </h1>

        {/* Subtitle */}
        <p
          className="text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-in"
          style={{ color: "var(--text-secondary)" }}
        >
          15以上のAIツールを料金・機能・報酬率で徹底比較。
          <br className="hidden sm:block" />
          あなたに最適なAIツールが見つかります。
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 animate-fade-in">
          <Link
            href="/ranking"
            className="cta-button py-3.5 px-8 rounded-xl font-bold text-white text-base"
          >
            ランキングを見る
          </Link>
          <Link
            href="/category"
            className="py-3.5 px-8 rounded-xl font-bold text-base transition-colors"
            style={{
              border: "1px solid var(--border-color)",
              color: "var(--text-primary)",
            }}
          >
            カテゴリで探す
          </Link>
        </div>

        {/* Stats */}
        <div className="flex justify-center gap-8 sm:gap-16 animate-fade-in">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div
                className="text-2xl sm:text-3xl font-extrabold"
                style={{ color: "var(--accent-primary)" }}
              >
                {stat.value}
              </div>
              <div
                className="text-xs sm:text-sm mt-1"
                style={{ color: "var(--text-secondary)" }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
