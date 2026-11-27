import React, { useState } from "react";
import { Compass } from "lucide-react";

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackSubtitle?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = "w-full h-full object-cover",
  fallbackTitle = "Lunar Archive Plate",
  fallbackSubtitle = "MoonXplorer Visual Collection",
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-[#0e1526] to-[#15122b] p-6 text-center border border-slate-800/80">
        <Compass className="w-8 h-8 text-sky-400/70 mb-3" />
        <p className="text-sm font-medium text-slate-200">{fallbackTitle}</p>
        <p className="text-xs text-slate-400 mt-1">{fallbackSubtitle}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};

export const TimelineSvgVisual: React.FC<{
  kind: "theia" | "maria" | "galileo" | "luna2" | "waterice";
}> = ({ kind }) => {
  switch (kind) {
    case "theia":
      return (
        <svg viewBox="0 0 400 220" className="w-full h-full bg-[#090d18]" aria-label="Giant impact simulation diagram">
          <defs>
            <radialGradient id="earthGrad" cx="40%" cy="40%" r="60%">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="65%" stopColor="#1e3a8a" />
              <stop offset="100%" stopColor="#090d18" />
            </radialGradient>
            <radialGradient id="theiaGrad" cx="35%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#fbbf24" />
              <stop offset="60%" stopColor="#b45309" />
              <stop offset="100%" stopColor="#451a03" />
            </radialGradient>
          </defs>
          <circle cx="155" cy="115" r="54" fill="url(#earthGrad)" stroke="#7dd3fc" strokeOpacity="0.35" strokeWidth="1" />
          <circle cx="242" cy="82" r="24" fill="url(#theiaGrad)" stroke="#fcd34d" strokeOpacity="0.4" strokeWidth="1" />
          <ellipse cx="180" cy="110" rx="145" ry="42" fill="none" stroke="#94a3b8" strokeOpacity="0.3" strokeDasharray="4 4" transform="rotate(-14 180 110)" />
          <circle cx="295" cy="70" r="3" fill="#e2e8f0" opacity="0.85" />
          <circle cx="318" cy="95" r="2" fill="#cbd5e1" opacity="0.7" />
          <circle cx="105" cy="52" r="2.5" fill="#fde68a" opacity="0.75" />
          <circle cx="275" cy="138" r="2" fill="#e2e8f0" opacity="0.65" />
          <text x="20" y="26" fill="#94a3b8" fontSize="11" fontFamily="JetBrains Mono, monospace">
            4.51 Ga · PROTO-EARTH & THEIA COLLISION
          </text>
        </svg>
      );
    case "maria":
      return (
        <svg viewBox="0 0 400 220" className="w-full h-full bg-[#090d18]" aria-label="Lunar mare basin crust cross section">
          <rect x="0" y="135" width="400" height="85" fill="#1e293b" />
          <path d="M0,120 Q90,115 130,145 Q200,165 270,145 Q320,115 400,122 L400,155 L0,155 Z" fill="#475569" />
          <path d="M125,142 Q200,158 275,142 L265,152 Q200,164 135,152 Z" fill="#0f172a" stroke="#38bdf8" strokeOpacity="0.35" />
          <path d="M190,220 C190,185 194,160 200,148 C206,160 210,185 210,220 Z" fill="#f59e0b" opacity="0.45" />
          <text x="20" y="26" fill="#94a3b8" fontSize="11" fontFamily="JetBrains Mono, monospace">
            BASIN MANTLE FLOODING · MARE BASALT
          </text>
          <text x="155" y="132" fill="#e2e8f0" fontSize="10" fontFamily="JetBrains Mono, monospace">
            Solidified Basalt
          </text>
        </svg>
      );
    case "galileo":
      return (
        <svg viewBox="0 0 400 220" className="w-full h-full bg-[#090d18]" aria-label="Telescopic lunar terminator sketch">
          <circle cx="200" cy="115" r="72" fill="#111827" stroke="#64748b" strokeWidth="1" />
          <path d="M200,43 A72,72 0 0,1 200,187 C185,155 182,75 200,43 Z" fill="#cbd5e1" opacity="0.88" />
          <circle cx="212" cy="88" r="10" fill="none" stroke="#475569" strokeWidth="1.5" />
          <circle cx="226" cy="128" r="14" fill="none" stroke="#475569" strokeWidth="1.5" />
          <circle cx="202" cy="152" r="7" fill="none" stroke="#475569" strokeWidth="1.5" />
          <line x1="189" y1="115" x2="205" y2="115" stroke="#38bdf8" strokeWidth="1" strokeDasharray="2 2" />
          <text x="20" y="26" fill="#94a3b8" fontSize="11" fontFamily="JetBrains Mono, monospace">
            1609 · TERMINATOR SHADOW ALTIMETRY
          </text>
        </svg>
      );
    case "luna2":
      return (
        <svg viewBox="0 0 400 220" className="w-full h-full bg-[#090d18]" aria-label="Luna 2 Earth to Moon trajectory">
          <circle cx="75" cy="145" r="24" fill="#1d4ed8" stroke="#60a5fa" strokeWidth="1.2" />
          <circle cx="320" cy="78" r="16" fill="#94a3b8" stroke="#e2e8f0" strokeWidth="1.2" />
          <path d="M95,130 Q200,65 304,76" fill="none" stroke="#38bdf8" strokeWidth="1.8" strokeDasharray="5 4" />
          <circle cx="304" cy="76" r="3.5" fill="#f59e0b" />
          <text x="52" y="186" fill="#93c5fd" fontSize="10" fontFamily="JetBrains Mono, monospace">EARTH</text>
          <text x="296" y="110" fill="#cbd5e1" fontSize="10" fontFamily="JetBrains Mono, monospace">MARE IMBRIUM</text>
          <text x="20" y="26" fill="#94a3b8" fontSize="11" fontFamily="JetBrains Mono, monospace">
            SEPT 13, 1959 · LUNA 2 DIRECT IMPACT
          </text>
        </svg>
      );
    case "waterice":
      return (
        <svg viewBox="0 0 400 220" className="w-full h-full bg-[#090d18]" aria-label="Polar crater water ice cold trap diagram">
          <line x1="15" y1="62" x2="365" y2="88" stroke="#fde047" strokeWidth="1.5" strokeDasharray="6 4" />
          <path d="M0,105 L110,92 L155,168 L245,168 L290,92 L400,105 L400,220 L0,220 Z" fill="#1e293b" stroke="#475569" />
          <path d="M155,168 L245,168 L235,160 L165,160 Z" fill="#38bdf8" opacity="0.75" />
          <text x="150" y="192" fill="#7dd3fc" fontSize="10" fontFamily="JetBrains Mono, monospace">
            H₂O ICE (-240 °C)
          </text>
          <text x="20" y="26" fill="#94a3b8" fontSize="11" fontFamily="JetBrains Mono, monospace">
            1.54° AXIAL TILT · POLAR COLD TRAP
          </text>
        </svg>
      );
  }
};

