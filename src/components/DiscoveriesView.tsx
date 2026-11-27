import React, { useState } from "react";
import { ChevronDown, ChevronUp, RefreshCw } from "lucide-react";
import { DID_YOU_KNOW_FACTS, DISCOVERY_TOPICS } from "../data/lunarData";

interface DiscoveriesViewProps {
  factsViewedCount: number;
  onFactViewed: () => void;
}

const PHASE_NAMES = [
  { maxDay: 1.5, name: "New Moon", note: "Moon sits between Earth and Sun; near side is unlit." },
  { maxDay: 6.5, name: "Waxing Crescent", note: "Slender sunlit crescent widens each evening in the western sky." },
  { maxDay: 8.5, name: "First Quarter", note: "Half of the near side is illuminated; shadows sharpen crater walls." },
  { maxDay: 13.5, name: "Waxing Gibbous", note: "More than half of the near side glows as the Moon approaches opposition." },
  { maxDay: 16.0, name: "Full Moon", note: "Sun fully illuminates the near side; Tycho's bright ray system shines." },
  { maxDay: 21.0, name: "Waning Gibbous", note: "Illumination recedes across Mare Crisium and Mare Tranquillitatis." },
  { maxDay: 23.5, name: "Last Quarter", note: "Opposite half illuminated; visible prominently in morning skies." },
  { maxDay: 29.53, name: "Waning Crescent", note: "Final slender arc before returning to New Moon alignment." },
];

