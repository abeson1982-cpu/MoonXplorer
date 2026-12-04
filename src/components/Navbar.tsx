import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import type { SectionId } from "../types";

interface NavbarProps {
  activeSection: SectionId;
  onNavigate: (section: SectionId) => void;
}

const NAV_ITEMS: { id: SectionId; label: string }[] = [
  { id: "timeline", label: "Timeline" },
  { id: "discoveries", label: "Discoveries" },
  { id: "gallery", label: "Gallery" },
  { id: "quiz", label: "Quiz & Games" },
  { id: "progress", label: "Progress" },
];

export const Navbar: React.FC<NavbarProps> = ({ activeSection, onNavigate }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (section: SectionId) => {
    onNavigate(section);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-sky-200/15 bg-[#040817]/90 backdrop-blur-xl shadow-[0_8px_32px_rgba(2,6,23,0.45)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text wordmark */}
        <button
          type="button"
          onClick={() => handleSelect("home")}
          className="font-display text-lg font-bold tracking-tight lunar-text-gradient hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-sm"
        >
          MoonXplorer
        </button>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`relative py-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-sm ${
                  isActive
                    ? "text-sky-200"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                {item.label}
                <span
                  className={`absolute left-0 right-0 -bottom-0.5 h-0.5 bg-gradient-to-r from-sky-300 via-cyan-300 to-indigo-300 transition-transform duration-200 origin-left ${
                    isActive ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleSelect("assistant")}
            className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 ${
              activeSection === "assistant"
                ? "bg-white text-slate-950 shadow-[0_0_24px_rgba(125,211,252,0.5)]"
                : "bg-sky-300 text-slate-950 hover:bg-sky-200 shadow-[0_0_20px_rgba(56,189,248,0.32)]"
            }`}
          >
            Ask LUNA
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className="md:hidden p-2.5 text-slate-200 hover:text-white rounded-lg border border-sky-200/20 hover:border-sky-300/40 cursor-pointer min-w-[44px] min-h-[44px] flex items-center justify-center"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-sky-200/10 bg-[#060c1f]/95 backdrop-blur-xl px-4 py-3 space-y-1"
        >
          <button
            type="button"
            onClick={() => handleSelect("home")}
            className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
              activeSection === "home"
                ? "bg-sky-400/20 text-sky-200"
                : "text-slate-300 hover:bg-slate-800/40 hover:text-white"
            }`}
          >
            Home
          </button>
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelect(item.id)}
              className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                activeSection === item.id
                  ? "bg-sky-400/20 text-sky-200"
                  : "text-slate-300 hover:bg-slate-800/40 hover:text-white"
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>
      )}
    </header>
  );
};
