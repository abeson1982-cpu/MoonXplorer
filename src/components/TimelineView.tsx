import React, { useState } from "react";
import { motion } from "motion/react";
import { ArrowRight, ChevronDown, ChevronUp } from "lucide-react";
import { TIMELINE_EVENTS } from "../data/lunarData";
import type { SectionId, TimelineEvent } from "../types";
import { ResilientImage, TimelineSvgVisual } from "./ScientificVisuals";

interface TimelineViewProps {
  exploredIds: string[];
  onExploreEvent: (eventId: string) => void;
  onNavigate?: (section: SectionId) => void;
}

const ERAS: Array<"All" | TimelineEvent["era"]> = [
  "All",
  "Origin",
  "Robotic Dawn",
  "Apollo Era",
  "Modern Discovery",
  "Artemis Future",
];

export const TimelineView: React.FC<TimelineViewProps> = ({
  exploredIds,
  onExploreEvent,
  onNavigate,
}) => {
  const [selectedEra, setSelectedEra] = useState<"All" | TimelineEvent["era"]>("All");
  const [expandedId, setExpandedId] = useState<string>(TIMELINE_EVENTS[0].id);

  const filteredEvents =
    selectedEra === "All"
      ? TIMELINE_EVENTS
      : TIMELINE_EVENTS.filter((e) => e.era === selectedEra);

  const handleToggleEvent = (id: string) => {
    const next = expandedId === id ? "" : id;
    setExpandedId(next);
    if (next) {
      onExploreEvent(id);
    }
  };

  const jumpToMilestone = (id: string) => {
    setSelectedEra("All");
    setExpandedId(id);
    onExploreEvent(id);
    setTimeout(() => {
      document.getElementById(`milestone-${id}`)?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }, 60);
  };

  return (
    <div className="relative z-10">
      {/* Dark Celestial Masthead + Epoch Jump Rail */}
      <section className="planetarium-night border-b border-sky-200/15 py-12 sm:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-3 max-w-3xl">
              <div className="text-xs font-mono-tabular uppercase tracking-widest text-sky-300">
                Wing 01 · Chronological Archive
              </div>
              <h1 className="font-display text-3xl sm:text-5xl font-bold lunar-text-gradient [text-wrap:balance]">
                Lunar Timeline: History of the Moon
              </h1>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                From the Moon&apos;s fiery birth 4.51 billion years ago to human
                footprints at Tranquility Base, polar water ice confirmation, and the
                Artemis era.
              </p>
            </div>
            <div className="text-xs font-mono-tabular text-sky-200 shrink-0">
              Milestones Inspected: {exploredIds.length} / {TIMELINE_EVENTS.length}
            </div>
          </div>

          {/* Horizontal Epoch Jump Rail */}
          <div className="lunar-panel-elevated rounded-2xl p-4 sm:p-5">
            <div className="text-[11px] font-mono-tabular uppercase tracking-wider text-sky-300 mb-3">
              Chronological Epoch Jump Rail
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
              {[
                { id: "theia-impact", label: "4.51 Ga", sub: "Theia Impact" },
                { id: "galileo-1609", label: "1609", sub: "Galileo Optics" },
                { id: "luna-2-1959", label: "1959", sub: "Luna 2 Contact" },
                { id: "apollo-11-1969", label: "1969", sub: "Apollo 11" },
                { id: "artemis-future", label: "2022+", sub: "Artemis Return" },
              ].map((item) => {
                const active = expandedId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => jumpToMilestone(item.id)}
                    className={`text-left px-3.5 py-2.5 rounded-xl border transition-colors cursor-pointer ${
                      active
                        ? "border-sky-300 bg-sky-300 text-slate-950"
                        : "border-sky-200/15 bg-white/[0.04] text-slate-200 hover:border-sky-300/45 hover:text-white"
                    }`}
                  >
                    <div
                      className={`text-xs font-mono-tabular ${
                        active ? "text-slate-900 font-bold" : "text-sky-300"
                      }`}
                    >
                      {item.label}
                    </div>
                    <div className="text-xs font-semibold truncate">{item.sub}</div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Light Pearl-Moonlight Editorial Chronology Stage */}
      <section className="lunar-daylight py-12 sm:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Era Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter timeline by era"
            className="flex flex-wrap items-center gap-2 mb-10 pb-5 border-b border-slate-300/70"
          >
            {ERAS.map((era) => {
              const active = selectedEra === era;
              return (
                <button
                  key={era}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedEra(era)}
                  className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-xl transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? "bg-slate-900 text-white font-semibold shadow-sm"
                      : "bg-white/80 text-slate-700 border border-slate-300/80 hover:border-sky-600 hover:text-slate-950"
                  }`}
                >
                  {era}
                </button>
              );
            })}
          </div>

          {/* Chronological Timeline Spine */}
          <div className="relative pl-6 sm:pl-10 space-y-6 before:content-[''] before:absolute before:left-2 sm:before:left-4 before:top-2 before:bottom-2 before:w-0.5 before:bg-gradient-to-b before:from-sky-500 before:via-indigo-400 before:to-slate-300">
            {filteredEvents.map((ev, index) => {
              const isExpanded = expandedId === ev.id;
              const isExplored = exploredIds.includes(ev.id);
              const nextEvent =
                index + 1 < filteredEvents.length ? filteredEvents[index + 1] : null;

              return (
                <motion.article
                  id={`milestone-${ev.id}`}
                  key={ev.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.3, delay: Math.min(index * 0.04, 0.2) }}
                  className={`relative rounded-3xl overflow-hidden transition-all ${
                    isExpanded ? "museum-plate-ice" : "museum-plate-light"
                  }`}
                >
                  {/* Timeline Spine Node Marker */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[1.38rem] sm:-left-[1.88rem] top-8 w-3.5 h-3.5 rounded-full border-2 transition-colors ${
                      isExpanded
                        ? "bg-sky-500 border-white shadow-[0_0_12px_rgba(14,165,233,0.6)]"
                        : isExplored
                          ? "bg-indigo-600 border-white"
                          : "bg-white border-slate-400"
                    }`}
                  />

                  {/* Event Summary Header */}
                  <button
                    type="button"
                    onClick={() => handleToggleEvent(ev.id)}
                    aria-expanded={isExpanded}
                    className="w-full text-left p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-sky-500/[0.04] transition-colors cursor-pointer"
                  >
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2 text-xs font-mono-tabular text-slate-500">
                        <span className="text-sky-700 font-semibold">
                          {ev.dateLabel}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{ev.era}</span>
                        {isExplored && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-indigo-700 font-medium">
                              Explored
                            </span>
                          </>
                        )}
                      </div>
                      <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
                        {ev.title}
                      </h2>
                      <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-3xl">
                        {ev.summary}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-sky-700 shrink-0 whitespace-nowrap">
                      <span>{isExpanded ? "Collapse" : "Inspect Event"}</span>
                      {isExpanded ? (
                        <ChevronUp className="w-4 h-4" />
                      ) : (
                        <ChevronDown className="w-4 h-4" />
                      )}
                    </div>
                  </button>

                  {/* Expanded Curatorial Spread Drawer */}
                  {isExpanded && (
                    <div className="border-t border-slate-200/80 p-6 sm:p-8 bg-white/75 grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
                      <div className="lg:col-span-6 rounded-2xl overflow-hidden border border-slate-200 bg-slate-950 aspect-[16/10] shadow-md">
                        {ev.image ? (
                          <ResilientImage
                            src={ev.image}
                            alt={ev.imageAlt || ev.title}
                            fallbackTitle={ev.title}
                            fallbackSubtitle={ev.dateLabel}
                          />
                        ) : ev.svgVisual ? (
                          <TimelineSvgVisual kind={ev.svgVisual} />
                        ) : null}
                      </div>

                      <div className="lg:col-span-6 space-y-5">
                        <div>
                          <div className="text-xs font-mono-tabular uppercase tracking-wider text-indigo-700 font-semibold mb-1.5">
                            {ev.subtitle}
                          </div>
                          <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                            {ev.details}
                          </p>
                        </div>

                        {/* Tabular Mission Specs Grid */}
                        <div className="grid grid-cols-3 gap-4 py-3.5 border-y border-slate-200">
                          {ev.missionSpecs.map((spec) => (
                            <div key={spec.label}>
                              <div className="text-xs text-slate-500">{spec.label}</div>
                              <div className="text-sm sm:text-base font-bold text-slate-900 font-mono-tabular mt-0.5">
                                {spec.value}
                              </div>
                            </div>
                          ))}
                        </div>

                        {/* Key Scientific Notes */}
                        <div className="space-y-2">
                          <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                            Key Scientific Notes
                          </div>
                          <ul className="space-y-1.5 text-sm text-slate-700">
                            {ev.keyFacts.map((fact) => (
                              <li key={fact} className="flex items-start gap-2">
                                <span className="text-sky-600 mt-1" aria-hidden="true">
                                  •
                                </span>
                                <span>{fact}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                          {ev.imageCredit ? (
                            <div className="text-xs text-slate-500">
                              Source: {ev.imageCredit}
                            </div>
                          ) : (
                            <span />
                          )}

                          {nextEvent && (
                            <button
                              type="button"
                              onClick={() => jumpToMilestone(nextEvent.id)}
                              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-sky-700 hover:text-sky-900 cursor-pointer"
                            >
                              Next: {nextEvent.title}
                              <ArrowRight className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </motion.article>
              );
            })}
          </div>

          {/* Continue Voyage CTA */}
          {onNavigate && (
            <div className="mt-14 pt-8 border-t border-slate-300/70 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="text-sm sm:text-base text-slate-700">
                Ready to dive deeper into lunar geology, water ice, and orbital phases?
              </div>
              <button
                type="button"
                onClick={() => onNavigate("discoveries")}
                className="inline-flex items-center gap-2 px-6 py-3 bg-slate-900 hover:bg-sky-700 text-white font-semibold text-sm rounded-xl transition-colors cursor-pointer self-start sm:self-auto whitespace-nowrap"
              >
                Continue to Lunar Discoveries
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
