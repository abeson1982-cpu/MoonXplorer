import React, { useId, useState } from "react";
import {
  EIGHT_LUNAR_PHASES,
  LUNAR_INTERIOR_LAYERS,
  getLunarPhaseForDate,
} from "../utils/lunarCalculations";

interface LunarPhaseDiscProps {
  phaseFraction: number;
  size?: number;
  label?: string;
}

export const LunarPhaseDisc: React.FC<LunarPhaseDiscProps> = ({
  phaseFraction,
  size = 56,
  label,
}) => {
  const clipId = useId();
  const norm = ((phaseFraction % 1) + 1) % 1;
  const angle = norm * Math.PI * 2;
  const r = 44;
  const cx = 50;
  const cy = 50;
  const rx = Math.abs(Math.cos(angle)) * r;
  const isWaxing = norm <= 0.5;

  let litPath = "";
  if (norm > 0.01 && norm < 0.99) {
    if (norm > 0.485 && norm < 0.515) {
      litPath = `M ${cx},${cy - r} A ${r},${r} 0 1,1 ${cx},${cy + r} A ${r},${r} 0 1,1 ${cx},${cy - r} Z`;
    } else if (isWaxing) {
      litPath = `M ${cx},${cy - r} A ${r},${r} 0 0,1 ${cx},${cy + r} A ${rx},${r} 0 0,${norm < 0.25 ? 0 : 1} ${cx},${cy - r} Z`;
    } else {
      litPath = `M ${cx},${cy - r} A ${r},${r} 0 0,0 ${cx},${cy + r} A ${rx},${r} 0 0,${norm < 0.75 ? 1 : 0} ${cx},${cy - r} Z`;
    }
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      aria-label={label || "Moon phase visual"}
      className="shrink-0"
    >
      <defs>
        <clipPath id={clipId}>
          <circle cx={cx} cy={cy} r={r} />
        </clipPath>
        <radialGradient id={`${clipId}-lit`} cx="40%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="60%" stopColor="#dbeafe" />
          <stop offset="100%" stopColor="#94a3b8" />
        </radialGradient>
      </defs>

      {/* Shadow hemisphere */}
      <circle
        cx={cx}
        cy={cy}
        r={r}
        fill="#0b1530"
        stroke="rgba(14, 116, 188, 0.35)"
        strokeWidth="1.4"
      />

      {/* Sunlit portion with faint mare texture silhouettes */}
      {litPath && (
        <g clipPath={`url(#${clipId})`}>
          <path d={litPath} fill={`url(#${clipId}-lit)`} />
          <g opacity="0.22" fill="#334155">
            <ellipse cx="38" cy="36" rx="14" ry="11" />
            <ellipse cx="56" cy="30" rx="10" ry="8" />
            <ellipse cx="64" cy="44" rx="9" ry="7" />
            <ellipse cx="34" cy="54" rx="11" ry="12" />
            <circle cx="74" cy="38" r="5" />
          </g>
        </g>
      )}
    </svg>
  );
};

