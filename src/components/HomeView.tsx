import React, { useEffect, useState } from "react";
import { ArrowRight, RefreshCw } from "lucide-react";
import { GENERATED_IMAGES, HERO_DYNAMIC_FACTS } from "../data/lunarData";
import type { SectionId } from "../types";
import { Moon3D } from "./Moon3D";
import { GallerySvgPlate, ResilientImage } from "./ScientificVisuals";

interface HomeViewProps {
  onNavigate: (section: SectionId) => void;
  overallProgressPercent: number;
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

  return (
    <div className="relative z-10">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 lg:pt-16 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Hero Copy */}
          <div className="lg:col-span-6 space-y-6">
            <div className="text-xs font-mono-tabular tracking-widest uppercase text-sky-400">
              Interactive Lunar Observatory · Digital Museum
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.08] [text-wrap:balance]">
              MOONXPLORER
            </h1>

            <p className="text-xl sm:text-2xl text-slate-200 font-medium [text-wrap:balance]">
              Explore the Moon. Discover the Unknown.
            </p>

            <p className="text-base text-slate-300 leading-relaxed max-w-xl">
              Journey across 4.5 billion years of lunar history—from the cataclysmic
              formation of Earth&apos;s companion to Apollo Tranquility Base, polar water
              ice vaults, and the Artemis return to the South Pole.
            </p>

            {/* Primary & Secondary Actions */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                type="button"
                onClick={() => {
                  const el = document.getElementById("exploration-modules");
                  if (el) {
                    el.scrollIntoView({ behavior: "smooth" });
                  } else {
                    onNavigate("timeline");
                  }
                }}
                className="inline-flex items-center gap-2 px-6 py-3 bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold text-sm rounded-lg transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
              >
                Begin Your Exploration
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate("assistant")}
                className="inline-flex items-center gap-2 px-5 py-3 border border-slate-700 hover:border-slate-500 text-slate-200 hover:text-white text-sm font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                Speak with LUNA AI
              </button>
            </div>

            {/* Dynamic Lunar Fact Box */}
            <div className="border border-slate-800 bg-slate-950/75 backdrop-blur-sm rounded-xl p-4 sm:p-5 max-w-xl">
              <div className="flex items-center justify-between gap-4 mb-2">
                <span className="text-xs font-mono-tabular uppercase tracking-wider text-sky-400">
                  Lunar Briefing · Fact {factIndex + 1} of {HERO_DYNAMIC_FACTS.length}
                </span>
                <button
                  type="button"
                  onClick={cycleFact}
                  className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-sky-300 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  Next Fact
                </button>
              </div>
              <p className="text-sm text-slate-200 leading-relaxed min-h-[3rem]">
                {HERO_DYNAMIC_FACTS[factIndex]}
              </p>
            </div>
          </div>

          {/* Right Interactive 3D Moon */}
          <div className="lg:col-span-6 flex justify-center">
            <Moon3D />
          </div>
        </div>

        {/* Full-width Physical Constants Strip */}
        <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4 border-y border-slate-800/80 py-6">
          {LUNAR_METRICS.map((m) => (
            <div key={m.label} className="px-2">
              <div className="text-xs text-slate-400 tracking-wide">{m.label}</div>
              <div className="mt-1 flex items-baseline">
                <span className="text-2xl sm:text-3xl font-semibold text-white font-mono-tabular">
                  {m.value}
                </span>
                <span className="text-xs uppercase font-mono-tabular text-slate-400 ml-1.5">
                  {m.unit}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Main Exploration Panels */}
      <section
        id="exploration-modules"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pb-20 space-y-10"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white [text-wrap:balance]">
              Explore the Lunar Museum
            </h2>
            <p className="text-sm sm:text-base text-slate-300">
              Navigate four core interactive exhibitions, consult LUNA for real-time
              astrophysics guidance, and track your mastery across personalized learning paths.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate("progress")}
            className="text-sm text-sky-400 hover:text-sky-300 font-medium inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
          >
            Your Explorer Progress: <span className="font-mono-tabular">{overallProgressPercent}%</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* 4 Core Section Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Card 1: Lunar Timeline */}
          <article className="group border border-slate-800/90 bg-[#0b101d]/85 rounded-xl overflow-hidden flex flex-col">
            <div className="aspect-[16/9] overflow-hidden bg-slate-950 relative">
              <ResilientImage
                src={GENERATED_IMAGES.artemisOrbit}
                alt="Spacecraft orbiting above the cratered Moon"
                fallbackTitle="Lunar Mission Chronology"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b101d] via-transparent to-transparent" />
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <div className="text-xs font-mono-tabular text-slate-400">
                  Section 01 · 4.51 Ga to Artemis
                </div>
                <h3 className="font-display text-xl font-semibold text-white">
                  Lunar Timeline
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Trace the Moon&apos;s evolution chronologically—from the giant Theia
                  impact and Luna 2 to Apollo 11, water ice discoveries, and modern South
                  Pole exploration.
                </p>
              </div>
              <div>
                <button
                  type="button"
                  onClick={() => onNavigate("timeline")}
                  className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg border border-slate-700 text-slate-100 hover:bg-slate-800 hover:border-slate-600 transition-colors cursor-pointer whitespace-nowrap"
                >
                  Open Timeline
                  <ArrowRight className="w-4 h-4 text-sky-400" />
                </button>
              </div>
            </div>
          </article>

          {/* Card 2: Lunar Discoveries */}
          <article className="group border border-slate-800/90 bg-[#0b101d]/85 rounded-xl overflow-hidden flex flex-col">
            <div className="aspect-[16/9] overflow-hidden bg-slate-950 relative">
              <ResilientImage
                src={GENERATED_IMAGES.lunarRock}
                alt="Lunar vesicular basalt and highland anorthosite rock sample"
                fallbackTitle="Lunar Science & Geology"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b101d] via-transparent to-transparent" />
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <div className="text-xs font-mono-tabular text-slate-400">
                  Section 02 · 8 Science Modules & Phase Lab
                </div>
                <h3 className="font-display text-xl font-semibold text-white">
                  Lunar Discoveries
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Explore geology, craters, minerals, one-sixth gravity, polar water ice,
                  and interactive phase geometry with expandable briefings and random facts.
                </p>
              </div>
              <div>
                <button
                  type="button"
                  onClick={() => onNavigate("discoveries")}
                  className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg border border-slate-700 text-slate-100 hover:bg-slate-800 hover:border-slate-600 transition-colors cursor-pointer whitespace-nowrap"
                >
                  Explore Discoveries
                  <ArrowRight className="w-4 h-4 text-sky-400" />
                </button>
              </div>
            </div>
          </article>

          {/* Card 3: Image Gallery */}
          <article className="group border border-slate-800/90 bg-[#0b101d]/85 rounded-xl overflow-hidden flex flex-col">
            <div className="aspect-[16/9] overflow-hidden bg-slate-950 relative">
              <ResilientImage
                src={GENERATED_IMAGES.lunarCrater}
                alt="Oblique orbital photograph of a lunar impact crater"
                fallbackTitle="Digital Lunar Gallery"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b101d] via-transparent to-transparent" />
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <div className="text-xs font-mono-tabular text-slate-400">
                  Section 03 · 5 Curated Categories
                </div>
                <h3 className="font-display text-xl font-semibold text-white">
                  Lunar Gallery
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Inspect high-resolution lunar landscapes, rock specimens, astronaut
                  surface archives, and scientific plates inside an interactive lightbox museum.
                </p>
              </div>
              <div>
                <button
                  type="button"
                  onClick={() => onNavigate("gallery")}
                  className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg border border-slate-700 text-slate-100 hover:bg-slate-800 hover:border-slate-600 transition-colors cursor-pointer whitespace-nowrap"
                >
                  Enter Gallery
                  <ArrowRight className="w-4 h-4 text-sky-400" />
                </button>
              </div>
            </div>
          </article>

          {/* Card 4: Quiz & Games */}
          <article className="group border border-slate-800/90 bg-[#0b101d]/85 rounded-xl overflow-hidden flex flex-col">
            <div className="aspect-[16/9] overflow-hidden bg-slate-950 relative">
              <GallerySvgPlate plate="luna2-trajectory" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b101d] via-transparent to-transparent pointer-events-none" />
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <div className="text-xs font-mono-tabular text-slate-400">
                  Section 04 · 3 Difficulty Tiers & 3 Mini-Games
                </div>
                <h3 className="font-display text-xl font-semibold text-white">
                  Quiz &amp; Interactive Games
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Test your knowledge across Beginner, Intermediate, and Advanced quizzes,
                  command a simulated Moon landing, and match lunar features.
                </p>
              </div>
              <div>
                <button
                  type="button"
                  onClick={() => onNavigate("quiz")}
                  className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg border border-slate-700 text-slate-100 hover:bg-slate-800 hover:border-slate-600 transition-colors cursor-pointer whitespace-nowrap"
                >
                  Start Quiz &amp; Games
                  <ArrowRight className="w-4 h-4 text-sky-400" />
                </button>
              </div>
            </div>
          </article>
        </div>

        {/* Highlight Banner for LUNA Assistant + Learning Dashboard */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 border border-slate-800 bg-[#0b101d]/90 rounded-xl p-6 sm:p-8 flex flex-col justify-between space-y-5">
            <div className="space-y-2">
              <div className="text-xs font-mono-tabular text-sky-400 uppercase tracking-wider">
                AI Voice &amp; Text Guide
              </div>
              <h3 className="font-display text-2xl font-bold text-white">
                LUNA — Your Lunar Exploration Assistant
              </h3>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Ask questions naturally using your microphone or keyboard. LUNA responds
                with synchronized spoken audio and clear scientific explanations covering
                lunar geology, craters, water ice, and spaceflight history.
              </p>
            </div>
            <div>
              <button
                type="button"
                onClick={() => onNavigate("assistant")}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold text-sm rounded-lg transition-colors cursor-pointer whitespace-nowrap"
              >
                Launch LUNA Assistant
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 border border-slate-800 bg-[#0b101d]/90 rounded-xl p-6 sm:p-8 flex flex-col justify-between space-y-5">
            <div className="space-y-2">
              <div className="text-xs font-mono-tabular text-slate-400 uppercase tracking-wider">
                Personalized Learning
              </div>
              <h3 className="font-display text-xl font-bold text-white">
                Progress &amp; Achievements
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Follow curated Beginner, Intermediate, or Advanced learning tracks, review
                quiz accuracy, and unlock eight lunar explorer badges.
              </p>
            </div>
            <div className="space-y-3">
              <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                <div
                  className="h-full bg-sky-400 transition-all duration-300"
                  style={{ width: `${overallProgressPercent}%` }}
                />
              </div>
              <div className="flex items-center justify-between text-xs font-mono-tabular text-slate-400">
                <span>Completion</span>
                <span className="text-slate-200">{overallProgressPercent}%</span>
              </div>
              <button
                type="button"
                onClick={() => onNavigate("progress")}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg border border-slate-700 text-slate-100 hover:bg-slate-800 transition-colors cursor-pointer whitespace-nowrap"
              >
                View Learning Dashboard
                <ArrowRight className="w-4 h-4 text-sky-400" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
