import React, { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { GALLERY_ITEMS } from "../data/lunarData";
import type { GalleryItem } from "../types";
import { GallerySvgPlate, ResilientImage } from "./ScientificVisuals";

const GALLERY_CATEGORIES: Array<"All" | GalleryItem["category"]> = [
  "All",
  "Lunar Landscapes",
  "Lunar Materials",
  "Space Missions",
  "Astronaut Exploration",
  "Moon from Space",
];

export const GalleryView: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | GalleryItem["category"]
  >("All");
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const filteredItems =
    selectedCategory === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  const currentIdx = lightboxItem
    ? filteredItems.findIndex((i) => i.id === lightboxItem.id)
    : -1;

  useEffect(() => {
    if (!lightboxItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxItem(null);
      } else if (e.key === "ArrowRight" && currentIdx >= 0) {
        const next = filteredItems[(currentIdx + 1) % filteredItems.length];
        setLightboxItem(next);
      } else if (e.key === "ArrowLeft" && currentIdx >= 0) {
        const prev =
          filteredItems[
            (currentIdx - 1 + filteredItems.length) % filteredItems.length
          ];
        setLightboxItem(prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxItem, currentIdx, filteredItems]);

  return (
    <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pb-24">
      <div className="space-y-3 mb-8 max-w-3xl">
        <div className="text-xs font-mono-tabular uppercase tracking-widest text-sky-400">
          Section 03 · Digital Space Museum
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-white [text-wrap:balance]">
          Lunar Gallery: Explore Through Images
        </h1>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
          Inspect orbital crater photography, mineral specimens, astronaut surface
          archives, and cartographic plates. Click any exhibit to open full-resolution
          lightbox inspection.
        </p>
      </div>

      {/* Category Filter Buttons */}
      <div
        role="tablist"
        aria-label="Filter gallery by category"
        className="flex flex-wrap gap-2 mb-8 pb-4 border-b border-slate-800/80"
      >
        {GALLERY_CATEGORIES.map((cat) => {
          const active = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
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

      {/* Museum Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map((item) => (
          <article
            key={item.id}
            className="group border border-slate-800/90 bg-[#0b101d]/90 rounded-xl overflow-hidden flex flex-col"
          >
            <button
              type="button"
              onClick={() => setLightboxItem(item)}
              className="relative aspect-[4/3] w-full overflow-hidden bg-slate-950 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              aria-label={`Inspect ${item.title} in lightbox`}
            >
              {item.image ? (
                <ResilientImage
                  src={item.image}
                  alt={item.title}
                  fallbackTitle={item.title}
                  fallbackSubtitle={item.agencyCredit}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                />
              ) : item.svgPlate ? (
                <GallerySvgPlate plate={item.svgPlate} />
              ) : null}

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />
              <div className="absolute top-3 right-3 p-2 rounded-lg bg-slate-950/75 border border-slate-700/60 text-slate-200 opacity-0 group-hover:opacity-100 transition-opacity">
                <Maximize2 className="w-4 h-4" />
              </div>
              <div className="absolute bottom-3 left-4 right-4">
                <div className="text-xs font-mono-tabular text-sky-300">
                  {item.category} · {item.year}
                </div>
              </div>
            </button>

            <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
              <div className="space-y-1.5">
                <h2 className="font-display text-lg font-semibold text-white leading-snug">
                  {item.title}
                </h2>
                <p className="text-sm text-slate-300 leading-relaxed line-clamp-3">
                  {item.description}
                </p>
              </div>
              <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between gap-3 text-xs text-slate-400">
                <span className="truncate">{item.agencyCredit}</span>
                <button
                  type="button"
                  onClick={() => setLightboxItem(item)}
                  className="text-sky-400 hover:text-sky-300 font-medium whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Inspect
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="relative w-full max-w-5xl bg-[#090e1a] border border-slate-800 rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Image / Plate Stage */}
            <div className="lg:col-span-7 bg-black flex items-center justify-center min-h-[260px] max-h-[55vh] lg:max-h-[85vh] relative">
              {lightboxItem.image ? (
                <ResilientImage
                  src={lightboxItem.image}
                  alt={lightboxItem.title}
                  fallbackTitle={lightboxItem.title}
                  className="w-full h-full object-contain"
                />
              ) : lightboxItem.svgPlate ? (
                <div className="w-full h-full p-4 flex items-center justify-center">
                  <GallerySvgPlate plate={lightboxItem.svgPlate} />
                </div>
              ) : null}

              {filteredItems.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous exhibit"
                    onClick={() => {
                      const prev =
                        filteredItems[
                          (currentIdx - 1 + filteredItems.length) %
                            filteredItems.length
                        ];
                      setLightboxItem(prev);
                    }}
                    className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-lg bg-slate-950/80 border border-slate-700 text-white hover:bg-slate-800 cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next exhibit"
                    onClick={() => {
                      const next =
                        filteredItems[(currentIdx + 1) % filteredItems.length];
                      setLightboxItem(next);
                    }}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-lg bg-slate-950/80 border border-slate-700 text-white hover:bg-slate-800 cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            {/* Curatorial Details */}
            <div className="lg:col-span-5 p-6 overflow-y-auto flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="text-xs font-mono-tabular text-sky-400">
                    {lightboxItem.category} · {lightboxItem.year}
                  </div>
                  <button
                    type="button"
                    onClick={() => setLightboxItem(null)}
                    aria-label="Close lightbox"
                    className="p-2 rounded-lg border border-slate-800 text-slate-300 hover:text-white hover:bg-slate-800 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <h2 className="font-display text-2xl font-bold text-white leading-snug">
                  {lightboxItem.title}
                </h2>

                <p className="text-sm text-slate-200 leading-relaxed">
                  {lightboxItem.description}
                </p>

                <div className="pt-3 border-t border-slate-800 space-y-2">
                  <div className="text-xs font-medium uppercase tracking-wider text-slate-400">
                    Scientific Notes
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {lightboxItem.scientificNotes}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800 space-y-1.5 text-xs text-slate-400 font-mono-tabular">
                <div>Instrument: {lightboxItem.resolutionOrInstrument}</div>
                <div>Credit: {lightboxItem.agencyCredit}</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