export const DiscoveriesView: React.FC<DiscoveriesViewProps> = ({
  factsViewedCount,
  onFactViewed,
}) => {
  const [randomFactIdx, setRandomFactIdx] = useState(0);
  const [expandedTopicIds, setExpandedTopicIds] = useState<string[]>([
    DISCOVERY_TOPICS[0].id,
  ]);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [lunarDay, setLunarDay] = useState<number>(14.8);

  const categories = ["All", ...DISCOVERY_TOPICS.map((t) => t.category)];

  const visibleTopics =
    selectedCategory === "All"
      ? DISCOVERY_TOPICS
      : DISCOVERY_TOPICS.filter((t) => t.category === selectedCategory);

  const nextRandomFact = () => {
    setRandomFactIdx((prev) => (prev + 1) % DID_YOU_KNOW_FACTS.length);
    onFactViewed();
  };

  const toggleTopic = (id: string) => {
    setExpandedTopicIds((prev) => {
      const exists = prev.includes(id);
      if (!exists) {
        onFactViewed();
      }
      return exists ? prev.filter((item) => item !== id) : [...prev, id];
    });
  };

  // Compute Moon phase illumination fraction from synodic day (0..29.53)
  const synodicPeriod = 29.53;
  const phaseFraction = (lunarDay % synodicPeriod) / synodicPeriod;
  const illuminationPct = Math.round(
    ((1 - Math.cos(phaseFraction * Math.PI * 2)) / 2) * 100
  );
  const currentPhaseInfo =
    PHASE_NAMES.find((p) => lunarDay <= p.maxDay) || PHASE_NAMES[0];

  // SVG terminator path calculation for crisp live lunar phase preview
  const angle = phaseFraction * Math.PI * 2;
  const rx = Math.abs(Math.cos(angle)) * 56;
  const isWaxing = phaseFraction <= 0.5;
  const litPath =
    phaseFraction === 0 || phaseFraction > 0.99
      ? ""
      : isWaxing
        ? `M 70,14 A 56,56 0 0,1 70,126 A ${rx},56 0 0,${phaseFraction < 0.25 ? 0 : 1} 70,14 Z`
        : `M 70,14 A 56,56 0 0,0 70,126 A ${rx},56 0 0,${phaseFraction < 0.75 ? 1 : 0} 70,14 Z`;

  return (
    <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pb-24 space-y-10">
      <div className="space-y-3 max-w-3xl">
        <div className="text-xs font-mono-tabular uppercase tracking-widest text-sky-400">
          Section 02 · Lunar Science &amp; Phenomena
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-white [text-wrap:balance]">
          Lunar Discoveries &amp; Scientific Facts
        </h1>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
          Explore the Moon&apos;s interior, surface minerals, polar ice reservoirs,
          and orbital mechanics through interactive briefings and live phase geometry.
        </p>
      </div>

      {/* Top Interactive Band: "Did You Know?" + Live Moon Phase Simulator */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Did You Know Generator */}
        <div className="lg:col-span-6 border border-slate-800 bg-[#0b101d]/90 rounded-xl p-6 flex flex-col justify-between space-y-5">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-4">
              <span className="text-xs font-mono-tabular uppercase tracking-wider text-sky-400">
                Did You Know?
              </span>
              <span className="text-xs font-mono-tabular text-slate-400">
                Facts Explored: {factsViewedCount}
              </span>
            </div>
            <p className="text-base sm:text-lg text-slate-100 leading-relaxed font-medium">
              {DID_YOU_KNOW_FACTS[randomFactIdx]}
            </p>
          </div>
          <div className="flex items-center justify-between gap-4 pt-2 border-t border-slate-800/80">
            <span className="text-xs font-mono-tabular text-slate-400">
              Archive Fact #{randomFactIdx + 1} / {DID_YOU_KNOW_FACTS.length}
            </span>
            <button
              type="button"
              onClick={nextRandomFact}
              className="inline-flex items-center gap-2 px-4 py-2 bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold text-xs sm:text-sm rounded-lg transition-colors cursor-pointer whitespace-nowrap"
            >
              <RefreshCw className="w-4 h-4" />
              Next Lunar Fact
            </button>
          </div>
        </div>

        {/* Interactive Moon Phase Simulator */}
        <div className="lg:col-span-6 border border-slate-800 bg-[#0b101d]/90 rounded-xl p-6 flex flex-col sm:flex-row items-center gap-6">
          <div className="shrink-0">
            <svg
              viewBox="0 0 140 140"
              className="w-32 h-32 sm:w-36 sm:h-36"
              aria-label={`Moon phase simulation: ${currentPhaseInfo.name}`}
            >
              <circle cx="70" cy="70" r="56" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />
              {litPath && <path d={litPath} fill="#e2e8f0" />}
            </svg>
          </div>

          <div className="flex-1 w-full space-y-3">
            <div className="flex items-baseline justify-between gap-3">
              <div>
                <div className="text-xs font-mono-tabular uppercase tracking-wider text-sky-400">
                  Interactive Phase Lab
                </div>
                <h2 className="font-display text-xl font-bold text-white mt-0.5">
                  {currentPhaseInfo.name}
                </h2>
              </div>
              <div className="text-right font-mono-tabular">
                <div className="text-lg font-semibold text-white">{illuminationPct}%</div>
                <div className="text-xs text-slate-400">Illuminated</div>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {currentPhaseInfo.note}
            </p>

            <div className="space-y-1.5 pt-1">
              <div className="flex justify-between text-xs font-mono-tabular text-slate-400">
                <span>Synodic Day: {lunarDay.toFixed(1)} / 29.5</span>
                <span>0 = New · 14.8 = Full</span>
              </div>
              <input
                type="range"
                min={0}
                max={29.5}
                step={0.1}
                value={lunarDay}
                onChange={(e) => setLunarDay(Number(e.target.value))}
                aria-label="Scrub lunar cycle day"
                className="w-full accent-sky-400 cursor-pointer"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2 pb-4 border-b border-slate-800/80">
        {categories.map((cat) => {
          const active = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                active
                  ? "bg-sky-500 text-slate-950"
                  : "bg-slate-900/80 text-slate-300 border border-slate-800 hover:border-slate-700 hover:text-white"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Categorized Discovery Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
        {visibleTopics.map((topic) => {
          const isOpen = expandedTopicIds.includes(topic.id);
          return (
            <article
              key={topic.id}
              className="border border-slate-800/90 bg-[#0b101d]/90 rounded-xl p-6 space-y-4"
            >
              <div className="space-y-2">
                <div className="text-xs font-mono-tabular text-sky-400">
                  {topic.category}
                </div>
                <h3 className="font-display text-xl font-semibold text-white">
                  {topic.title}
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {topic.shortSummary}
                </p>
              </div>

              {/* Tabular Key Metrics */}
              <div className="grid grid-cols-2 gap-4 py-3 border-y border-slate-800/80">
                {topic.metrics.map((metric) => (
                  <div key={metric.label}>
                    <div className="text-xs text-slate-400">{metric.label}</div>
                    <div className="text-base font-semibold text-white font-mono-tabular mt-0.5">
                      {metric.value}
                    </div>
                  </div>
                ))}
              </div>

              {isOpen && (
                <div className="space-y-3 pt-1">
                  <p className="text-sm text-slate-200 leading-relaxed">
                    {topic.deepDive}
                  </p>
                  <ul className="space-y-1.5 text-sm text-slate-300">
                    {topic.highlights.map((hl) => (
                      <li key={hl} className="flex items-start gap-2">
                        <span className="text-sky-400 mt-1" aria-hidden="true">
                          •
                        </span>
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div>
                <button
                  type="button"
                  onClick={() => toggleTopic(topic.id)}
                  aria-expanded={isOpen}
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-sky-400 hover:text-sky-300 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>
                    {isOpen ? "Collapse Scientific Briefing" : "Read Scientific Briefing"}
                  </span>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4" />
                  ) : (
                    <ChevronDown className="w-4 h-4" />
                  )}
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};
