import React, { useEffect, useState } from "react";
import {
  ArrowRight,
  Maximize2,
  Mic,
  RefreshCw,
  RotateCcw,
  Send,
  Square,
  Volume2,
  VolumeX,
} from "lucide-react";
import {
  GENERATED_IMAGES,
  HERO_DYNAMIC_FACTS,
  SUGGESTED_ASSISTANT_QUESTIONS,
} from "../data/lunarData";
import type { LunaAssistantController } from "../hooks/useLunaAssistant";
import type { SectionId } from "../types";
import { LunaOrbStage } from "./LunaOrbStage";
import {
  LiveLunarEphemerisStrip,
  LunarInteriorAndGravityLab,
} from "./LunarObservatoryLab";
import { Moon3D } from "./Moon3D";
import { GallerySvgPlate, ResilientImage } from "./ScientificVisuals";

interface HomeViewProps {
  onNavigate: (section: SectionId) => void;
  overallProgressPercent: number;
  luna: LunaAssistantController;
}

const LUNAR_METRICS = [
  { label: "Mean Earth Distance", value: "384,400", unit: "km" },
  { label: "Surface Gravity", value: "1.62", unit: "m/s²" },
  { label: "Sidereal Orbit", value: "27.32", unit: "days" },
  { label: "Mean Radius", value: "1,737.4", unit: "km" },
];