export const LiveLunarEphemerisStrip: React.FC<{
  onOpenPhaseLab?: () => void;
  variant?: "dark" | "light";
}> = ({ onOpenPhaseLab, variant = "light" }) => {
  const status = getLunarPhaseForDate(new Date());
  const isLight = variant === "light";

  return (
    <div
      className={`rounded-3xl p-6 sm:p-8 space-y-6 ${
        isLight ? "museum-plate-ice" : "lunar-panel-elevated"
      }`}
    >
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="flex items-center gap-5">
          <LunarPhaseDisc
            phaseFraction={status.phaseFraction}
            size={76}
            label={`Current Moon Phase: ${status.phaseName}`}
          />
          <div className="space-y-1">
            <div
              className={`text-xs font-mono-tabular uppercase tracking-widest ${
                isLight ? "text-sky-700 font-semibold" : "text-sky-300"
              }`}
            >
              Tonight&apos;s Sky · Live Lunar Ephemeris
            </div>
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <h3
                className={`font-display text-2xl sm:text-3xl font-bold ${
                  isLight ? "text-slate-900" : "text-white"
                }`}
              >
                {status.phaseName}
              </h3>
              <span
                className={`text-xs sm:text-sm font-mono-tabular ${
                  isLight ? "text-indigo-700 font-medium" : "text-indigo-200"
                }`}
              >
                {status.illuminationPct}% Illuminated · Day {status.ageDays.toFixed(1)} of 29.5
              </span>
            </div>
            <p
              className={`text-sm max-w-xl leading-relaxed ${
                isLight ? "text-slate-600" : "text-slate-300"
              }`}
            >
              {status.description}
            </p>
          </div>
        </div>

        <div
          className={`flex flex-wrap items-center gap-6 lg:border-l lg:pl-6 shrink-0 ${
            isLight ? "lg:border-slate-300/70" : "lg:border-sky-200/15"
          }`}
        >
          <div>
            <div
              className={`text-xs ${isLight ? "text-slate-500" : "text-slate-400"}`}
            >
              Est. Earth Distance
            </div>
            <div
              className={`text-xl font-bold font-mono-tabular ${
                isLight ? "text-slate-900" : "text-white"
              }`}
            >
              {status.approxDistanceKm.toLocaleString()}{" "}
              <span
                className={`text-xs font-normal ${
                  isLight ? "text-slate-500" : "text-slate-400"
                }`}
              >
                km
              </span>
            </div>
          </div>
          {onOpenPhaseLab && (
            <button
              type="button"
              onClick={onOpenPhaseLab}
              className={`px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-xl transition-colors cursor-pointer whitespace-nowrap ${
                isLight
                  ? "bg-slate-900 text-white hover:bg-sky-700"
                  : "border border-sky-300/35 bg-sky-400/15 text-sky-200 hover:bg-sky-400/25"
              }`}
            >
              Open Interactive Phase Lab
            </button>
          )}
        </div>
      </div>

      {/* 8-Phase Cycle Sequence */}
      <div
        className={`grid grid-cols-4 sm:grid-cols-8 gap-2.5 pt-5 border-t ${
          isLight ? "border-slate-200" : "border-sky-200/10"
        }`}
      >
        {EIGHT_LUNAR_PHASES.map((phase) => {
          const isCurrent = phase.name === status.phaseName;
          return (
            <div
              key={phase.name}
              className={`flex flex-col items-center text-center p-2.5 rounded-2xl transition-colors ${
                isCurrent
                  ? isLight
                    ? "bg-sky-100 border border-sky-400/70 shadow-sm"
                    : "bg-sky-400/15 border border-sky-300/45"
                  : "border border-transparent"
              }`}
            >
              <LunarPhaseDisc
                phaseFraction={phase.fraction}
                size={38}
                label={phase.name}
              />
              <span
                className={`mt-2 text-[11px] leading-tight ${
                  isCurrent
                    ? isLight
                      ? "text-sky-900 font-bold"
                      : "text-sky-200 font-semibold"
                    : isLight
                      ? "text-slate-600 font-medium"
                      : "text-slate-400"
                }`}
              >
                {phase.name}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const LunarInteriorAndGravityLab: React.FC<{
  variant?: "dark" | "light";
}> = ({ variant = "dark" }) => {
  const [selectedLayerId, setSelectedLayerId] = useState<string>(
    LUNAR_INTERIOR_LAYERS[0].id
  );
  const [earthWeightKg, setEarthWeightKg] = useState<number>(70);
  const [earthJumpCm, setEarthJumpCm] = useState<number>(45);

  const selectedLayer =
    LUNAR_INTERIOR_LAYERS.find((l) => l.id === selectedLayerId) ||
    LUNAR_INTERIOR_LAYERS[0];

  const moonWeightKg = (earthWeightKg * (1.62 / 9.81)).toFixed(1);
  const moonJumpM = ((earthJumpCm / 100) * (9.81 / 1.62)).toFixed(2);
  const moonJumpRatio = Math.min(1, Number(moonJumpM) / 6.2);
  const earthJumpRatio = Math.min(1, earthJumpCm / 100 / 6.2);

  const isLight = variant === "light";

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      {/* Left: Interactive Lunar Interior Cross-Section */}
      <div
        className={`lg:col-span-7 rounded-3xl p-6 sm:p-8 flex flex-col justify-between space-y-6 ${
          isLight ? "museum-plate-light" : "lunar-panel-elevated"
        }`}
      >
        <div className="space-y-1.5">
          <div
            className={`text-xs font-mono-tabular uppercase tracking-widest ${
              isLight ? "text-sky-700 font-semibold" : "text-sky-300"
            }`}
          >
            Internal Structure Explorer
          </div>
          <h3
            className={`font-display text-2xl sm:text-3xl font-bold ${
              isLight ? "text-slate-900" : "text-white"
            }`}
          >
            Inside the Moon: Crust to Solid Core
          </h3>
          <p
            className={`text-sm ${
              isLight ? "text-slate-600" : "text-slate-300"
            }`}
          >
            Click any concentric layer in the seismic cross-section to inspect lunar
            composition, depth, and temperature.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
          <div className="sm:col-span-5 flex justify-center">
            <svg
              viewBox="0 0 260 260"
              className="w-60 h-60 drop-shadow-[0_12px_28px_rgba(14,165,233,0.18)]"
              aria-label="Interactive Moon interior cross section"
            >
              {LUNAR_INTERIOR_LAYERS.map((layer) => {
                const isSelected = layer.id === selectedLayer.id;
                return (
                  <g
                    key={layer.id}
                    onClick={() => setSelectedLayerId(layer.id)}
                    className="cursor-pointer"
                    role="button"
                    tabIndex={0}
                    aria-label={`Inspect ${layer.name}`}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelectedLayerId(layer.id);
                      }
                    }}
                  >
                    <circle
                      cx="130"
                      cy="130"
                      r={layer.radiusPx}
                      fill={layer.fillColor}
                      stroke={isSelected ? "#38bdf8" : layer.strokeColor}
                      strokeWidth={isSelected ? 3.5 : 1.2}
                      opacity={isSelected ? 1 : 0.85}
                    />
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="sm:col-span-7 space-y-4">
            <div className="flex flex-wrap gap-1.5">
              {LUNAR_INTERIOR_LAYERS.map((layer) => {
                const active = layer.id === selectedLayer.id;
                return (
                  <button
                    key={layer.id}
                    type="button"
                    onClick={() => setSelectedLayerId(layer.id)}
                    className={`px-2.5 py-1.5 text-xs rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? isLight
                          ? "bg-sky-600 text-white font-semibold"
                          : "bg-sky-300 text-slate-950 font-semibold"
                        : isLight
                          ? "text-slate-700 border border-slate-300 bg-slate-50 hover:border-sky-500"
                          : "text-slate-300 border border-slate-700/80 bg-slate-950/50 hover:border-sky-300/45"
                    }`}
                  >
                    {layer.name.split(" ")[0]} {layer.name.split(" ")[1]}
                  </button>
                );
              })}
            </div>

            <div
              className={`space-y-2.5 border-t pt-4 ${
                isLight ? "border-slate-200" : "border-sky-200/15"
              }`}
            >
              <h4
                className={`font-display text-xl font-bold ${
                  isLight ? "text-slate-900" : "text-white"
                }`}
              >
                {selectedLayer.name}
              </h4>
              <div className="grid grid-cols-2 gap-3 text-xs font-mono-tabular">
                <div>
                  <span
                    className={`block ${
                      isLight ? "text-slate-500" : "text-slate-400"
                    }`}
                  >
                    Thickness / Radius
                  </span>
                  <span
                    className={`font-semibold text-sm ${
                      isLight ? "text-sky-700" : "text-sky-200"
                    }`}
                  >
                    {selectedLayer.depthOrRadius}
                  </span>
                </div>
                <div>
                  <span
                    className={`block ${
                      isLight ? "text-slate-500" : "text-slate-400"
                    }`}
                  >
                    Temperature
                  </span>
                  <span
                    className={`font-semibold text-sm ${
                      isLight ? "text-indigo-700" : "text-indigo-200"
                    }`}
                  >
                    {selectedLayer.temperature}
                  </span>
                </div>
              </div>
              <div
                className={`text-xs ${
                  isLight ? "text-slate-700" : "text-slate-300"
                }`}
              >
                <span className={isLight ? "text-slate-500" : "text-slate-400"}>
                  Composition:{" "}
                </span>
                {selectedLayer.composition}
              </div>
              <p
                className={`text-sm leading-relaxed ${
                  isLight ? "text-slate-700" : "text-slate-200"
                }`}
              >
                {selectedLayer.summary}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Right: 1/6th Gravity & Leap Visualizer Calculator */}
      <div
        className={`lg:col-span-5 rounded-3xl p-6 sm:p-8 flex flex-col justify-between space-y-5 ${
          isLight ? "museum-plate-light" : "lunar-panel"
        }`}
      >
        <div className="space-y-1">
          <div
            className={`text-xs font-mono-tabular uppercase tracking-widest ${
              isLight ? "text-indigo-700 font-semibold" : "text-indigo-300"
            }`}
          >
            Lunar Physics Sandbox
          </div>
          <h3
            className={`font-display text-2xl font-bold ${
              isLight ? "text-slate-900" : "text-white"
            }`}
          >
            One-Sixth Gravity Lab
          </h3>
          <p
            className={`text-sm ${
              isLight ? "text-slate-600" : "text-slate-300"
            }`}
          >
            See how weight and jump height transform under the Moon&apos;s 1.62 m/s²
            gravity.
          </p>
        </div>

        {/* Visual Jump Arc Height Comparison */}
        <div
          className={`rounded-2xl p-4 border ${
            isLight
              ? "bg-slate-900 text-white border-slate-800"
              : "bg-slate-950/75 border-sky-200/15"
          }`}
        >
          <div className="flex items-center justify-between text-[11px] font-mono-tabular text-sky-300 mb-2">
            <span>Earth Leap ({(earthJumpCm / 100).toFixed(2)} m)</span>
            <span>Moon Leap ({moonJumpM} m)</span>
          </div>
          <svg
            viewBox="0 0 260 94"
            className="w-full h-24"
            aria-label="Visual jump comparison between Earth and Moon gravity"
          >
            {/* Horizon line */}
            <line x1="10" y1="82" x2="250" y2="82" stroke="#334155" strokeWidth="1.5" />
            {/* Earth Leap Arc */}
            <path
              d={`M 28,82 Q 66,${82 - Math.max(8, earthJumpRatio * 68)} 104,82`}
              fill="none"
              stroke="#60a5fa"
              strokeWidth="2.5"
            />
            <circle cx="66" cy={82 - Math.max(4, earthJumpRatio * 34)} r="3.5" fill="#93c5fd" />
            <text x="48" y="92" fill="#93c5fd" fontSize="8" fontFamily="JetBrains Mono, monospace">
              EARTH (1g)
            </text>

            {/* Moon Leap Arc */}
            <path
              d={`M 142,82 Q 190,${82 - Math.max(18, moonJumpRatio * 72)} 238,82`}
              fill="none"
              stroke="#38bdf8"
              strokeWidth="3"
              strokeDasharray="4 2"
            />
            <circle cx="190" cy={82 - Math.max(9, moonJumpRatio * 36)} r="4.5" fill="#e0f2fe" />
            <text x="164" y="92" fill="#7dd3fc" fontSize="8" fontFamily="JetBrains Mono, monospace">
              MOON (0.165g)
            </text>
          </svg>
        </div>

        <div className="space-y-3.5">
          <label className="block space-y-1.5">
            <div
              className={`flex justify-between text-xs font-mono-tabular ${
                isLight ? "text-slate-700" : "text-slate-300"
              }`}
            >
              <span>Earth Weight (kg equivalent)</span>
              <span className={isLight ? "text-sky-700 font-semibold" : "text-sky-300"}>
                {earthWeightKg} kg
              </span>
            </div>
            <input
              type="range"
              min={25}
              max={150}
              value={earthWeightKg}
              onChange={(e) => setEarthWeightKg(Number(e.target.value))}
              className="w-full accent-sky-400 cursor-pointer"
              aria-label="Adjust Earth weight in kilograms"
            />
          </label>

          <label className="block space-y-1.5">
            <div
              className={`flex justify-between text-xs font-mono-tabular ${
                isLight ? "text-slate-700" : "text-slate-300"
              }`}
            >
              <span>Earth Vertical Jump Height</span>
              <span className={isLight ? "text-indigo-700 font-semibold" : "text-indigo-200"}>
                {earthJumpCm} cm
              </span>
            </div>
            <input
              type="range"
              min={15}
              max={100}
              value={earthJumpCm}
              onChange={(e) => setEarthJumpCm(Number(e.target.value))}
              className="w-full accent-indigo-400 cursor-pointer"
              aria-label="Adjust Earth vertical jump height in centimeters"
            />
          </label>
        </div>

        <div
          className={`grid grid-cols-2 gap-4 pt-3 border-t ${
            isLight ? "border-slate-200" : "border-sky-200/10"
          }`}
        >
          <div
            className={`p-3.5 rounded-2xl border ${
              isLight
                ? "bg-sky-50 border-sky-200"
                : "bg-slate-950/60 border-sky-300/15"
            }`}
          >
            <div className={`text-[11px] ${isLight ? "text-slate-600" : "text-slate-400"}`}>
              Weight on Moon
            </div>
            <div
              className={`text-2xl font-bold font-mono-tabular mt-0.5 ${
                isLight ? "text-sky-800" : "text-sky-200"
              }`}
            >
              {moonWeightKg}{" "}
              <span className={`text-xs font-normal ${isLight ? "text-slate-500" : "text-slate-400"}`}>
                kgf
              </span>
            </div>
          </div>
          <div
            className={`p-3.5 rounded-2xl border ${
              isLight
                ? "bg-indigo-50 border-indigo-200"
                : "bg-slate-950/60 border-indigo-300/15"
            }`}
          >
            <div className={`text-[11px] ${isLight ? "text-slate-600" : "text-slate-400"}`}>
              Lunar Leap Height
            </div>
            <div
              className={`text-2xl font-bold font-mono-tabular mt-0.5 ${
                isLight ? "text-indigo-800" : "text-indigo-200"
              }`}
            >
              {moonJumpM}{" "}
              <span className={`text-xs font-normal ${isLight ? "text-slate-500" : "text-slate-400"}`}>
                m
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
