export interface LunarPhaseStatus {
  ageDays: number;
  phaseFraction: number; // 0 = New Moon, 0.5 = Full Moon
  illuminationPct: number;
  phaseName: string;
  description: string;
  approxDistanceKm: number;
}

const SYNODIC_MONTH = 29.53058867;
// Known New Moon reference epoch: Jan 11, 2024 11:57 UTC
const KNOWN_NEW_MOON_MS = Date.UTC(2024, 0, 11, 11, 57, 0);

export function getLunarPhaseForDate(date: Date = new Date()): LunarPhaseStatus {
  const diffDays = (date.getTime() - KNOWN_NEW_MOON_MS) / (1000 * 60 * 60 * 24);
  const normalizedDays =
    ((diffDays % SYNODIC_MONTH) + SYNODIC_MONTH) % SYNODIC_MONTH;
  const phaseFraction = normalizedDays / SYNODIC_MONTH;
  const illuminationPct = Math.round(
    ((1 - Math.cos(phaseFraction * Math.PI * 2)) / 2) * 100
  );

  // Anomalistic month ~27.55455 days for approximate Earth-Moon distance modulation
  const anomalisticFraction =
    (((diffDays % 27.55455) + 27.55455) % 27.55455) / 27.55455;
  const approxDistanceKm = Math.round(
    384400 - 21000 * Math.cos(anomalisticFraction * Math.PI * 2)
  );

  let phaseName = "New Moon";
  let description =
    "The Moon aligns between Earth and the Sun; its shadowed hemisphere faces Earth.";

  if (normalizedDays >= 1.5 && normalizedDays < 6.4) {
    phaseName = "Waxing Crescent";
    description =
      "A silver crescent appears after sunset while Earthshine softly lights the shadowed disk.";
  } else if (normalizedDays >= 6.4 && normalizedDays < 8.4) {
    phaseName = "First Quarter";
    description =
      "Half the near side is illuminated; low solar angles along the terminator cast dramatic crater shadows.";
  } else if (normalizedDays >= 8.4 && normalizedDays < 13.8) {
    phaseName = "Waxing Gibbous";
    description =
      "More than half of the lunar disk glows as sunlight advances across Oceanus Procellarum.";
  } else if (normalizedDays >= 13.8 && normalizedDays < 15.8) {
    phaseName = "Full Moon";
    description =
      "Sunlight directly illuminates the near side, revealing Tycho and Copernicus bright ejecta rays.";
  } else if (normalizedDays >= 15.8 && normalizedDays < 21.1) {
    phaseName = "Waning Gibbous";
    description =
      "Shadow creeps inward across Mare Crisium and Mare Tranquillitatis after full opposition.";
  } else if (normalizedDays >= 21.1 && normalizedDays < 23.1) {
    phaseName = "Last Quarter";
    description =
      "The western near side is illuminated, standing high in morning twilight skies.";
  } else if (normalizedDays >= 23.1 && normalizedDays < 28.0) {
    phaseName = "Waning Crescent";
    description =
      "A delicate pre-dawn arc before the Moon completes its 29.53-day synodic cycle.";
  }

  return {
    ageDays: normalizedDays,
    phaseFraction,
    illuminationPct,
    phaseName,
    description,
    approxDistanceKm,
  };
}

export interface LunarInteriorLayer {
  id: string;
  name: string;
  depthOrRadius: string;
  composition: string;
  temperature: string;
  summary: string;
  radiusPx: number;
  fillColor: string;
  strokeColor: string;
}

export const LUNAR_INTERIOR_LAYERS: LunarInteriorLayer[] = [
  {
    id: "crust",
    name: "Anorthositic Crust",
    depthOrRadius: "35 – 60 km thick",
    composition: "Calcium-rich plagioclase feldspar & mare basalt",
    temperature: "-173 °C to +127 °C at surface",
    summary:
      "Significantly thinner on the Earth-facing near side (~35 km) than on the far side (~60 km), explaining why ancient lava flooded near-side basins into dark maria.",
    radiusPx: 118,
    fillColor: "#475569",
    strokeColor: "#cbd5e1",
  },
  {
    id: "mantle",
    name: "Silicate Mantle",
    depthOrRadius: "~1,300 km thick",
    composition: "Olivine, orthopyroxene & clinopyroxene",
    temperature: "500 – 1,350 °C",
    summary:
      "Crystallized from the cooling lunar magma ocean over 4.4 billion years ago. Deep moonquakes originate near the lower mantle at 700–1,100 km depth due to Earth's tidal stress.",
    radiusPx: 92,
    fillColor: "#1e293b",
    strokeColor: "#64748b",
  },
  {
    id: "partial-melt",
    name: "Basal Partial Melt Zone",
    depthOrRadius: "~150 km boundary layer",
    composition: "Titanium-rich ilmenite & warm silicate melt",
    temperature: "~1,350 – 1,450 °C",
    summary:
      "Apollo seismic attenuation and GRAIL tidal-deformation data reveal a dense, warm, partially molten boundary encircling the Moon's metallic core.",
    radiusPx: 54,
    fillColor: "#312e81",
    strokeColor: "#818cf8",
  },
  {
    id: "outer-core",
    name: "Fluid Outer Core",
    depthOrRadius: "~330 km radius",
    composition: "Molten iron alloyed with ~6% sulfur & nickel",
    temperature: "~1,450 – 1,600 °C",
    summary:
      "Early convective motion in this liquid iron shell powered a localized lunar magnetic dynamo 4 billion years ago before gradually weakening.",
    radiusPx: 36,
    fillColor: "#0284c7",
    strokeColor: "#7dd3fc",
  },
  {
    id: "inner-core",
    name: "Solid Inner Core",
    depthOrRadius: "~240 km radius",
    composition: "Crystalline iron-rich alloy",
    temperature: "~1,600 °C",
    summary:
      "Laser-ranging spin measurements and re-analyzed Apollo seismograms confirm a solid metallic inner core at the very heart of the Moon.",
    radiusPx: 20,
    fillColor: "#e0f2fe",
    strokeColor: "#ffffff",
  },
];

export const EIGHT_LUNAR_PHASES = [
  { name: "New Moon", fraction: 0.0, day: 0 },
  { name: "Waxing Crescent", fraction: 0.125, day: 3.7 },
  { name: "First Quarter", fraction: 0.25, day: 7.4 },
  { name: "Waxing Gibbous", fraction: 0.375, day: 11.1 },
  { name: "Full Moon", fraction: 0.5, day: 14.8 },
  { name: "Waning Gibbous", fraction: 0.625, day: 18.5 },
  { name: "Last Quarter", fraction: 0.75, day: 22.1 },
  { name: "Waning Crescent", fraction: 0.875, day: 25.8 },
];