export const HomeView: React.FC<HomeViewProps> = ({
  onNavigate,
  overallProgressPercent,
  luna,
}) => {
  const [factIndex, setFactIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setFactIndex((prev) => (prev + 1) % HERO_DYNAMIC_FACTS.length);
    }, 9000);
    return () => clearInterval(timer);
  }, []);

  const cycleFact = () => {
    setFactIndex((prev) => (prev + 1) % HERO_DYNAMIC_FACTS.length);
  };

  const latestReply =
    [...luna.messages].reverse().find((m) => m.role === "model") ||
    luna.messages[0];
  const latestUserMsg = [...luna.messages]
    .reverse()
    .find((m) => m.role === "user");

  return (
    <div className="relative z-10">
      {/* ====================================================================
          BAND 1: MIDNIGHT PLANETARIUM HERO STAGE (Dark Celestial)
      ==================================================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-14 lg:pt-12 lg:pb-18">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Editorial Intro (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="text-xs font-mono-tabular tracking-widest uppercase text-sky-300">
              Digital Lunar Planetarium · Observatory
            </div>

            <h1 className="font-display text-4xl sm:text-5xl xl:text-6xl font-bold tracking-tight lunar-text-gradient leading-[1.04] [text-wrap:balance]">
              MOONXPLORER
            </h1>

            <p className="text-xl sm:text-2xl text-indigo-100 font-medium [text-wrap:balance]">
              Explore the Moon. Discover the Unknown.
            </p>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-lg">
              Journey through 4.51 billion years of lunar history—rotate our
              real-time 3D Moon, trace Apollo and Artemis expeditions, uncover polar
              ice science, and converse aloud with LUNA.
            </p>

            {/* Primary CTA + Voice Shortcut */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <button
                type="button"
                onClick={() => {
                  const el = document.getElementById("curated-exhibitions");
                  if (el) {
                    el.scrollIntoView({ behavior: "smooth" });
                  } else {
                    onNavigate("timeline");
                  }
                }}
                className="inline-flex items-center gap-2 px-6 py-3 bg-sky-300 hover:bg-sky-200 text-slate-950 font-semibold text-sm rounded-xl transition-all shadow-[0_0_28px_rgba(125,211,252,0.38)] cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-200"
              >
                Begin Your Exploration
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => {
                  const el = document.getElementById("homepage-luna-spotlight");
                  if (el) {
                    el.scrollIntoView({ behavior: "smooth" });
                  } else {
                    onNavigate("assistant");
                  }
                }}
                className="inline-flex items-center gap-2 px-5 py-3 border border-sky-200/25 bg-white/[0.05] hover:bg-sky-300/15 hover:border-sky-200/45 text-white text-sm font-medium rounded-xl transition-colors cursor-pointer whitespace-nowrap"
              >
                <Mic className="w-4 h-4 text-sky-300" />
                Talk with LUNA
              </button>
            </div>

            {/* Clean Architectural Lunar Briefing (No Heavy Dark Card Clutter) */}
            <div className="pt-5 border-t border-sky-200/15 space-y-2 max-w-lg">
              <div className="flex items-center justify-between gap-4">
                <span className="text-[11px] font-mono-tabular uppercase tracking-wider text-sky-300">
                  Live Briefing · Fact {factIndex + 1} of {HERO_DYNAMIC_FACTS.length}
                </span>
                <button
                  type="button"
                  onClick={cycleFact}
                  className="inline-flex items-center gap-1.5 text-xs text-slate-300 hover:text-sky-200 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  Next Fact
                </button>
              </div>
              <p className="text-sm text-slate-200 leading-relaxed min-h-[2.8rem]">
                {HERO_DYNAMIC_FACTS[factIndex]}
              </p>
            </div>
          </div>

          {/* Right Dominant Interactive 3D Moon Centerpiece (7 cols) */}
          <div className="lg:col-span-7 flex justify-center">
            <Moon3D />
          </div>
        </div>

        {/* Clean Horizon Physical Constants Strip */}
        <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-6 border-t border-sky-200/15 pt-7">
          {LUNAR_METRICS.map((m) => (
            <div key={m.label}>
              <div className="text-xs text-slate-400 tracking-wide">{m.label}</div>
              <div className="mt-1 flex items-baseline">
                <span className="text-2xl sm:text-3xl font-semibold text-white font-mono-tabular">
                  {m.value}
                </span>
                <span className="text-xs uppercase font-mono-tabular text-sky-300/85 ml-1.5">
                  {m.unit}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ====================================================================
          BAND 2: PEARL-MOONLIGHT & ICY-SILVER EPHEMERIS (LIGHT SECTION)
      ==================================================================== */}
      <section className="lunar-daylight border-y border-sky-200/40 py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1.5 max-w-2xl">
              <div className="text-xs font-mono-tabular uppercase tracking-widest text-sky-700 font-semibold">
                Real-Time Celestial Calendar
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 [text-wrap:balance]">
                Track Tonight&apos;s Moon Across Its 29.5-Day Cycle
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 max-w-sm">
              Calculated live for today&apos;s orbital angle and Earth-Moon distance.
            </p>
          </div>

          <LiveLunarEphemerisStrip
            variant="light"
            onOpenPhaseLab={() => onNavigate("discoveries")}
          />
        </div>
      </section>

      {/* ====================================================================
          BAND 3: LUNA AI — CENTRAL INTERACTIVE PLANETARIUM COMPANION (DARK)
      ==================================================================== */}
      <section
        id="homepage-luna-spotlight"
        className="planetarium-night border-b border-sky-200/15 py-16 sm:py-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <div className="text-xs font-mono-tabular uppercase tracking-widest text-cyan-300">
                Personal AI Lunar Guide · Voice &amp; Text
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold lunar-text-gradient [text-wrap:balance]">
                Converse Directly With LUNA
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Ask anything about lunar geology, Apollo missions, eclipses, or future
                habitats. Tap the luminous lunar orb to speak aloud or choose a question
                below.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onNavigate("assistant")}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-sky-300/35 bg-sky-400/15 hover:bg-sky-400/25 text-sky-100 text-sm font-medium transition-colors cursor-pointer whitespace-nowrap self-start md:self-auto"
            >
              <Maximize2 className="w-4 h-4 text-sky-300" />
              Open Full LUNA Studio
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Acoustic Voice Centerpiece */}
            <div className="lg:col-span-5 lunar-panel-elevated rounded-3xl p-6 sm:p-8 flex flex-col items-center justify-between space-y-6">
              <div className="w-full flex items-center justify-between text-xs text-slate-300">
                <span className="font-mono-tabular text-sky-300">
                  Interactive Voice Guide
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={luna.handleToggleMute}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-sky-200/20 bg-slate-950/50 text-slate-200 hover:border-sky-300/45 cursor-pointer"
                  >
                    {luna.isMuted ? (
                      <>
                        <VolumeX className="w-3.5 h-3.5 text-slate-400" />
                        Muted
                      </>
                    ) : (
                      <>
                        <Volume2 className="w-3.5 h-3.5 text-sky-300" />
                        Voice On
                      </>
                    )}
                  </button>
                  {luna.isSpeaking && (
                    <button
                      type="button"
                      onClick={luna.stopSpeech}
                      aria-label="Stop LUNA speaking"
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-rose-400/40 bg-rose-950/40 text-rose-200 hover:bg-rose-900/60 cursor-pointer"
                    >
                      <Square className="w-3 h-3" />
                      Stop
                    </button>
                  )}
                </div>
              </div>

              <LunaOrbStage
                isListening={luna.isListening}
                isLoading={luna.isLoading}
                isSpeaking={luna.isSpeaking}
                isMuted={luna.isMuted}
                onToggleMicrophone={luna.toggleMicrophone}
              />

              <p className="text-xs text-slate-300 text-center max-w-xs leading-relaxed">
                Tap the glowing Moon sphere above to ask by microphone, or type a
                question in the live dialogue deck.
              </p>
            </div>

            {/* Right Interactive Conversation & Quick Prompts */}
            <div className="lg:col-span-7 lunar-panel rounded-3xl p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-4 border-b border-sky-200/10 pb-3">
                  <span className="font-display text-base font-semibold text-white">
                    Live LUNA Briefing
                  </span>
                  {luna.lastLunaMessage && luna.ttsSupported && !luna.isMuted && (
                    <button
                      type="button"
                      onClick={() =>
                        luna.speakText(
                          luna.lastLunaMessage!.text,
                          luna.lastLunaMessage!.id
                        )
                      }
                      className="inline-flex items-center gap-1.5 text-xs text-sky-300 hover:text-sky-200 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      Replay Spoken Answer
                    </button>
                  )}
                </div>

                {latestUserMsg && (
                  <div className="text-xs sm:text-sm text-sky-200/90 font-medium">
                    You asked: &ldquo;{latestUserMsg.text}&rdquo;
                  </div>
                )}

                <div
                  className="rounded-2xl bg-slate-950/65 border border-sky-200/15 p-5 min-h-[120px] flex items-center"
                  aria-live="polite"
                >
                  {luna.isLoading ? (
                    <p className="text-sm sm:text-base text-sky-200">
                      Consulting MoonXplorer planetary archive...
                    </p>
                  ) : (
                    <p className="text-sm sm:text-base text-slate-100 leading-relaxed">
                      {latestReply.text}
                    </p>
                  )}
                </div>

                {(luna.voiceFeedback || luna.errorMsg) && (
                  <div className="text-xs px-1">
                    {luna.voiceFeedback && (
                      <span className="text-amber-300">{luna.voiceFeedback}</span>
                    )}
                    {luna.errorMsg && (
                      <span className="text-rose-300">{luna.errorMsg}</span>
                    )}
                  </div>
                )}

                {/* Starter Question Chips */}
                <div className="space-y-2">
                  <div className="text-[11px] font-mono-tabular uppercase tracking-wider text-slate-400">
                    Try Asking LUNA
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {SUGGESTED_ASSISTANT_QUESTIONS.slice(0, 4).map((q) => (
                      <button
                        key={q}
                        type="button"
                        disabled={luna.isLoading}
                        onClick={() => void luna.sendQuestion(q)}
                        className="px-3 py-1.5 text-xs rounded-lg border border-sky-200/20 bg-white/[0.04] text-slate-200 hover:bg-sky-400/15 hover:border-sky-300/45 hover:text-white transition-colors cursor-pointer disabled:opacity-50"
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Direct Text + Mic Input Bar */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  void luna.sendQuestion(luna.inputValue);
                }}
                className="flex items-center gap-2.5 pt-2 border-t border-sky-200/10"
              >
                <button
                  type="button"
                  onClick={luna.toggleMicrophone}
                  aria-label={
                    luna.isListening ? "Stop microphone" : "Speak question by microphone"
                  }
                  className={`p-3 rounded-xl border transition-colors cursor-pointer shrink-0 min-w-[44px] min-h-[44px] flex items-center justify-center ${
                    luna.isListening
                      ? "bg-rose-600 border-rose-500 text-white"
                      : "border-sky-200/20 bg-slate-950/75 text-sky-200 hover:border-sky-300 hover:bg-sky-400/15"
                  }`}
                >
                  <Mic className="w-4 h-4" />
                </button>
                <input
                  type="text"
                  value={luna.inputValue}
                  onChange={(e) => luna.setInputValue(e.target.value)}
                  placeholder="Type a lunar question for LUNA..."
                  aria-label="Ask LUNA on the homepage"
                  className="flex-1 bg-slate-950/75 border border-sky-200/20 focus:border-sky-300 focus:outline-none rounded-xl px-4 py-3 text-sm text-white placeholder:text-slate-400"
                />
                <button
                  type="submit"
                  disabled={!luna.inputValue.trim() || luna.isLoading}
                  className="inline-flex items-center gap-2 px-5 py-3 bg-sky-300 hover:bg-sky-200 disabled:opacity-45 text-slate-950 font-semibold text-sm rounded-xl transition-colors cursor-pointer shrink-0"
                >
                  <Send className="w-4 h-4" />
                  <span>Ask</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          BAND 4: CURATED EXHIBITIONS SHOWCASE (LIGHT PEARL-LAVENDER MUSEUM)
      ==================================================================== */}
      <section
        id="curated-exhibitions"
        className="lunar-lavender-mist py-16 sm:py-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <div className="text-xs font-mono-tabular uppercase tracking-widest text-indigo-700 font-semibold">
                Curated Museum Wings
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 [text-wrap:balance]">
                Four Journeys Across Space &amp; Time
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Step inside each interactive wing—built with clear visual stories,
                high-resolution lunar photography, and hands-on challenges.
              </p>
            </div>
          </div>

          {/* Exhibit 01: Full-Width Feature Spread — Lunar Timeline */}
          <article className="group museum-plate-light rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-7 relative min-h-[260px] lg:min-h-[360px] overflow-hidden bg-slate-950">
              <ResilientImage
                src={GENERATED_IMAGES.apolloSurface}
                alt="Apollo astronaut exploring the lunar surface beside scientific telemetry instruments"
                fallbackTitle="Lunar Timeline Exhibition"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-6 text-xs font-mono-tabular text-sky-200">
                Wing 01 · 10 Historical &amp; Scientific Milestones
              </div>
            </div>

            <div className="lg:col-span-5 p-7 sm:p-10 flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <div className="text-xs font-mono-tabular uppercase tracking-wider text-sky-700 font-semibold">
                  4.51 Ga · 1959 · 1969 · Artemis
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
                  Lunar Timeline
                </h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Trace the dramatic origin from Theia&apos;s impact through Galileo&apos;s
                  first drawings, Luna 2, Apollo Tranquility Base, polar water ice
                  discovery, and future Artemis landings.
                </p>
              </div>
              <div>
                <button
                  type="button"
                  onClick={() => onNavigate("timeline")}
                  className="inline-flex items-center gap-2 px-5 py-3 bg-slate-900 hover:bg-sky-700 text-white text-sm font-semibold rounded-xl transition-colors cursor-pointer whitespace-nowrap"
                >
                  Journey Through History
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </article>

          {/* Exhibits 02 & 03: Asymmetric 7/5 Large Visual Showcase */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
            {/* Exhibit 02: Lunar Discoveries */}
            <article className="lg:col-span-7 group museum-plate-ice rounded-3xl overflow-hidden flex flex-col">
              <div className="aspect-[16/9] overflow-hidden bg-slate-950 relative">
                <ResilientImage
                  src={GENERATED_IMAGES.lunarRock}
                  alt="Dark vesicular mare basalt paired with pale highland anorthosite"
                  fallbackTitle="Lunar Discoveries & Geology"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-6 text-xs font-mono-tabular text-sky-200">
                  Wing 02 · 8 Science Modules &amp; Orbital Simulator
                </div>
              </div>
              <div className="p-7 sm:p-8 flex-1 flex flex-col justify-between space-y-5">
                <div className="space-y-2.5">
                  <h3 className="font-display text-2xl font-bold text-slate-900">
                    Lunar Discoveries &amp; Orbital Science
                  </h3>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    Investigate lunar craters, ilmenite minerals, moonquakes, polar cold
                    traps, and an interactive Sun-Earth-Moon orbital phase simulator with
                    expandable briefings.
                  </p>
                </div>
                <div>
                  <button
                    type="button"
                    onClick={() => onNavigate("discoveries")}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold rounded-xl transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Explore Discoveries
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </article>

            {/* Exhibit 03: Image Gallery */}
            <article className="lg:col-span-5 group museum-plate-light rounded-3xl overflow-hidden flex flex-col">
              <div className="aspect-[4/3] overflow-hidden bg-slate-950 relative">
                <ResilientImage
                  src={GENERATED_IMAGES.lunarCrater}
                  alt="Oblique orbital photograph of terraced crater walls"
                  fallbackTitle="Digital Lunar Gallery"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-6 text-xs font-mono-tabular text-sky-200">
                  Wing 03 · 10 Curated Plates &amp; Zoom Lightbox
                </div>
              </div>
              <div className="p-7 flex-1 flex flex-col justify-between space-y-5">
                <div className="space-y-2.5">
                  <h3 className="font-display text-2xl font-bold text-slate-900">
                    Lunar Photography Gallery
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Browse orbital crater imagery, Apollo surface photography, moon
                    rock macro specimens, and elevation diagrams inside a zoomable
                    lightbox viewer.
                  </p>
                </div>
                <div>
                  <button
                    type="button"
                    onClick={() => onNavigate("gallery")}
                    className="inline-flex items-center gap-2 px-5 py-2.5 border border-slate-900/15 bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold rounded-xl transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Enter Photo Museum
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </article>
          </div>

          {/* Exhibit 04: Interactive Wide Invite — Quiz & Games */}
          <article className="group museum-plate-light rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-center space-y-5">
              <div className="text-xs font-mono-tabular uppercase tracking-wider text-indigo-700 font-semibold">
                Wing 04 · 3 Quiz Tiers &amp; 3 Interactive Mini-Games
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
                Quiz &amp; Interactive Mission Challenges
              </h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Test yourself across Beginner, Intermediate, and Advanced questions,
                pilot a 5-stage Moon Mission Challenge, play Lunar Memory Match, and
                identify orbital reconnaissance photographs.
              </p>
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => onNavigate("quiz")}
                  className="inline-flex items-center gap-2 px-5 py-3 bg-indigo-700 hover:bg-indigo-800 text-white text-sm font-semibold rounded-xl transition-colors cursor-pointer whitespace-nowrap"
                >
                  Play Quizzes &amp; Games
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 aspect-[16/10] lg:aspect-auto lg:h-full min-h-[260px] bg-slate-950 relative overflow-hidden">
              <GallerySvgPlate plate="luna2-trajectory" />
            </div>
          </article>
        </div>
      </section>

      {/* ====================================================================
          BAND 5: DEEP-SCIENCE OBSERVATORY (DARK PLANETARIUM)
      ==================================================================== */}
      <section className="planetarium-night border-t border-sky-200/15 py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <div className="text-xs font-mono-tabular uppercase tracking-widest text-sky-300">
                For Astronomy Enthusiasts · Deep-Science Lab
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white [text-wrap:balance]">
                Peer Inside the Moon &amp; Test Lunar Physics
              </h2>
              <p className="text-sm sm:text-base text-slate-300">
                Inspect Apollo seismic core layers and watch how 1/6th surface gravity
                transforms weight and jump height in real time.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate("discoveries")}
              className="text-sm text-sky-300 hover:text-sky-200 font-medium inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
            >
              Open Full Discoveries Lab
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <LunarInteriorAndGravityLab variant="dark" />
        </div>
      </section>

      {/* ====================================================================
          BAND 6: EXPLORER PASSPORT & PROGRESS SUMMARY (LIGHT PEARL BAND)
      ==================================================================== */}
      <section className="lunar-daylight border-t border-sky-200/50 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="museum-plate-light rounded-3xl p-7 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-2 max-w-xl">
              <div className="text-xs font-mono-tabular uppercase tracking-widest text-sky-700 font-semibold">
                Personalized Learning &amp; Explorer Badges
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
                Track Your Lunar Mastery
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Follow curated Beginner, Intermediate, or Advanced learning tracks,
                review quiz accuracy, and unlock eight lunar explorer badges.
              </p>
            </div>

            <div className="w-full lg:w-80 space-y-3 shrink-0">
              <div className="flex items-center justify-between text-xs font-mono-tabular text-slate-700">
                <span>Overall Voyage Progress</span>
                <span className="font-bold text-sky-700 text-sm">
                  {overallProgressPercent}%
                </span>
              </div>
              <div className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-sky-500 to-indigo-600 transition-all duration-300"
                  style={{ width: `${overallProgressPercent}%` }}
                />
              </div>
              <button
                type="button"
                onClick={() => onNavigate("progress")}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 bg-slate-900 hover:bg-sky-700 text-white text-sm font-semibold rounded-xl transition-colors cursor-pointer whitespace-nowrap"
              >
                View Learning Dashboard &amp; Badges
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