export const GallerySvgPlate: React.FC<{
  plate: "tycho-profile" | "anorthosite-spectrum" | "luna2-trajectory" | "south-pole-illumination" | "earth-moon-scale";
}> = ({ plate }) => {
  switch (plate) {
    case "tycho-profile":
      return (
        <svg viewBox="0 0 600 380" className="w-full h-full bg-[#080c17]" aria-label="Tycho Crater elevation profile">
          <defs>
            <linearGradient id="tychoFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#334155" />
              <stop offset="100%" stopColor="#0f172a" />
            </linearGradient>
          </defs>
          {[80, 140, 200, 260, 320].map((y) => (
            <line key={y} x1="40" y1={y} x2="560" y2={y} stroke="#1e293b" strokeWidth="1" />
          ))}
          <path
            d="M40,175 L120,172 L155,120 L185,175 L215,245 L268,260 L295,188 L305,188 L332,260 L385,245 L415,175 L445,120 L480,172 L560,175 L560,340 L40,340 Z"
            fill="url(#tychoFill)"
            stroke="#94a3b8"
            strokeWidth="2"
          />
          <line x1="155" y1="100" x2="445" y2="100" stroke="#38bdf8" strokeWidth="1" strokeDasharray="4 4" />
          <text x="258" y="92" fill="#38bdf8" fontSize="12" fontFamily="JetBrains Mono, monospace">85 km RIM-TO-RIM</text>
          <text x="242" y="176" fill="#e2e8f0" fontSize="11" fontFamily="JetBrains Mono, monospace">Central Peak (1.6 km)</text>
          <text x="48" y="42" fill="#cbd5e1" fontSize="13" fontFamily="JetBrains Mono, monospace">TYCHO CRATER ALTIMETRY · 43.3°S 11.2°W</text>
        </svg>
      );
    case "anorthosite-spectrum":
      return (
        <svg viewBox="0 0 600 380" className="w-full h-full bg-[#080c17]" aria-label="Lunar regolith elemental composition chart">
          <text x="44" y="46" fill="#cbd5e1" fontSize="13" fontFamily="JetBrains Mono, monospace">LUNAR REGOLITH ELEMENTAL MASS FRACTION</text>
          {[
            { label: "Oxygen (O)", pct: 42, color: "#38bdf8", y: 95 },
            { label: "Silicon (Si)", pct: 21, color: "#94a3b8", y: 145 },
            { label: "Iron (Fe)", pct: 13, color: "#f59e0b", y: 195 },
            { label: "Calcium (Ca)", pct: 10, color: "#a78bfa", y: 245 },
            { label: "Aluminum (Al)", pct: 8, color: "#cbd5e1", y: 295 },
            { label: "Magnesium & Ti", pct: 6, color: "#64748b", y: 345 },
          ].map((item) => (
            <g key={item.label}>
              <text x="44" y={item.y + 15} fill="#cbd5e1" fontSize="12" fontFamily="DM Sans, sans-serif">{item.label}</text>
              <rect x="175" y={item.y} width="330" height="20" rx="3" fill="#0f172a" stroke="#1e293b" />
              <rect x="175" y={item.y} width={item.pct * 7} height="20" rx="3" fill={item.color} />
              <text x="518" y={item.y + 15} fill="#e2e8f0" fontSize="12" fontFamily="JetBrains Mono, monospace">{item.pct}%</text>
            </g>
          ))}
        </svg>
      );
    case "luna2-trajectory":
      return (
        <svg viewBox="0 0 600 380" className="w-full h-full bg-[#080c17]" aria-label="Free-return trans-lunar trajectory">
          <text x="40" y="42" fill="#cbd5e1" fontSize="13" fontFamily="JetBrains Mono, monospace">CISLUNAR FREE-RETURN FIGURE-EIGHT TRAJECTORY</text>
          <circle cx="140" cy="200" r="36" fill="#1e40af" stroke="#60a5fa" strokeWidth="1.5" />
          <text x="118" y="256" fill="#93c5fd" fontSize="12" fontFamily="JetBrains Mono, monospace">EARTH</text>
          <circle cx="465" cy="200" r="20" fill="#64748b" stroke="#e2e8f0" strokeWidth="1.5" />
          <text x="445" y="242" fill="#cbd5e1" fontSize="12" fontFamily="JetBrains Mono, monospace">MOON</text>
          <path
            d="M174,176 C265,120 390,145 480,165 C515,175 515,225 480,235 C390,255 265,280 174,224"
            fill="none"
            stroke="#38bdf8"
            strokeWidth="2.2"
            strokeDasharray="6 4"
          />
          <circle cx="245" cy="146" r="4" fill="#38bdf8" />
          <text x="210" y="132" fill="#7dd3fc" fontSize="11" fontFamily="JetBrains Mono, monospace">TLI Burn</text>
          <text x="380" y="325" fill="#94a3b8" fontSize="11" fontFamily="JetBrains Mono, monospace">384,400 km Mean Distance</text>
        </svg>
      );
    case "south-pole-illumination":
    default:
      return (
        <svg viewBox="0 0 600 380" className="w-full h-full bg-[#080c17]" aria-label="South Pole illumination geometry">
          <text x="40" y="42" fill="#cbd5e1" fontSize="13" fontFamily="JetBrains Mono, monospace">SHACKLETON CRATER · GRAZING POLAR ILLUMINATION</text>
          <line x1="30" y1="120" x2="570" y2="142" stroke="#facc15" strokeWidth="1.8" strokeDasharray="7 4" />
          <text x="45" y="106" fill="#fde047" fontSize="11" fontFamily="JetBrains Mono, monospace">1.5° Grazing Sunlight</text>
          <path d="M40,170 L165,135 L235,285 L365,285 L435,135 L560,170 L560,345 L40,345 Z" fill="#1e293b" stroke="#64748b" strokeWidth="1.5" />
          <rect x="242" y="270" width="116" height="14" fill="#38bdf8" opacity="0.75" />
          <text x="235" y="312" fill="#7dd3fc" fontSize="12" fontFamily="JetBrains Mono, monospace">Perpetual Shadow · Ice</text>
          <circle cx="165" cy="135" r="5" fill="#fde047" />
          <text x="115" y="122" fill="#fef08a" fontSize="11" fontFamily="JetBrains Mono, monospace">Sunlit Rim Peak</text>
        </svg>
      );
  }
};
