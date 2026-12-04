import React, { useEffect, useState } from "react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { GALLERY_ITEMS } from "../data/lunarData";
import type { GalleryItem, SectionId } from "../types";
import { GallerySvgPlate, ResilientImage } from "./ScientificVisuals";

const GALLERY_CATEGORIES: Array<"All" | GalleryItem["category"]> = [
  "All",
  "Lunar Landscapes",
  "Lunar Materials",
  "Space Missions",
  "Astronaut Exploration",
  "Moon from Space",
];

interface GalleryViewProps {
  onNavigate?: (section: SectionId) => void;
}

export const GalleryView: React.FC<GalleryViewProps> = ({ onNavigate }) => {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | GalleryItem["category"]
  >("All");
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);
  const [zoomed, setZoomed] = useState(false);

  const filteredItems =
    selectedCategory === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  const currentIdx = lightboxItem
    ? filteredItems.findIndex((i) => i.id === lightboxItem.id)
    : -1;

  const openLightbox = (item: GalleryItem) => {
    setZoomed(false);
    setLightboxItem(item);
  };

  useEffect(() => {
    if (!lightboxItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxItem(null);
      } else if (e.key === "ArrowRight" && currentIdx >= 0) {
        setZoomed(false);
        const next = filteredItems[(currentIdx + 1) % filteredItems.length];
        setLightboxItem(next);
      } else if (e.key === "ArrowLeft" && currentIdx >= 0) {
        setZoomed(false);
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

  const leadItem = selectedCategory === "All" ? filteredItems[0] : null;
  const gridItems = leadItem ? filteredItems.slice(1) : filteredItems;

  return (
    <div className="relative z-10">
      {/* Dark Celestial Exhibition Masthead */}
      <section className="planetarium-night border-b border-sky-200/15 py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="space-y-3 max-w-3xl">
            <div className="text-xs font-mono-tabular uppercase tracking-widest text-sky-300">
              Wing 03 · Digital Lunar Photography Museum
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-bold lunar-text-gradient [text-wrap:balance]">
              Lunar Gallery: Explore Through Images
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Inspect orbital crater photography, Apollo mineral specimens, astronaut
              surface archives, and scientific plates. Click any artwork to open the
              zoomable darkroom lightbox.
            </p>
          </div>
        </div>
      </section>

      {/* Light Pearl-White Gallery Walls (Photography Pops Against Bright Gallery Surfaces) */}
      <section className="lunar-daylight py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Filter Buttons */}
          <div
            role="tablist"
            aria-label="Filter gallery by category"
            className="flex flex-wrap gap-2 mb-10 pb-5 border-b border-slate-300/70"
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
                  className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-xl transition-colors cursor-pointer whitespace-nowrap ${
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

          {/* Featured Lead Exhibit */}
          {leadItem && (
            <article className="group museum-plate-ice rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 mb-10">
              <button
                type="button"
                onClick={() => openLightbox(leadItem)}
                className="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto lg:min-h-[380px] w-full overflow-hidden bg-slate-950 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
                aria-label={`Inspect featured exhibit: ${leadItem.title}`}
              >
                {leadItem.image && (
                  <ResilientImage
                    src={leadItem.image}
                    alt={leadItem.title}
                    fallbackTitle={leadItem.title}
                    fallbackSubtitle={leadItem.agencyCredit}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute top-4 right-4 p-2.5 rounded-xl bg-slate-950/80 border border-sky-200/25 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-4 h-4" />
                </div>
              </button>

              <div className="lg:col-span-5 p-7 sm:p-10 flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <div className="text-xs font-mono-tabular text-sky-700 font-semibold">
                    Featured Plate 01 · {leadItem.category} · {leadItem.year}
                  </div>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 leading-snug">
                    {leadItem.title}
                  </h2>
                  <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                    {leadItem.description}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pt-3 border-t border-slate-200">
                    {leadItem.scientificNotes}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-4 pt-2">
                  <span className="text-xs text-slate-500 font-mono-tabular truncate">
                    {leadItem.agencyCredit}
                  </span>
                  <button
                    type="button"
                    onClick={() => openLightbox(leadItem)}
                    className="px-5 py-2.5 bg-slate-900 hover:bg-sky-700 text-white font-semibold text-xs sm:text-sm rounded-xl transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Inspect Plate
                  </button>
                </div>
              </div>
            </article>
          )}

          {/* Museum Plates Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {gridItems.map((item) => {
              const plateNumber =
                GALLERY_ITEMS.findIndex((g) => g.id === item.id) + 1;
              const plateLabel = String(plateNumber).padStart(2, "0");

              return (
                <article
                  key={item.id}
                  className="group museum-plate-light rounded-3xl overflow-hidden flex flex-col transition-transform duration-300 hover:-translate-y-1"
                >
                  <button
                    type="button"
                    onClick={() => openLightbox(item)}
                    className="relative aspect-[4/3] w-full overflow-hidden bg-slate-950 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
                    aria-label={`Inspect ${item.title} in lightbox`}
                  >
                    {item.image ? (
                      <ResilientImage
                        src={item.image}
                        alt={item.title}
                        fallbackTitle={item.title}
                        fallbackSubtitle={item.agencyCredit}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                    ) : item.svgPlate ? (
                      <GallerySvgPlate plate={item.svgPlate} />
                    ) : null}

                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />
                    <div className="absolute top-3 right-3 p-2 rounded-xl bg-slate-950/75 border border-sky-200/20 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                      <Maximize2 className="w-4 h-4" />
                    </div>
                    <div className="absolute bottom-3 left-4 right-4">
                      <div className="text-xs font-mono-tabular text-sky-200">
                        Plate {plateLabel} · {item.category} · {item.year}
                      </div>
                    </div>
                  </button>

                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-1.5">
                      <h2 className="font-display text-lg font-bold text-slate-900 leading-snug">
                        {item.title}
                      </h2>
                      <p className="text-sm text-slate-600 leading-relaxed line-clamp-3">
                        {item.description}
                      </p>
                    </div>
                    <div className="pt-3 border-t border-slate-200 flex items-center justify-between gap-3 text-xs text-slate-500">
                      <span className="truncate">{item.agencyCredit}</span>
                      <button
                        type="button"
                        onClick={() => openLightbox(item)}
                        className="text-sky-700 hover:text-sky-900 font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Inspect
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Continue Voyage CTA */}
          {onNavigate && (
            <div className="mt-14 pt-8 border-t border-slate-300/70 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="text-sm sm:text-base text-slate-700">
                Put your lunar observation skills to the test in quizzes and interactive
                games.
              </div>
              <button
                type="button"
                onClick={() => onNavigate("quiz")}
                className="inline-flex items-center gap-2 px-6 py-3 bg-slate-900 hover:bg-sky-700 text-white font-semibold text-sm rounded-xl transition-colors cursor-pointer self-start sm:self-auto whitespace-nowrap"
              >
                Proceed to Quiz &amp; Games
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Darkroom Lightbox Modal */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          className="fixed inset-0 z-50 bg-[#02050d]/92 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="relative w-full max-w-5xl lunar-panel-elevated rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="lg:col-span-7 bg-[#030610] flex items-center justify-center min-h-[260px] max-h-[55vh] lg:max-h-[85vh] relative overflow-hidden">
              {lightboxItem.image ? (
                <div
                  className={`w-full h-full flex items-center justify-center transition-transform duration-300 ${
                    zoomed ? "scale-150 cursor-zoom-out" : "scale-100 cursor-zoom-in"
                  }`}
                  onClick={() => setZoomed((z) => !z)}
                >
                  <ResilientImage
                    src={lightboxItem.image}
                    alt={lightboxItem.title}
                    fallbackTitle={lightboxItem.title}
                    className="w-full h-full object-contain"
                  />
                </div>
              ) : lightboxItem.svgPlate ? (
                <div className="w-full h-full p-4 flex items-center justify-center">
                  <GallerySvgPlate plate={lightboxItem.svgPlate} />
                </div>
              ) : null}

              {lightboxItem.image && (
                <button
                  type="button"
                  onClick={() => setZoomed((z) => !z)}
                  aria-label={zoomed ? "Zoom out" : "Zoom in"}
                  className="absolute bottom-3 right-3 p-2.5 rounded-xl bg-slate-950/85 border border-sky-200/20 text-slate-200 hover:text-white cursor-pointer"
                >
                  {zoomed ? (
                    <ZoomOut className="w-4 h-4" />
                  ) : (
                    <ZoomIn className="w-4 h-4" />
                  )}
                </button>
              )}

              {filteredItems.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous exhibit"
                    onClick={() => {
                      setZoomed(false);
                      const prev =
                        filteredItems[
                          (currentIdx - 1 + filteredItems.length) %
                            filteredItems.length
                        ];
                      setLightboxItem(prev);
                    }}
                    className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-xl bg-slate-950/85 border border-sky-200/20 text-white hover:bg-slate-800 cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next exhibit"
                    onClick={() => {
                      setZoomed(false);
                      const next =
                        filteredItems[(currentIdx + 1) % filteredItems.length];
                      setLightboxItem(next);
                    }}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-xl bg-slate-950/85 border border-sky-200/20 text-white hover:bg-slate-800 cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="lg:col-span-5 p-6 sm:p-7 overflow-y-auto flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="text-xs font-mono-tabular text-sky-300">
                    {lightboxItem.category} · {lightboxItem.year}
                  </div>
                  <button
                    type="button"
                    onClick={() => setLightboxItem(null)}
                    aria-label="Close lightbox"
                    className="p-2 rounded-xl border border-sky-200/15 text-slate-300 hover:text-white hover:bg-slate-800 cursor-pointer"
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

                <div className="pt-3 border-t border-sky-200/10 space-y-2">
                  <div className="text-xs font-medium uppercase tracking-wider text-slate-400">
                    Scientific Notes
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {lightboxItem.scientificNotes}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-sky-200/10 space-y-1.5 text-xs text-slate-400 font-mono-tabular">
                <div>Instrument: {lightboxItem.resolutionOrInstrument}</div>
                <div>Credit: {lightboxItem.agencyCredit}</div>
                <div className="text-[11px] text-slate-500 pt-1">
                  Use Left/Right arrow keys to browse · Esc to close
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
