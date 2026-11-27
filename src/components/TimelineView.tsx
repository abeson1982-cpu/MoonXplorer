import React, { useState } from "react";
import { motion } from "motion/react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { TIMELINE_EVENTS } from "../data/lunarData";
import type { TimelineEvent } from "../types";
import { ResilientImage, TimelineSvgVisual } from "./ScientificVisuals";

interface TimelineViewProps {
  exploredIds: string[];
  onExploreEvent: (eventId: string) => void;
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

  return (
    <section className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pb-24">
      <div className="space-y-3 mb-8 max-w-3xl">
        <div className="text-xs font-mono-tabular uppercase tracking-widest text-sky-400">
          Section 01 · Chronological Archive
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-white [text-wrap:balance]">
          Lunar Timeline: History of the Moon
        </h1>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
          From the violent birth of the Moon 4.51 billion years ago to human footprints,
          water ice confirmation, and the Artemis era. Select any milestone to inspect
          full mission specifications and scientific notes.
        </p>
      </div>

      {/* Era Filter Controls */}
      <div
        role="tablist"
        aria-label="Filter timeline by era"
        className="flex flex-wrap items-center gap-2 mb-10 pb-4 border-b border-slate-800/80"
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
              className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                active
                  ? "bg-sky-500 text-slate-950"
                  : "bg-slate-900/80 text-slate-300 border border-slate-800 hover:border-slate-700 hover:text-white"
              }`}
            >
              {era}
            </button>
          );
        })}
        <span className="ml-auto text-xs font-mono-tabular text-slate-400">
          Inspected: {exploredIds.length} / {TIMELINE_EVENTS.length}
        </span>
      </div>

      {/* Chronological Timeline Spine */}
      <div className="relative pl-6 sm:pl-10 space-y-6 before:content-[''] before:absolute before:left-2 sm:before:left-4 before:top-2 before:bottom-2 before:w-px before:bg-slate-800">
        {filteredEvents.map((ev, index) => {
          const isExpanded = expandedId === ev.id;
          const isExplored = exploredIds.includes(ev.id);

          return (
            <motion.article
              key={ev.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.3, delay: Math.min(index * 0.04, 0.2) }}
              className="relative border border-slate-800/90 bg-[#0b101d]/90 rounded-xl overflow-hidden"
            >
              {/* Timeline Node Marker */}
              <span
                aria-hidden="true"
                className={`absolute -left-[1.32rem] sm:-left-[1.82rem] top-7 w-3 h-3 rounded-full border-2 ${
                  isExpanded
                    ? "bg-sky-400 border-sky-200"
                    : isExplored
                      ? "bg-slate-300 border-slate-600"
                      : "bg-[#06080f] border-slate-600"
                }`}
              />

              {/* Event Summary Header (Clickable) */}
              <button
                type="button"
                onClick={() => handleToggleEvent(ev.id)}
                aria-expanded={isExpanded}
                className="w-full text-left p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-900/40 transition-colors cursor-pointer"
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono-tabular text-slate-400">
                    <span className="text-sky-400 font-medium">{ev.dateLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{ev.era}</span>
                    {isExplored && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-slate-300">Explored</span>
                      </>
                    )}
                  </div>
                  <h2 className="font-display text-lg sm:text-xl font-semibold text-white">
                    {ev.title}
                  </h2>
                  <p className="text-sm text-slate-300 leading-relaxed max-w-3xl">
                    {ev.summary}
                  </p>
                </div>

                <div className="flex items-center gap-2 text-xs font-medium text-sky-400 shrink-0 whitespace-nowrap">
                  <span>{isExpanded ? "Hide Details" : "Inspect Event"}</span>
                  {isExpanded ? (
                    <ChevronUp className="w-4 h-4" />
                  ) : (
                    <ChevronDown className="w-4 h-4" />
                  )}
                </div>
              </button>

              {/* Expanded Details Drawer */}
              {isExpanded && (
                <div className="border-t border-slate-800/80 p-5 sm:p-6 bg-slate-950/60 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  <div className="lg:col-span-5 rounded-lg overflow-hidden border border-slate-800 bg-[#070a12] aspect-[16/10]">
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

                  <div className="lg:col-span-7 space-y-4">
                    <div>
                      <div className="text-xs font-mono-tabular text-slate-400 mb-1">
                        {ev.subtitle}
                      </div>
                      <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                        {ev.details}
                      </p>
                    </div>

                    {/* Mission Specs Grid */}
                    <div className="grid grid-cols-3 gap-3 py-3 border-y border-slate-800/80">
                      {ev.missionSpecs.map((spec) => (
                        <div key={spec.label}>
                          <div className="text-xs text-slate-400">{spec.label}</div>
                          <div className="text-sm font-semibold text-white font-mono-tabular mt-0.5">
                            {spec.value}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Key Scientific Facts */}
                    <div className="space-y-1.5">
                      <div className="text-xs font-medium text-slate-400 uppercase tracking-wider">
                        Key Scientific Notes
                      </div>
                      <ul className="space-y-1.5 text-sm text-slate-300">
                        {ev.keyFacts.map((fact) => (
                          <li key={fact} className="flex items-start gap-2">
                            <span className="text-sky-400 mt-1" aria-hidden="true">
                              •
                            </span>
                            <span>{fact}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {ev.imageCredit && (
                      <div className="text-xs text-slate-500">
                        Visual Source: {ev.imageCredit}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </motion.article>
          );
        })}
      </div>
    </section>
  );
};
