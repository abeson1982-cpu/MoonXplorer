import React from "react";
import { Mic, MicOff } from "lucide-react";

interface LunaOrbStageProps {
  isListening: boolean;
  isLoading: boolean;
  isSpeaking: boolean;
  isMuted: boolean;
  onToggleMicrophone: () => void;
  compact?: boolean;
}

const WAVE_BARS = [
  { delay: "0ms", baseScale: 0.34 },
  { delay: "90ms", baseScale: 0.62 },
  { delay: "180ms", baseScale: 0.88 },
  { delay: "270ms", baseScale: 0.52 },
  { delay: "60ms", baseScale: 0.96 },
  { delay: "150ms", baseScale: 0.72 },
  { delay: "240ms", baseScale: 1.0 },
  { delay: "120ms", baseScale: 0.78 },
  { delay: "210ms", baseScale: 0.92 },
  { delay: "300ms", baseScale: 0.48 },
  { delay: "140ms", baseScale: 0.68 },
  { delay: "40ms", baseScale: 0.4 },
];

export const LunaOrbStage: React.FC<LunaOrbStageProps> = ({
  isListening,
  isLoading,
  isSpeaking,
  isMuted,
  onToggleMicrophone,
  compact = false,
}) => {
  const activeMode = isListening
    ? "listening"
    : isLoading
      ? "processing"
      : isSpeaking
        ? "speaking"
        : "idle";

  const statusLabel =
    activeMode === "listening"
      ? "Listening — Speak Your Question"
      : activeMode === "processing"
        ? "Consulting Lunar Archive"
        : activeMode === "speaking"
          ? "LUNA Is Speaking Aloud"
          : isMuted
            ? "Ready (Voice Output Muted)"
            : "Ready for Voice or Text";

  const orbSizeClass = compact ? "w-28 h-28" : "w-36 h-36 sm:w-40 sm:h-40";
  const ringOuterClass = compact ? "inset-0" : "inset-0";

  return (
    <div className="flex flex-col items-center text-center">
      {/* Glowing Lunar Acoustic Orb & Orbit Rings */}
      <div className={`relative ${orbSizeClass} flex items-center justify-center`}>
        {/* Ambient radial moonlight bloom */}
        <div
          aria-hidden="true"
          className={`absolute -inset-6 rounded-full pointer-events-none transition-all duration-500 ${
            activeMode === "listening"
              ? "bg-[radial-gradient(circle,rgba(244,63,94,0.28)_0%,rgba(56,189,248,0.14)_45%,transparent_72%)] scale-110"
              : activeMode === "speaking"
                ? "bg-[radial-gradient(circle,rgba(56,189,248,0.36)_0%,rgba(167,139,250,0.18)_48%,transparent_74%)] scale-110"
                : activeMode === "processing"
                  ? "bg-[radial-gradient(circle,rgba(167,139,250,0.32)_0%,rgba(56,189,248,0.16)_48%,transparent_74%)] scale-105"
                  : "bg-[radial-gradient(circle,rgba(125,211,252,0.22)_0%,rgba(129,140,248,0.12)_50%,transparent_74%)] scale-100"
          }`}
        />

        {/* Rotating celestial halo rings */}
        <span
          aria-hidden="true"
          className={`absolute ${ringOuterClass} rounded-full border transition-all duration-300 ${
            activeMode === "listening"
              ? "border-rose-400/75 scale-105"
              : activeMode === "speaking"
                ? "border-sky-300/80 scale-105"
                : activeMode === "processing"
                  ? "border-indigo-300/70 scale-100"
                  : "border-sky-200/25 scale-95"
          }`}
        />
        <span
          aria-hidden="true"
          className={`absolute inset-2.5 rounded-full border border-dashed transition-all duration-500 ${
            activeMode === "processing"
              ? "border-indigo-300/75 animate-spin"
              : activeMode === "speaking"
                ? "border-cyan-300/60"
                : "border-sky-200/20"
          }`}
          style={{ animationDuration: "10s" }}
        />

        {/* Interactive Central Lunar Orb + Microphone Trigger */}
        <button
          type="button"
          onClick={onToggleMicrophone}
          aria-label={
            isListening
              ? "Stop listening with microphone"
              : "Tap to speak with LUNA using microphone"
          }
          className={`relative ${
            compact ? "w-20 h-20" : "w-24 h-24 sm:w-28 sm:h-28"
          } rounded-full flex flex-col items-center justify-center transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 shadow-[0_0_40px_rgba(125,211,252,0.38)] ${
            isListening
              ? "bg-[radial-gradient(circle_at_32%_30%,#ffe4e6_0%,#fb7185_45%,#9f1239_100%)] scale-105"
              : "bg-[radial-gradient(circle_at_30%_28%,#ffffff_0%,#bae6fd_38%,#38bdf8_72%,#1e3a8a_100%)] hover:scale-[1.04]"
          }`}
        >
          {/* Subtle lunar crater shading overlay */}
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-full opacity-20 bg-[radial-gradient(circle_at_68%_65%,#0f172a_0%,transparent_45%),radial-gradient(circle_at_28%_72%,#1e293b_0%,transparent_28%)] pointer-events-none"
          />
          {isListening ? (
            <MicOff className="relative z-10 w-7 h-7 text-white drop-shadow" />
          ) : (
            <Mic className="relative z-10 w-7 h-7 text-slate-950 drop-shadow-sm" />
          )}
          <span
            className={`relative z-10 mt-1 text-[10px] font-mono-tabular font-semibold uppercase tracking-wider ${
              isListening ? "text-white" : "text-slate-950"
            }`}
          >
            {isListening ? "Stop" : "Speak"}
          </span>
        </button>
      </div>

      {/* Responsive Multi-Bar Acoustic Waveform */}
      <div
        className="mt-5 flex items-center justify-center gap-1.5 h-8"
        aria-hidden="true"
      >
        {WAVE_BARS.map((bar, idx) => {
          const animated =
            activeMode === "listening" ||
            activeMode === "speaking" ||
            activeMode === "processing";
          return (
            <span
              key={idx}
              className={`w-1.5 rounded-full origin-center transition-all duration-300 ${
                activeMode === "listening"
                  ? "bg-rose-400"
                  : activeMode === "speaking"
                    ? "bg-cyan-300"
                    : activeMode === "processing"
                      ? "bg-indigo-300"
                      : "bg-sky-300/35"
              } ${animated ? "animate-luna-wave" : ""}`}
              style={{
                height: animated ? "28px" : `${Math.round(bar.baseScale * 18)}px`,
                animationDelay: bar.delay,
              }}
            />
          );
        })}
      </div>

      {/* Clear State Indicator Text */}
      <div className="mt-2.5 text-xs font-mono-tabular tracking-wider uppercase text-sky-200">
        {statusLabel}
      </div>
    </div>
  );
};
