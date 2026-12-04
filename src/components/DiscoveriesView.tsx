import React, { useState } from "react";
import { ArrowRight, ChevronDown, ChevronUp, RefreshCw } from "lucide-react";
import {
  DID_YOU_KNOW_FACTS,
  DISCOVERY_TOPICS,
  GENERATED_IMAGES,
} from "../data/lunarData";
import type { DiscoveryTopic, SectionId } from "../types";
import {
  LunarInteriorAndGravityLab,
  LunarPhaseDisc,
} from "./LunarObservatoryLab";
import {
  GallerySvgPlate,
  ResilientImage,
  TimelineSvgVisual,
} from "./ScientificVisuals";

interface DiscoveriesViewProps {
  factsViewedCount: number;
  onFactViewed: () => void;
  onNavigate?: (section: SectionId) => void;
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

const DiscoveryVisualHeader: React.FC<{ topic: DiscoveryTopic }> = ({
  topic,
}) => {
  switch (topic.visualType) {
    case "origin":
      return <TimelineSvgVisual kind="theia" />;
    case "geology":
      return (
        <ResilientImage
          src={GENERATED_IMAGES.lunarRock}
          alt={topic.title}
          fallbackTitle={topic.title}
        />
      );
    case "craters":
      return (
        <ResilientImage
          src={GENERATED_IMAGES.lunarCrater}
          alt={topic.title}
          fallbackTitle={topic.title}
        />
      );
    case "minerals":
      return <GallerySvgPlate plate="anorthosite-spectrum" />;
    case "gravity":
      return (
        <ResilientImage
          src={GENERATED_IMAGES.apolloSurface}
          alt={topic.title}
          fallbackTitle={topic.title}
        />
      );
    case "water":
      return <TimelineSvgVisual kind="waterice" />;
    case "phases":
      return (
        <ResilientImage
          src={GENERATED_IMAGES.earthMoon}
          alt={topic.title}
          fallbackTitle={topic.title}
        />
      );
    case "mysteries":
    default:
      return (
        <ResilientImage
          src={GENERATED_IMAGES.moonSurfaceMap}
          alt={topic.title}
          fallbackTitle={topic.title}
        />
      );
  }
};

export const DiscoveriesView: React.FC<DiscoveriesViewProps> = ({
  factsViewedCount,
  onFactViewed,
  onNavigate,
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

  const expandAllTopics = () => {
    setExpandedTopicIds(DISCOVERY_TOPICS.map((t) => t.id));
    onFactViewed();
  };

  const collapseAllTopics = () => {
    setExpandedTopicIds([]);
  };

  const synodicPeriod = 29.53;
  const phaseFraction = (lunarDay % synodicPeriod) / synodicPeriod;
  const illuminationPct = Math.round(
    ((1 - Math.cos(phaseFraction * Math.PI * 2)) / 2) * 100
  );
  const currentPhaseInfo =
    PHASE_NAMES.find((p) => lunarDay <= p.maxDay) || PHASE_NAMES[0];

  const orbitAngle = Math.PI + phaseFraction * Math.PI * 2;
  const orbitMoonX = 95 + Math.cos(orbitAngle) * 58;
  const orbitMoonY = 70 + Math.sin(orbitAngle) * 58;

  return (
    <div className="relative z-10">
      {/* BAND 1: DARK CELESTIAL OBSERVATORY + PHASE SIMULATOR */}
      <section className="planetarium-night border-b border-sky-200/15 py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="space-y-3 max-w-3xl">
            <div className="text-xs font-mono-tabular uppercase tracking-widest text-sky-300">
              Wing 02 · Lunar Science &amp; Astrophysics
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-bold lunar-text-gradient [text-wrap:balance]">
              Lunar Discoveries &amp; Scientific Facts
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Explore the Moon&apos;s interior layers, surface mineralogy, polar ice
              traps, and orbital geometry through interactive simulations and clear
              scientific briefings.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Did You Know Generator */}
            <div className="lg:col-span-5 lunar-panel rounded-3xl p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs font-mono-tabular uppercase tracking-wider text-sky-300">
                    Did You Know?
                  </span>
                  <span className="text-xs font-mono-tabular text-indigo-200">
                    Facts Explored: {factsViewedCount}
                  </span>
                </div>
                <p className="text-lg sm:text-xl text-white leading-relaxed font-medium">
                  {DID_YOU_KNOW_FACTS[randomFactIdx]}
                </p>
              </div>
              <div className="flex items-center justify-between gap-4 pt-4 border-t border-sky-200/15">
                <span className="text-xs font-mono-tabular text-slate-400">
                  Fact #{randomFactIdx + 1} / {DID_YOU_KNOW_FACTS.length}
                </span>
                <button
                  type="button"
                  onClick={nextRandomFact}
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-sky-300 hover:bg-sky-200 text-slate-950 font-semibold text-xs sm:text-sm rounded-xl transition-colors cursor-pointer whitespace-nowrap"
                >
                  <RefreshCw className="w-4 h-4" />
                  Next Lunar Fact
                </button>
              </div>
            </div>

            {/* Orbital & Phase Geometry Simulator */}
            <div className="lg:col-span-7 lunar-panel-elevated rounded-3xl p-6 sm:p-8 space-y-5">
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <div>
                  <div className="text-xs font-mono-tabular uppercase tracking-wider text-sky-300">
                    Orbital Mechanics &amp; Phase Lab
                  </div>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mt-0.5">
                    {currentPhaseInfo.name}
                  </h2>
                </div>
                <div className="text-right font-mono-tabular">
                  <div className="text-xl font-bold text-sky-200">
                    {illuminationPct}% Illuminated
                  </div>
                  <div className="text-xs text-slate-400">
                    Day {lunarDay.toFixed(1)} · 5.14° Orbital Tilt
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
                <div className="sm:col-span-7 bg-slate-950/65 border border-sky-200/15 rounded-2xl p-4">
                  <svg
                    viewBox="0 0 190 140"
                    className="w-full h-36"
                    aria-label="Top-down Sun Earth Moon orbital geometry"
                  >
                    {[25, 50, 75, 100, 120].map((y) => (
                      <line
                        key={y}
                        x1="4"
                        y1={y}
                        x2="26"
                        y2={y}
                        stroke="#fde047"
                        strokeOpacity="0.45"
                        strokeWidth="1.2"
                        strokeDasharray="3 3"
                      />
                    ))}
                    <text x="6" y="14" fill="#fde047" fontSize="7.5" fontFamily="JetBrains Mono, monospace">
                      SUNLIGHT →
                    </text>

                    <circle
                      cx="95"
                      cy="70"
                      r="58"
                      fill="none"
                      stroke="rgba(125, 211, 252, 0.28)"
                      strokeWidth="1"
                      strokeDasharray="3 3"
                    />

                    <circle cx="95" cy="70" r="11" fill="#1d4ed8" stroke="#93c5fd" strokeWidth="1" />
                    <path d="M95,59 A11,11 0 0,1 95,81 Z" fill="#0f172a" opacity="0.65" />
                    <text x="84" y="92" fill="#93c5fd" fontSize="7" fontFamily="JetBrains Mono, monospace">
                      EARTH
                    </text>

                    <circle
                      cx={orbitMoonX}
                      cy={orbitMoonY}
                      r="6"
                      fill="#f1f5f9"
                      stroke="#7dd3fc"
                      strokeWidth="1"
                    />
                    <path
                      d={`M ${orbitMoonX},${orbitMoonY - 6} A 6,6 0 0,1 ${orbitMoonX},${orbitMoonY + 6} Z`}
                      fill="#0f172a"
                    />
                  </svg>
                </div>

                <div className="sm:col-span-5 flex flex-col items-center justify-center text-center space-y-2">
                  <LunarPhaseDisc
                    phaseFraction={phaseFraction}
                    size={112}
                    label={`Simulated Moon phase: ${currentPhaseInfo.name}`}
                  />
                  <span className="text-xs font-mono-tabular text-sky-200">
                    View From Earth
                  </span>
                </div>
              </div>

              <p className="text-sm text-slate-200 leading-relaxed">
                {currentPhaseInfo.note}
              </p>

              <div className="space-y-3">
                <input
                  type="range"
                  min={0}
                  max={29.5}
                  step={0.1}
                  value={lunarDay}
                  onChange={(e) => setLunarDay(Number(e.target.value))}
                  aria-label="Scrub lunar cycle day"
                  className="w-full accent-sky-300 cursor-pointer"
                />
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      { label: "New Moon", day: 0 },
                      { label: "First Quarter", day: 7.4 },
                      { label: "Full Moon", day: 14.8 },
                      { label: "Last Quarter", day: 22.1 },
                    ].map((preset) => (
                      <button
                        key={preset.label}
                        type="button"
                        onClick={() => setLunarDay(preset.day)}
                        className="px-3 py-1 text-xs font-medium rounded-lg border border-sky-200/20 bg-white/[0.05] text-slate-200 hover:text-white hover:border-sky-300/50 cursor-pointer"
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>
                  <span className="text-xs font-mono-tabular text-slate-400">
                    Synodic Day {lunarDay.toFixed(1)} / 29.5
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BAND 2: LIGHT PEARL-LAVENDER SCIENCE FIELD PLATES */}
      <section className="lunar-lavender-mist py-14 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1.5 max-w-2xl">
              <div className="text-xs font-mono-tabular uppercase tracking-widest text-indigo-700 font-semibold">
                Curated Field Guides
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
                Explore Scientific Topics &amp; Mysteries
              </h2>
            </div>

            <div className="flex items-center gap-3 text-xs sm:text-sm shrink-0">
              <button
                type="button"
                onClick={expandAllTopics}
                className="text-sky-700 hover:text-sky-900 font-semibold cursor-pointer whitespace-nowrap"
              >
                Expand All
              </button>
              <span aria-hidden="true" className="text-slate-400">·</span>
              <button
                type="button"
                onClick={collapseAllTopics}
                className="text-slate-600 hover:text-slate-900 font-medium cursor-pointer whitespace-nowrap"
              >
                Collapse All
              </button>
            </div>
          </div>

          {/* Category Filter Ribbon */}
          <div className="flex flex-wrap gap-2 pb-5 border-b border-slate-300/70">
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-xl transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? "bg-slate-900 text-white font-semibold"
                      : "bg-white/85 text-slate-700 border border-slate-300/80 hover:border-sky-600 hover:text-slate-950"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Categorized Discovery Museum Field Plates */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            {visibleTopics.map((topic) => {
              const isOpen = expandedTopicIds.includes(topic.id);
              return (
                <article
                  key={topic.id}
                  className={`rounded-3xl overflow-hidden flex flex-col transition-all ${
                    isOpen ? "museum-plate-ice" : "museum-plate-light"
                  }`}
                >
                  <div className="aspect-[16/9] w-full bg-slate-950 overflow-hidden relative">
                    <DiscoveryVisualHeader topic={topic} />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-transparent pointer-events-none" />
                    <div className="absolute bottom-3 left-5 text-xs font-mono-tabular text-sky-200">
                      {topic.category}
                    </div>
                  </div>

                  <div className="p-6 sm:p-7 space-y-5">
                    <div className="space-y-2">
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
                        {topic.title}
                      </h3>
                      <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                        {topic.shortSummary}
                      </p>
                    </div>

                  {/* Tabular Key Metrics */}
                  <div className="grid grid-cols-2 gap-4 py-3.5 border-y border-slate-200">
                    {topic.metrics.map((metric) => (
                      <div key={metric.label}>
                        <div className="text-xs text-slate-500">{metric.label}</div>
                        <div className="text-base sm:text-lg font-bold text-slate-900 font-mono-tabular mt-0.5">
                          {metric.value}
                        </div>
                      </div>
                    ))}
                  </div>

                  {isOpen && (
                    <div className="space-y-3 pt-1">
                      <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                        {topic.deepDive}
                      </p>
                      <ul className="space-y-1.5 text-sm text-slate-700">
                        {topic.highlights.map((hl) => (
                          <li key={hl} className="flex items-start gap-2">
                            <span className="text-sky-600 mt-1" aria-hidden="true">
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
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-sky-700 hover:text-sky-900 transition-colors cursor-pointer whitespace-nowrap"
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
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* BAND 3: DEEP-SCIENCE INTERIOR & GRAVITY LAB (DARK OBSERVATORY) */}
      <section className="planetarium-night border-t border-sky-200/15 py-14 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <LunarInteriorAndGravityLab variant="dark" />

          {onNavigate && (
            <div className="pt-8 border-t border-sky-200/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="text-sm sm:text-base text-slate-300">
                Continue your journey through high-resolution lunar photography and
                curatorial plates.
              </div>
              <button
                type="button"
                onClick={() => onNavigate("gallery")}
                className="inline-flex items-center gap-2 px-6 py-3 bg-sky-300 hover:bg-sky-200 text-slate-950 font-semibold text-sm rounded-xl transition-colors cursor-pointer self-start sm:self-auto whitespace-nowrap"
              >
                Enter Lunar Gallery
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
