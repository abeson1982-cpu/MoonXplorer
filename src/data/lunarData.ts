import type {
  AchievementBadge,
  DiscoveryTopic,
  FeatureIdentificationItem,
  GalleryItem,
  LearningPath,
  LunarLandmark,
  MemoryCardData,
  MissionStage,
  QuizQuestion,
  TimelineEvent,
} from "../types";

export const GENERATED_IMAGES = {
  moonSurfaceMap: "/src/assets/images/moon_surface_texture_1795804388751.jpg",
  lunarCrater: "/src/assets/images/lunar_landscape_crater_1795804388212.jpg",
  apolloSurface: "/src/assets/images/apollo_astronaut_surface_1795804388968.jpg",
  lunarRock: "/src/assets/images/lunar_basalt_regolith_1795804389995.jpg",
  artemisOrbit: "/src/assets/images/artemis_lunar_orbit_1795804390015.jpg",
  earthMoon: "/src/assets/images/earth_moon_conjunction_1795804390859.jpg",
};

export const HERO_DYNAMIC_FACTS: string[] = [
  "The Moon drifts away from Earth by 3.8 centimeters every year—roughly the rate at which human fingernails grow.",
  "Lunar gravity is 1.62 m/s², about 16.5% of Earth's, allowing an astronaut to jump nearly six times higher.",
  "Without wind or liquid water, footprints left by Apollo astronauts in 1969 could remain intact for millions of years.",
  "The South Pole-Aitken basin stretches 2,500 km across, making it one of the largest known impact craters in the Solar System.",
  "Permanently shadowed craters near the lunar poles never receive direct sunlight and stay below -230 °C, trapping ancient water ice.",
  "Because the Moon is tidally locked to Earth, it takes 27.3 days both to rotate once on its axis and to complete one orbit.",
];

export const LUNAR_LANDMARKS: LunarLandmark[] = [
  {
    id: "tranquility",
    name: "Mare Tranquillitatis",
    coordinates: "8.5° N, 31.4° E",
    lat: 8.5,
    lon: 31.4,
    category: "Basaltic Mare · Historic Landing Site",
    diameterOrHeight: "873 km diameter",
    summary:
      "Site of Apollo 11's historic landing on July 20, 1969. A smooth plain of dark solidified basaltic lava rich in titanium-bearing ilmenite.",
  },
  {
    id: "tycho",
    name: "Tycho Crater",
    coordinates: "43.3° S, 11.2° W",
    lat: -43.3,
    lon: -11.2,
    category: "Impact Crater · Ray System",
    diameterOrHeight: "85 km diameter · 4.8 km deep",
    summary:
      "One of the Moon's youngest major craters (~108 million years old), renowned for its bright ejecta rays stretching over 1,500 km.",
  },
  {
    id: "copernicus",
    name: "Copernicus Crater",
    coordinates: "9.6° N, 20.1° W",
    lat: 9.6,
    lon: -20.1,
    category: "Complex Crater · Terraced Walls",
    diameterOrHeight: "93 km diameter · 3.8 km deep",
    summary:
      "Often called the 'Monarch of the Moon', featuring dramatic terraced inner walls and a triple-peaked central mountain complex.",
  },
  {
    id: "procellarum",
    name: "Oceanus Procellarum",
    coordinates: "18.4° N, 57.4° W",
    lat: 18.4,
    lon: -57.4,
    category: "Largest Lunar Mare",
    diameterOrHeight: "2,568 km across",
    summary:
      "The Ocean of Storms covers over 4 million square kilometers on the western near side, rich in potassium, rare earth elements, and phosphorus.",
  },
  {
    id: "south-pole",
    name: "Shackleton Crater (South Pole)",
    coordinates: "89.9° S, 0.0° E",
    lat: -89.5,
    lon: 0.0,
    category: "Polar Ice Reservoir · Artemis Target",
    diameterOrHeight: "21 km diameter · 4.2 km deep",
    summary:
      "Its interior remains in perpetual darkness harboring water ice, while peaks along its rim enjoy nearly continuous sunlight for solar power.",
  },
  {
    id: "huygens",
    name: "Mons Huygens (Montes Apenninus)",
    coordinates: "19.9° N, 2.9° W",
    lat: 19.9,
    lon: -2.9,
    category: "Lunar Mountain Peak",
    diameterOrHeight: "5.5 km elevation",
    summary:
      "The Moon's tallest mountain peak above surrounding plains, formed by the colossal impact that excavated the Imbrium basin.",
  },
];

export const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    id: "theia-impact",
    dateLabel: "4.51 Billion Years Ago",
    sortOrder: 1,
    era: "Origin",
    title: "Formation of the Moon",
    subtitle: "The Giant Impact Hypothesis",
    summary:
      "A Mars-sized protoplanet named Theia collided obliquely with the proto-Earth, ejecting vaporized rock and debris into orbit that coalesced into the Moon.",
    details:
      "Within decades to centuries after the colossal impact, the ring of molten debris accreted into a glowing orb covered by a global lunar magma ocean. Isotopic signatures in Apollo oxygen and titanium samples match Earth's mantle remarkably closely, providing key evidence for this shared fiery origin.",
    keyFacts: [
      "The newborn Moon orbited roughly 15 times closer to Earth than it does today.",
      "As the magma ocean cooled, light plagioclase feldspar floated upward to form the bright highland crust.",
      "Tidal forces rapidly slowed the Moon's spin into synchronous rotation.",
    ],
    missionSpecs: [
      { label: "Age Estimate", value: "4.51 Ga" },
      { label: "Initial Orbit", value: "~24,000 km" },
      { label: "Primary Crust", value: "Anorthosite" },
    ],
    svgVisual: "theia",
  },
  {
    id: "maria-flooding",
    dateLabel: "3.9 – 3.1 Billion Years Ago",
    sortOrder: 2,
    era: "Origin",
    title: "Basin Impacts & Basaltic Maria",
    subtitle: "Sculpting the Near-Side Face",
    summary:
      "Massive asteroid impacts carved giant basins like Imbrium and Serenitatis, which subsequently flooded with dark basaltic lava rising from the mantle.",
    details:
      "Early astronomers mistook these smooth, dark expanses for seas and named them 'maria' (Latin for seas). Because the Moon's near-side crust is thinner than the far side, magma broke through much more easily on the Earth-facing hemisphere, creating the familiar pattern visible to the naked eye.",
    keyFacts: [
      "Lunar maria cover about 16% of the Moon's total surface area, mostly on the near side.",
      "Basaltic lava flows continued sporadically until roughly 1.2 billion years ago.",
      "The far side has far fewer maria and preserves densely cratered ancient highlands.",
    ],
    missionSpecs: [
      { label: "Peak Volcanism", value: "3.5 Ga" },
      { label: "Near-Side Maria", value: "~31% area" },
      { label: "Rock Type", value: "Basalt" },
    ],
    svgVisual: "maria",
  },
  {
    id: "galileo-1609",
    dateLabel: "November 1609",
    sortOrder: 3,
    era: "Origin",
    title: "Galileo's Telescopic Drawings",
    subtitle: "First Geological View of Another World",
    summary:
      "Galileo Galilei turned a 20-power refracting telescope toward the Moon, proving its surface was mountainous and cratered rather than a smooth celestial sphere.",
    details:
      "By measuring the lengths of shadows cast along the lunar terminator, Galileo calculated that lunar mountains rivaled or exceeded the height of mountains on Earth. Published in Sidereus Nuncius (1610), his ink washes transformed the Moon from an abstract symbol into a physical world.",
    keyFacts: [
      "Galileo observed the changing shadows of craters over successive lunar evenings.",
      "He correctly deduced that bright spots beyond the terminator were sunlit mountain peaks.",
    ],
    missionSpecs: [
      { label: "Instrument", value: "20x Refractor" },
      { label: "Publication", value: "1610" },
      { label: "Location", value: "Padua, Italy" },
    ],
    svgVisual: "galileo",
  },
  {
    id: "luna-2-1959",
    dateLabel: "September 13, 1959",
    sortOrder: 4,
    era: "Robotic Dawn",
    title: "Luna 2 Reaches the Moon",
    subtitle: "First Human-Made Object on Another World",
    summary:
      "The Soviet Luna 2 spacecraft impacted near Mare Imbrium, confirming the solar wind and discovering that the Moon lacks a significant global magnetic field.",
    details:
      "Launched on September 12, 1959, Luna 2 carried magnetometers, Geiger counters, and micrometeorite detectors. Just one month later, Luna 3 looped behind the Moon and transmitted the very first hazy photographs of the lunar far side—revealing a rugged landscape strikingly different from the near side.",
    keyFacts: [
      "Impact occurred east of Mare Serenitatis near the Aristides, Archimedes, and Autolycus craters.",
      "Luna 2 carried spherical stainless-steel pennants inscribed with the mission date.",
      "Followed within weeks by Luna 3's historic far-side imaging flyby on October 7, 1959.",
    ],
    missionSpecs: [
      { label: "Agency", value: "Soviet Space" },
      { label: "Flight Time", value: "33.5 hours" },
      { label: "Impact Speed", value: "3.3 km/s" },
    ],
    svgVisual: "luna2",
  },
  {
    id: "apollo-8-1968",
    dateLabel: "December 24, 1968",
    sortOrder: 5,
    era: "Apollo Era",
    title: "Apollo 8 & Earthrise",
    subtitle: "First Humans to Orbit the Moon",
    summary:
      "Frank Borman, Jim Lovell, and Bill Anders became the first humans to leave low Earth orbit, circle the Moon ten times, and capture the iconic Earthrise photograph.",
    details:
      "On their fourth lunar orbit, as the command module emerged from behind the Moon's horizon, Anders photographed Earth glowing blue and fragile above the barren gray lunar surface. The mission proved Saturn V navigation, deep-space communications, and lunar orbit insertion ahead of a landing attempt.",
    keyFacts: [
      "Completed 10 lunar orbits over 20 hours at an altitude of roughly 112 km.",
      "First crewed flight of the Saturn V rocket.",
    ],
    missionSpecs: [
      { label: "Crew", value: "3 Astronauts" },
      { label: "Lunar Orbits", value: "10" },
      { label: "Orbital Altitude", value: "112 km" },
    ],
    image: GENERATED_IMAGES.earthMoon,
    imageAlt: "View of Earth suspended beyond the cratered horizon of the Moon",
    imageCredit: "MoonXplorer Archival Visualization · Inspired by Apollo 8",
  },
  {
    id: "apollo-11-1969",
    dateLabel: "July 20, 1969",
    sortOrder: 6,
    era: "Apollo Era",
    title: "Apollo 11: First Human Moon Landing",
    subtitle: "Tranquility Base",
    summary:
      "Neil Armstrong and Buzz Aldrin landed Lunar Module Eagle on Mare Tranquillitatis while Michael Collins orbited above in Columbia, achieving humanity's first footsteps on another world.",
    details:
      "Dodging a boulder-strewn crater manually with fewer than 30 seconds of landing propellant remaining, Armstrong set Eagle down at 20:17 UTC. The crew collected 21.55 kg of lunar rock and soil, deployed a laser retroreflector still used today to measure Earth-Moon distance to millimeter precision, and installed a solar wind experiment.",
    keyFacts: [
      "Over 650 million people watched the live television broadcast around the globe.",
      "Apollo 11's Lunar Laser Ranging Retroreflector remains operational more than 50 years later.",
      "Samples revealed lunar basalts were ~3.7 billion years old.",
    ],
    missionSpecs: [
      { label: "Landing Site", value: "0.67°N, 23.47°E" },
      { label: "EVA Duration", value: "2h 31m 40s" },
      { label: "Sample Mass", value: "21.55 kg" },
    ],
    image: GENERATED_IMAGES.apolloSurface,
    imageAlt: "Apollo astronaut beside lunar surface scientific instruments with Earth in the sky",
    imageCredit: "NASA Apollo Archival Style Visualization",
  },
  {
    id: "apollo-geology-1972",
    dateLabel: "1971 – 1972",
    sortOrder: 7,
    era: "Apollo Era",
    title: "Apollo 15–17 Scientific Expeditions",
    subtitle: "Lunar Rovers & Deep Field Geology",
    summary:
      "Equipped with the electric Lunar Roving Vehicle, crews traversed tens of kilometers across valleys, rilles, and mountains, bringing back 382 kg of total Apollo lunar samples.",
    details:
      "Apollo 15 explored Hadley Rille and the Apennine Mountains, recovering the famous 'Genesis Rock' anorthosite. Apollo 17 included Harrison Schmitt, the first professional geologist on the Moon, who investigated orange pyroclastic glass beads formed by ancient lunar fire-fountain eruptions in Taurus-Littrow Valley.",
    keyFacts: [
      "Apollo 17 astronauts covered 35.9 km in the Lunar Rover and stayed 75 hours on the surface.",
      "Six Apollo landings returned a combined 382 kg (842 lbs) of rocks, cores, and regolith.",
    ],
    missionSpecs: [
      { label: "Total Apollo Samples", value: "382 kg" },
      { label: "Max Rover Range", value: "35.9 km" },
      { label: "Final Landing", value: "Dec 1972" },
    ],
    image: GENERATED_IMAGES.lunarRock,
    imageAlt: "Lunar vesicular basalt and highland anorthosite rock specimen",
    imageCredit: "MoonXplorer Specimen Archive",
  },
  {
    id: "water-ice-discovery",
    dateLabel: "1994 – 2009",
    sortOrder: 8,
    era: "Modern Discovery",
    title: "Discovery of Lunar Water Ice",
    subtitle: "Clementine, Chandrayaan-1 & LCROSS",
    summary:
      "Orbiting spectrometers and the 2009 LCROSS impact into Cabeus crater proved that water ice and hydroxyl molecules exist in permanently shadowed polar craters.",
    details:
      "For decades, scientists assumed the Moon was bone dry. In 1994, Clementine radar hinted at polar ice; in 2008–2009, India's Chandrayaan-1 Moon Mineralogy Mapper detected widespread water/hydroxyl signatures in sunlight, while NASA's LCROSS intentionally impacted Cabeus crater near the South Pole, kicking up a plume containing ~5.6% water ice by mass.",
    keyFacts: [
      "Polar water ice can potentially be split into oxygen for breathing and hydrogen for rocket propellant.",
      "Shadowed polar floors can plunge below -240 °C, preserving volatile compounds for billions of years.",
    ],
    missionSpecs: [
      { label: "Impact Site", value: "Cabeus Crater" },
      { label: "Ice Concentration", value: "~5.6 wt%" },
      { label: "Polar Temp", value: "< -230 °C" },
    ],
    svgVisual: "waterice",
  },
  {
    id: "modern-robotic-era",
    dateLabel: "2019 – 2024",
    sortOrder: 9,
    era: "Modern Discovery",
    title: "Far-Side & South Pole Landings",
    subtitle: "Chang'e 4, Chang'e 6 & Chandrayaan-3",
    summary:
      "Robotic landers achieved historic firsts—touching down on the lunar far side, returning far-side samples, and landing near the lunar South Pole.",
    details:
      "China's Chang'e 4 landed inside Von Kármán crater in 2019 using a relay satellite at Earth-Moon L2, and Chang'e 6 returned the first far-side samples in 2024. In August 2023, India's Chandrayaan-3 Vikram lander touched down at 69.37° S, confirming sulfur and other elements near the South Pole.",
    keyFacts: [
      "Chandrayaan-3 became the first mission to softly land in the high-latitude south polar region.",
      "Japan's SLIM lander demonstrated precision pinpoint landing within 100 meters in 2024.",
    ],
    missionSpecs: [
      { label: "Chang'e 4 Site", value: "Von Kármán" },
      { label: "Chandrayaan-3", value: "69.37° S" },
      { label: "Far-Side Return", value: "1.935 kg" },
    ],
    image: GENERATED_IMAGES.lunarCrater,
    imageAlt: "Orbital view of a terraced lunar impact crater and central peak",
    imageCredit: "Lunar Reconnaissance Style Orbital Archive",
  },
  {
    id: "artemis-future",
    dateLabel: "2022 – Present & Beyond",
    sortOrder: 10,
    era: "Artemis Future",
    title: "NASA Artemis Programme",
    subtitle: "Returning Humans for Sustainable Exploration",
    summary:
      "Artemis aims to return astronauts to the Moon's South Pole, build the Lunar Gateway orbital outpost, and establish sustainable surface operations as a stepping stone to Mars.",
    details:
      "Following Artemis I's uncrewed Orion test flight around the Moon in 2022, international partners including NASA, ESA, JAXA, and CSA are preparing crewed lunar flybys (Artemis II) and South Pole surface landings (Artemis III). Future infrastructure includes pressurized rovers, surface nuclear/solar power, and in-situ water utilization.",
    keyFacts: [
      "Artemis I Orion traveled 432,210 km from Earth—the farthest distance ever flown by a human-rated spacecraft.",
      "Thirteen candidate landing regions near the lunar South Pole have been identified for Artemis III.",
    ],
    missionSpecs: [
      { label: "Max Distance", value: "432,210 km" },
      { label: "Target Region", value: "South Pole" },
      { label: "Orbital Station", value: "Gateway" },
    ],
    image: GENERATED_IMAGES.artemisOrbit,
    imageAlt: "Modern crew spacecraft orbiting above the cratered Moon with Earth in distance",
    imageCredit: "Artemis Orbital Exploration Concept",
  },
];

export const DISCOVERY_TOPICS: DiscoveryTopic[] = [
  {
    id: "formation-origin",
    category: "Moon Formation & Origin",
    title: "Born from a Planetary Collision",
    shortSummary:
      "How the Giant Impact Hypothesis explains the Moon's iron-poor core, shared isotopes with Earth, and high angular momentum.",
    metrics: [
      { label: "Age", value: "4.51 Billion yrs" },
      { label: "Iron Core", value: "~20% radius" },
    ],
    deepDive:
      "Around 4.51 billion years ago, a Mars-sized body (Theia) struck the young Earth. The resulting superheated disk of vaporized silicate rock coalesced in Earth orbit. Because heavy metallic iron from both cores sank into Earth while lighter mantle material formed the disk, the Moon ended up with a much smaller iron core and lower bulk density (3.34 g/cm³) than Earth (5.51 g/cm³).",
    highlights: [
      "Oxygen isotope ratios in lunar rocks are nearly identical to Earth's mantle.",
      "The early Moon cooled through a global magma ocean 400–500 km deep.",
      "Earth's axial tilt of 23.4° is stabilized by the Moon's gravitational pull, moderating climate.",
    ],
    visualType: "origin",
  },
  {
    id: "surface-geology",
    category: "Lunar Surface & Geology",
    title: "Maria, Highlands & Regolith",
    shortSummary:
      "Two distinct geological terrains—bright ancient anorthosite highlands and dark younger basaltic plains—blanketed in pulverized regolith.",
    metrics: [
      { label: "Avg Density", value: "3.34 g/cm³" },
      { label: "Regolith Depth", value: "4 – 15 m" },
    ],
    deepDive:
      "The bright lunar highlands (terrae) represent the Moon's primordial crust, roughly 4.4 billion years old and saturated with impact craters. The dark maria are vast floodplains of dense iron- and magnesium-rich basalt that filled low basins later. Over billions of years, constant micrometeorite bombardment ground surface rocks into sharp, glassy, electrostatically charged dust called regolith.",
    highlights: [
      "Far-side crust averages ~60 km thick versus ~35–40 km on the near side.",
      "Lunar regolith grains are jagged because there is no wind or water erosion to round them.",
      "Dark maria reflect only ~7% of sunlight, while bright highlands reflect ~12–18%.",
    ],
    visualType: "geology",
  },
  {
    id: "craters-mountains",
    category: "Craters & Mountains",
    title: "Impacts Across Four Billion Years",
    shortSummary:
      "From bowl-shaped micro-craters to ringed basins and 5.5 km peaks, the Moon preserves a pristine record of Solar System bombardment.",
    metrics: [
      { label: "Craters > 1 km", value: "~1.3 Million" },
      { label: "Highest Peak", value: "Mons Huygens" },
    ],
    deepDive:
      "Without plate tectonics or weather to erase scars, the Moon is an archive of Solar System impacts. Small impacts form simple bowl-shaped craters; impacts larger than ~15–20 km collapse under gravity to form terraced walls and central rebound peaks (like Tycho and Copernicus). The tallest point on the Moon—the Selenean summit on the rim of Engel'gardt crater—rises 10.78 km above the mean lunar radius.",
    highlights: [
      "South Pole-Aitken basin is ~2,500 km wide and up to 8 km deep.",
      "Montes Apenninus tower over 5 km above Mare Imbrium.",
      "Ray craters like Tycho expose bright fresh subsurface rock that darkens over time from space weathering.",
    ],
    visualType: "craters",
  },
  {
    id: "materials-minerals",
    category: "Lunar Materials & Minerals",
    title: "Anorthosite, Ilmenite & Helium-3",
    shortSummary:
      "Lunar rocks lack hydrated clay minerals and instead preserve pristine igneous minerals, impact glasses, and solar-wind implanted volatiles.",
    metrics: [
      { label: "Oxygen in Soil", value: "~42% by mass" },
      { label: "Key Mineral", value: "Plagioclase" },
    ],
    deepDive:
      "Lunar samples contain four primary rock families: highland anorthosites (rich in calcium-aluminum plagioclase), mare basalts (pyroxene, olivine, and titanium-rich ilmenite), impact breccias fused by collisions, and KREEP rocks (enriched in potassium, rare earth elements, and phosphorus). Over eons, the solar wind has also embedded hydrogen and rare Helium-3 into top regolith grains.",
    highlights: [
      "Ilmenite (FeTiO₃) can be heated with hydrogen to extract breathable oxygen directly from Moon dust.",
      "Over 40% of lunar regolith weight consists of chemically bound oxygen.",
      "Armalcolite, tranquillityite, and pyroxferroite were three new minerals first discovered in Apollo samples.",
    ],
    visualType: "minerals",
  },
  {
    id: "gravity-atmosphere",
    category: "Gravity & Atmosphere",
    title: "One-Sixth Gravity & Ultra-Thin Exosphere",
    shortSummary:
      "With surface gravity just 16.5% of Earth's, the Moon cannot hold a dense atmosphere, leaving a near-vacuum exosphere and extreme temperatures.",
    metrics: [
      { label: "Surface Gravity", value: "1.62 m/s²" },
      { label: "Temp Swing", value: "-173 to +127 °C" },
    ],
    deepDive:
      "Because the Moon's mass is 1/81st of Earth's, its escape velocity is only 2.38 km/s. Gases escape rapidly into space, leaving only a collisionless exosphere composed of trace helium, neon, argon, and sodium atoms. Without an insulating atmosphere, sunlit equatorial ground heats to +127 °C while the 14-Earth-day lunar night plunges to -173 °C.",
    highlights: [
      "A 70 kg person on Earth weighs only ~11.6 kg worth of force on the Moon.",
      "Shadows on the Moon are razor-sharp and pitch black because there is no air to scatter light.",
      "The sky appears black even at lunar noon.",
    ],
    visualType: "gravity",
  },
  {
    id: "water-resources",
    category: "Water Ice & Lunar Resources",
    title: "Ice Vaults at the Lunar Poles",
    shortSummary:
      "Because the Moon's axis tilts only 1.54°, polar crater floors remain permanently shadowed cold traps preserving ancient water ice.",
    metrics: [
      { label: "Axial Tilt", value: "1.54°" },
      { label: "Cold Trap Temp", value: "-240 °C" },
    ],
    deepDive:
      "Unlike Earth's 23.4° tilt, the Moon stands nearly upright relative to the ecliptic plane. As a result, sunlight skims horizontally across the poles, leaving deep crater bottoms in eternal shadow while adjacent crater rims (" +
      '"peaks of eternal light"' +
      ") receive sunlight ~80–90% of the year. Water delivered by comets, asteroids, or solar-wind reactions becomes frozen in these cold traps.",
    highlights: [
      "Polar ice provides water for astronauts, oxygen for life support, and hydrogen/oxygen rocket fuel.",
      "Using local resources (ISRU) cuts launch mass from Earth dramatically.",
      "Lunar lava tubes—ancient subterranean basalt caves—could shield habitats from radiation and micrometeorites.",
    ],
    visualType: "water",
  },
  {
    id: "phases-eclipses",
    category: "Moon Phases & Eclipses",
    title: "Geometry of Sunlight & Shadow",
    shortSummary:
      "Phases result from our changing viewing angle of the Moon's sunlit half, while eclipses occur when Sun, Earth, and Moon align.",
    metrics: [
      { label: "Synodic Month", value: "29.53 days" },
      { label: "Orbit Tilt", value: "5.14°" },
    ],
    deepDive:
      "Half of the Moon is always illuminated by the Sun (except during a lunar eclipse). As the Moon orbits Earth every 29.53 days from New Moon to New Moon, we see varying fractions of its sunlit hemisphere. Because the Moon's orbit is tilted 5.14° relative to Earth's orbital plane, eclipses only happen when Full or New Moon coincides near a lunar orbital node.",
    highlights: [
      "During a total lunar eclipse, Earth's atmosphere refracts red sunlight onto the Moon—creating a 'Blood Moon'.",
      "By cosmic coincidence, the Sun is ~400x larger than the Moon and ~400x farther away, enabling total solar eclipses.",
    ],
    visualType: "phases",
  },
  {
    id: "lesser-known-facts",
    category: "Lesser-Known Lunar Mysteries",
    title: "Moonquakes, Shrinking Crust & Mascons",
    shortSummary:
      "Far from geologically dead, the Moon experiences hours-long moonquakes, shrinks as its interior cools, and harbors dense gravity anomalies.",
    metrics: [
      { label: "Shrinkage", value: "~50 m radius" },
      { label: "Orbit Drift", value: "+3.8 cm/yr" },
    ],
    deepDive:
      "Apollo seismometers detected four kinds of moonquakes—including shallow tectonic quakes reaching magnitude 5.5 that can ring the dry, rigid lunar crust for over 10 minutes. As the Moon's interior slowly cools and contracts, thrust faults (lobate scarps) buckle the surface. Meanwhile, dense buried lava plugs beneath maria ('mascons') create gravitational pull variations strong enough to perturb low-flying spacecraft orbits.",
    highlights: [
      "Earth's ocean tides transfer angular momentum to the Moon, pushing it outward 3.8 cm per year.",
      "There is no permanent 'dark side' of the Moon—the far side gets just as much sunlight as the near side.",
      "Moon dust smells faintly like spent gunpowder to Apollo astronauts when brought inside the cabin.",
    ],
    visualType: "mysteries",
  },
];

export const DID_YOU_KNOW_FACTS: string[] = [
  "Apollo astronauts reported that lunar regolith smelled like spent gunpowder once inside the Lunar Module cabin.",
  "A day on the Moon—from one sunrise to the next—lasts 29.5 Earth days (two weeks of daylight, two weeks of night).",
  "The Moon has 'mascons' (mass concentrations) under its large impact basins that tug orbiting spacecraft slightly off course.",
  "Earth's continents rise and fall by a few centimeters as 'Earth tides' in response to the Moon's gravity, just like the oceans.",
  "Because the Moon's orbit is elliptical, at perigee it appears roughly 14% larger and 30% brighter than at apogee.",
  "The Moon is the fifth-largest natural satellite in the Solar System, and the largest relative to the size of its host planet.",
  "Over 380 kilograms of Moon rocks are curated in nitrogen-filled cabinets at NASA's Johnson Space Center to prevent oxidation.",
  "Sound cannot travel across the lunar surface because there is virtually no air to carry acoustic pressure waves.",
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-crater-orbital",
    title: "Oblique View of a Complex Lunar Impact Crater",
    category: "Lunar Landscapes",
    agencyCredit: "MoonXplorer Orbital Archive · LRO Style",
    year: "2024",
    resolutionOrInstrument: "Narrow Angle Camera · Oblique 28°",
    description:
      "Low-angle solar illumination highlights terraced slump walls and a central mountain peak sculpted by crustal rebound milliseconds after impact.",
    scientificNotes:
      "Complex craters form when impact diameters exceed roughly 15–20 km on the Moon. The steep transient cavity walls collapse inward along concentric fault terraces while the compressed floor rebounds upward.",
    image: GENERATED_IMAGES.lunarCrater,
  },
  {
    id: "gal-apollo-surface",
    title: "Lunar Surface Experiment Station & Astronaut",
    category: "Astronaut Exploration",
    agencyCredit: "NASA Apollo Era Archival Visualization",
    year: "1969–1972",
    resolutionOrInstrument: "Hasselblad 500EL · 60mm Biogon",
    description:
      "An astronaut stands beside solar-powered scientific telemetry instruments on silver-gray regolith while a crescent Earth hangs in the pitch-black lunar sky.",
    scientificNotes:
      "Apollo surface experiment packages (ALSEP) operated autonomously for years after crews departed, measuring moonquakes, heat flow, magnetic fields, and solar wind composition.",
    image: GENERATED_IMAGES.apolloSurface,
  },
  {
    id: "gal-basalt-specimen",
    title: "Vesicular Mare Basalt & Highland Anorthosite Specimen",
    category: "Lunar Materials",
    agencyCredit: "Lunar Receiving Laboratory Specimen Archive",
    year: "1971",
    resolutionOrInstrument: "Macro Specimen Plate · Curated Sample",
    description:
      "Dark gas-bubble-pitted basalt formed by ancient lunar lava flows juxtaposed with bright white calcium-rich plagioclase anorthosite from the primordial crust.",
    scientificNotes:
      "Vesicles (small holes) inside lunar basalts formed as dissolved gases escaped from erupting magma into the near-vacuum of space over 3 billion years ago.",
    image: GENERATED_IMAGES.lunarRock,
  },
  {
    id: "gal-artemis-orbit",
    title: "Crewed Orion-Class Spacecraft in Lunar Orbit",
    category: "Space Missions",
    agencyCredit: "Artemis Deep Space Exploration Visualization",
    year: "2022–2026",
    resolutionOrInstrument: "External Optical Camera · Distant Retrograde Orbit",
    description:
      "A crewed exploration capsule with extended solar arrays glides above the cratered lunar limb, with Earth gleaming across 384,400 kilometers of space.",
    scientificNotes:
      "Distant retrograde orbits allow deep-space vehicles to conserve propellant while testing thermal control, navigation, and life-support systems in high-radiation cislunar space.",
    image: GENERATED_IMAGES.artemisOrbit,
  },
  {
    id: "gal-earth-moon",
    title: "Far-Side Horizon & Full Earth Conjunction",
    category: "Moon from Space",
    agencyCredit: "Deep Space Optical Archive",
    year: "2023",
    resolutionOrInstrument: "Wide-Field Framing · Cislunar Trajectory",
    description:
      "The rugged, heavily cratered lunar far side fills the foreground as Earth rises in full sunlit brilliance beyond the horizon.",
    scientificNotes:
      "Only spacecraft traveling beyond lunar orbit can capture both the Moon's battered far side and Earth's sunlit disk in a single frame, emphasizing the stark contrast between our living planet and airless companion.",
    image: GENERATED_IMAGES.earthMoon,
  },
  {
    id: "gal-surface-atlas",
    title: "Global Albedo & Topographic Cartographic Atlas",
    category: "Lunar Landscapes",
    agencyCredit: "Lunar Reconnaissance Cartographic Survey",
    year: "2021",
    resolutionOrInstrument: "Equirectangular Cylindrical Projection · 0°–360°",
    description:
      "Full-surface lunar map displaying major basaltic maria (Imbrium, Serenitatis, Tranquillitatis), Oceanus Procellarum, Copernicus, Tycho, and the South Pole-Aitken basin.",
    scientificNotes:
      "Notice the stark dichotomy between the dark volcanic maria concentrated on the left (near side) and the brighter, densely cratered highland terrain dominating the right (far side).",
    image: GENERATED_IMAGES.moonSurfaceMap,
  },
  {
    id: "gal-plate-tycho",
    title: "Plate 07: Tycho Crater Cross-Section & Ray Ejecta Profile",
    category: "Lunar Landscapes",
    agencyCredit: "MoonXplorer Geological Survey",
    year: "2025",
    resolutionOrInstrument: "Laser Altimetry Elevation Diagram",
    description:
      "Elevation profile across Tycho crater illustrating its 4.8 km depth, 1.6 km central peak, terraced slump walls, and high-albedo ray ejecta blanket.",
    scientificNotes:
      "High-velocity oblique impacts throw bright pulverized feldspar hundreds of kilometers across darker mare plains, forming bright rays visible even with binoculars.",
    svgPlate: "tycho-profile",
  },
  {
    id: "gal-plate-spectrum",
    title: "Plate 08: Regolith Elemental Composition & Oxygen Yield",
    category: "Lunar Materials",
    agencyCredit: "Lunar Petrology & ISRU Reference",
    year: "2024",
    resolutionOrInstrument: "X-Ray Fluorescence & Mass Breakdown",
    description:
      "Elemental composition breakdown of typical lunar mare and highland regolith, highlighting abundant chemically bound oxygen, silicon, iron, calcium, and titanium.",
    scientificNotes:
      "Even though the Moon lacks breathable air, over 42% of its soil by mass is oxygen bound inside silicate and oxide minerals—a prime target for future lunar propellant plants.",
    svgPlate: "anorthosite-spectrum",
  },
  {
    id: "gal-plate-trajectory",
    title: "Plate 09: Free-Return & Lunar Orbit Insertion Geometry",
    category: "Space Missions",
    agencyCredit: "Cislunar Astrodynamics Archive",
    year: "1968–2026",
    resolutionOrInstrument: "Figure-Eight Trans-Lunar Trajectory",
    description:
      "Orbital mechanics diagram showing Trans-Lunar Injection (TLI), gravitational slingshot around the Moon, and safe Earth return corridor.",
    scientificNotes:
      "Pioneered during Apollo and validated on Artemis I, free-return trajectories use the Moon's gravity to bend a spacecraft back toward Earth even if main engines fail to fire.",
    svgPlate: "luna2-trajectory",
  },
  {
    id: "gal-plate-southpole",
    title: "Plate 10: Shackleton Crater Solar Illumination & Cold Trap",
    category: "Moon from Space",
    agencyCredit: "South Polar Reconnaissance Study",
    year: "2025",
    resolutionOrInstrument: "89.9° S Polar Elevation Schematic",
    description:
      "Schematic showing 1.5° grazing sunlight skimming the rim of Shackleton Crater while plunging its 4.2 km deep interior into perpetual shadow.",
    scientificNotes:
      "This juxtaposition of near-constant solar illumination on the rim and cryogenic darkness just meters below makes the lunar South Pole prime real estate for sustained exploration.",
    svgPlate: "south-pole-illumination",
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  // BEGINNER (6)
  {
    id: "q-b1",
    difficulty: "Beginner",
    topic: "Lunar Missions",
    question: "Which mission landed the first humans on the Moon in July 1969?",
    options: ["Apollo 8", "Apollo 11", "Luna 2", "Artemis I"],
    correctIndex: 1,
    explanation:
      "Apollo 11 landed Neil Armstrong and Buzz Aldrin on Mare Tranquillitatis (the Sea of Tranquility) on July 20, 1969.",
    relatedFact:
      "Apollo 8 orbited the Moon in December 1968 without landing, while Luna 2 was an uncrewed Soviet impactor in 1959.",
  },
  {
    id: "q-b2",
    difficulty: "Beginner",
    topic: "Gravity & Physics",
    question: "Roughly how strong is gravity on the Moon compared to Earth?",
    options: [
      "About half of Earth's gravity",
      "About one-sixth of Earth's gravity",
      "Twice Earth's gravity",
      "Zero gravity everywhere",
    ],
    correctIndex: 1,
    explanation:
      "Lunar surface gravity is 1.62 m/s², roughly 16.5%—or one-sixth—of Earth's 9.81 m/s² gravity.",
    relatedFact:
      "Because lunar gravity is weaker, Apollo astronauts used a distinctive hopping gait across the dusty regolith.",
  },
  {
    id: "q-b3",
    difficulty: "Beginner",
    topic: "Lunar Surface",
    question: "What are the dark, flat plains visible on the near side of the Moon called?",
    options: ["Canyons", "Maria", "Glaciers", "Dunes"],
    correctIndex: 1,
    explanation:
      "Early astronomers called them 'maria' (Latin for seas), though they are actually vast plains of solidified dark basaltic lava.",
    relatedFact:
      "The largest lunar mare is Oceanus Procellarum (the Ocean of Storms), spanning more than 2,500 km.",
  },
  {
    id: "q-b4",
    difficulty: "Beginner",
    topic: "Moon Phases",
    question: "Approximately how long does a complete cycle of Moon phases (from New Moon to New Moon) take?",
    options: ["7 days", "14.5 days", "29.5 days", "365 days"],
    correctIndex: 2,
    explanation:
      "A synodic month—the time between identical lunar phases as viewed from Earth—takes about 29.53 days.",
    relatedFact:
      "The Moon's orbital period relative to distant stars (sidereal month) is shorter at 27.3 days because Earth also moves around the Sun.",
  },
  {
    id: "q-b5",
    difficulty: "Beginner",
    topic: "Lunar Rotation",
    question: "Why do we always see essentially the same side of the Moon from Earth?",
    options: [
      "The Moon does not spin at all",
      "The Moon rotates once in the exact time it takes to orbit Earth",
      "Sunlight never reaches the far side",
      "Earth's atmosphere blocks the other side",
    ],
    correctIndex: 1,
    explanation:
      "The Moon is tidally locked: it rotates once on its axis every 27.3 days, matching its orbital period around Earth.",
    relatedFact:
      "Thanks to slight wobbles called 'libration', observers on Earth can actually see about 59% of the Moon's surface over time.",
  },
  {
    id: "q-b6",
    difficulty: "Beginner",
    topic: "Water & Resources",
    question: "Where has frozen water ice been confirmed on the Moon?",
    options: [
      "In flowing equatorial rivers",
      "Inside permanently shadowed craters near the lunar poles",
      "Floating as clouds in the lunar sky",
      "Inside Oceanus Procellarum",
    ],
    correctIndex: 1,
    explanation:
      "Deep polar craters never receive direct sunlight, keeping temperatures below -230 °C where water ice can remain frozen for billions of years.",
    relatedFact:
      "In 2009, NASA's LCROSS mission confirmed water ice by crashing a spacecraft stage into Cabeus crater and analyzing the plume.",
  },

  // INTERMEDIATE (6)
  {
    id: "q-i1",
    difficulty: "Intermediate",
    topic: "Moon Formation",
    question: "According to the Giant Impact Hypothesis, what collided with the proto-Earth to form the Moon?",
    options: [
      "A rogue comet from the Oort Cloud",
      "A Mars-sized protoplanet named Theia",
      "A captured asteroid from the Kuiper Belt",
      "A fragment ejected from Jupiter",
    ],
    correctIndex: 1,
    explanation:
      "The Giant Impact Hypothesis proposes that a Mars-sized protoplanet called Theia struck the young Earth ~4.51 billion years ago, ejecting debris that formed the Moon.",
    relatedFact:
      "Apollo rock isotope measurements match Earth's mantle closely, strongly supporting this impact origin.",
  },
  {
    id: "q-i2",
    difficulty: "Intermediate",
    topic: "Robotic Exploration",
    question: "Which spacecraft became the first human-made object to reach the lunar surface in September 1959?",
    options: ["Ranger 7", "Surveyor 1", "Luna 2", "Apollo 10"],
    correctIndex: 2,
    explanation:
      "The Soviet Luna 2 probe impacted the Moon near Mare Imbrium on September 13, 1959, marking humanity's first physical contact with another celestial body.",
    relatedFact:
      "Luna 2 also measured the solar wind and confirmed the Moon lacks a strong global magnetic dipole.",
  },
  {
    id: "q-i3",
    difficulty: "Intermediate",
    topic: "Geology & Minerals",
    question: "Which pale calcium-aluminum silicate rock makes up most of the ancient bright lunar highlands?",
    options: ["Obsidian", "Anorthosite", "Limestone", "Granite"],
    correctIndex: 1,
    explanation:
      "As the early lunar magma ocean cooled, low-density plagioclase crystals floated to the top, solidifying into bright highland anorthosite crust.",
    relatedFact:
      "Apollo 15 astronauts found a pristine 4.1-billion-year-old piece of this crust called the 'Genesis Rock'.",
  },
  {
    id: "q-i4",
    difficulty: "Intermediate",
    topic: "Lunar Orbital Drift",
    question: "How is the average distance between Earth and the Moon changing today?",
    options: [
      "It is shrinking by 2 meters per year",
      "It remains completely fixed",
      "It is increasing by about 3.8 centimeters per year",
      "It doubles every century",
    ],
    correctIndex: 2,
    explanation:
      "Laser measurements off Apollo retroreflectors show the Moon spirals outward by roughly 3.8 cm per year due to tidal energy transfer from Earth's rotation.",
    relatedFact:
      "At the same time, Earth's rotation slowly lengthens our day by about 1.7 milliseconds per century.",
  },
  {
    id: "q-i5",
    difficulty: "Intermediate",
    topic: "Surface Dust",
    question: "Why is lunar regolith much sharper and more abrasive than beach sand on Earth?",
    options: [
      "Lunar dust is made of frozen acid crystals",
      "There is no wind or liquid water erosion to round the fractured rock grains",
      "Astronaut boots crush it into needles",
      "Extreme gravity flattens each grain",
    ],
    correctIndex: 1,
    explanation:
      "Regolith forms through relentless meteorite shattering in a vacuum; without wind or water weathering, microscopic shards stay razor-sharp.",
    relatedFact:
      "Managing abrasive, electrostatically clinging dust is one of the primary engineering challenges for Artemis spacesuits.",
  },
  {
    id: "q-i6",
    difficulty: "Intermediate",
    topic: "Craters & Features",
    question: "Which prominent young crater in the southern highlands is famous for bright ejecta rays spanning over 1,500 km?",
    options: ["Tycho", "Aristarchus", "Plato", "Grimaldi"],
    correctIndex: 0,
    explanation:
      "Tycho Crater (~108 million years old) is surrounded by dazzling white rays of freshly excavated highland rock visible even to the naked eye during Full Moon.",
    relatedFact:
      "Tycho is 85 km wide and features a central peak rising 1.6 km above the crater floor.",
  },

  // ADVANCED (6)
  {
    id: "q-a1",
    difficulty: "Advanced",
    topic: "Geochemistry & ISRU",
    question: "Which lunar mare mineral (FeTiO₃) is considered a prime candidate for extracting breathable oxygen on future Moon bases?",
    options: ["Calcite", "Ilmenite", "Halite", "Bauxite"],
    correctIndex: 1,
    explanation:
      "Ilmenite (iron titanium oxide) reacts with hydrogen at high temperatures (~900 °C) to yield iron, titanium dioxide, and water vapor that can be split into oxygen.",
    relatedFact:
      "Mare Tranquillitatis—where Apollo 11 landed—has some of the highest titanium-rich ilmenite concentrations on the Moon.",
  },
  {
    id: "q-a2",
    difficulty: "Advanced",
    topic: "Lunar Interior",
    question: "What causes 'mascons' (mass concentrations) detected by lunar orbiting spacecraft?",
    options: [
      "Hollow ice caverns beneath the equator",
      "Dense mantle uplift and thick basalt plugs beneath large impact basins",
      "Metallic spacecraft wreckage",
      "Strong equatorial magnetic poles",
    ],
    correctIndex: 1,
    explanation:
      "GRAIL gravity mapping showed mascons arise where massive impacts excavated the crust and dense mantle material rose upward, topped by dense mare basalt.",
    relatedFact:
      "Mascons tug low-altitude lunar satellites out of stable orbits unless orbit altitudes or station-keeping maneuvers compensate.",
  },
  {
    id: "q-a3",
    difficulty: "Advanced",
    topic: "Lunar Geography",
    question: "Approximately how wide is the South Pole-Aitken basin on the lunar far side?",
    options: ["320 km", "850 km", "2,500 km", "5,400 km"],
    correctIndex: 2,
    explanation:
      "Stretching roughly 2,500 km in diameter and up to 8 km deep, the South Pole-Aitken basin is the Moon's largest and oldest recognized impact structure.",
    relatedFact:
      "China's Chang'e 4 and Chang'e 6 missions both targeted sites inside this basin to study exposed deep crustal and mantle material.",
  },
  {
    id: "q-a4",
    difficulty: "Advanced",
    topic: "Lunar Geochemistry",
    question: "What does the lunar geological acronym 'KREEP' stand for?",
    options: [
      "Kinetic Regolith Energy Extraction Protocol",
      "Potassium (K), Rare Earth Elements (REE), and Phosphorus (P)",
      "Keplerian Retrograde Elliptical Ejection Plane",
      "Krypton, Radium, Europium, and Plutonium",
    ],
    correctIndex: 1,
    explanation:
      "KREEP rocks represent the final residual melt of the ancient lunar magma ocean, enriched in incompatible elements: Potassium (K), Rare Earth Elements, and Phosphorus.",
    relatedFact:
      "Heat-producing radioactive elements like thorium and uranium concentrated with KREEP beneath Oceanus Procellarum prolonged volcanic activity there.",
  },
  {
    id: "q-a5",
    difficulty: "Advanced",
    topic: "Polar Lighting",
    question: "Why do 'peaks of eternal light' exist along crater rims near the lunar poles?",
    options: [
      "Bioluminescent minerals glow continuously",
      "The Moon's rotational axis tilts only 1.54° relative to the ecliptic plane",
      "Earth reflects continuous noon light onto the poles",
      "Geothermal lava vents heat the rims",
    ],
    correctIndex: 1,
    explanation:
      "With a tiny 1.54° axial tilt, the Sun hovers permanently near the polar horizon—illuminating elevated rim peaks up to 80–90% of the year while crater floors stay dark.",
    relatedFact:
      "By contrast, Earth's 23.4° axial tilt produces months of complete polar night during winter.",
  },
  {
    id: "q-a6",
    difficulty: "Advanced",
    topic: "Modern Missions",
    question: "Which 2023 mission became the first spacecraft to achieve a soft landing in the Moon's high-latitude south polar region?",
    options: ["Luna 25", "Chandrayaan-3", "Hakuto-R M1", "Surveyor 7"],
    correctIndex: 1,
    explanation:
      "India's ISRO Chandrayaan-3 Vikram lander touched down safely at 69.37° S on August 23, 2023, deploying the Pragyan rover.",
    relatedFact:
      "Pragyan's Laser-Induced Breakdown Spectrometer confirmed the presence of sulfur, aluminum, calcium, and iron near the South Pole.",
  },
];

export const MISSION_CHALLENGE_STAGES: MissionStage[] = [
  {
    id: "stage-1",
    stageNumber: 1,
    phaseName: "Trans-Lunar Trajectory",
    altitudeOrContext: "384,400 km Transit · Navigation Check",
    scenario:
      "Your crewed spacecraft is departing Earth orbit toward the Moon. Flight controllers must select an orbital trajectory that preserves crew safety even if the main service engine fails to fire at the Moon.",
    choices: [
      {
        label: "Enter a Free-Return Trajectory looping around the Moon",
        isCorrect: true,
        outcome:
          "Confirmed. The Moon's gravity naturally bends a free-return trajectory back toward Earth's reentry corridor without requiring an engine burn.",
      },
      {
        label: "Fire a direct vertical burn straight at the lunar center",
        isCorrect: false,
        outcome:
          "Course hazard: A direct impact trajectory leaves no passive return path if propulsion fails. Re-routing onto a free-return arc.",
      },
      {
        label: "Orbit at 40 km above Earth for six weeks before accelerating",
        isCorrect: false,
        outcome:
          "Inefficient: Prolonged low-Earth parking wastes consumables and misses the lunar launch window. Switching to free-return.",
      },
    ],
  },
  {
    id: "stage-2",
    stageNumber: 2,
    phaseName: "Target Site Selection",
    altitudeOrContext: "Lunar Orbit · 100 km Altitude",
    scenario:
      "Mission science objectives require harvesting water ice for life-support oxygen while keeping solar arrays charged for 85% of the lunar cycle. Which region do you target?",
    choices: [
      {
        label: "The center of Mare Tranquillitatis near the equator",
        isCorrect: false,
        outcome:
          "Insufficient water ice: Equatorial maria experience 14-day +127 °C sunlight, vaporizing surface water ice long ago.",
      },
      {
        label: "An elevated crater rim bordering Shackleton Crater at the South Pole",
        isCorrect: true,
        outcome:
          "Optimal selection. Rim peaks receive nearly continuous grazing sunlight for solar power, overlooking shadowed cold traps holding water ice.",
      },
      {
        label: "The summit of Mons Huygens in the Apennine range",
        isCorrect: false,
        outcome:
          "Steep landing terrain and no permanent cold traps nearby. Diverting lander target to the South Pole.",
      },
    ],
  },
  {
    id: "stage-3",
    stageNumber: 3,
    phaseName: "Powered Descent Guidance",
    altitudeOrContext: "150 m Above Surface · Hazard Avoidance",
    scenario:
      "During final descent, optical terrain sensors detect a field of 3-meter boulders directly inside your planned landing ellipse, similar to Apollo 11's final approach.",
    choices: [
      {
        label: "Shut down engines immediately and free-fall the last 150 m",
        isCorrect: false,
        outcome:
          "Unsafe impact velocity: Even under 1/6th lunar gravity, dropping 150 m hits at ~22 m/s and damages landing struts.",
      },
      {
        label: "Pitch forward slightly to hover-translate horizontally to smooth regolith",
        isCorrect: true,
        outcome:
          "Smooth touchdown achieved! Using horizontal translation clears the boulder field while maintaining controlled vertical descent.",
      },
      {
        label: "Deploy atmospheric parachutes for aerodynamic braking",
        isCorrect: false,
        outcome:
          "Ineffective: The Moon has virtually no atmosphere (only a trace exosphere), so parachutes cannot generate drag.",
      },
    ],
  },
  {
    id: "stage-4",
    stageNumber: 4,
    phaseName: "Extravehicular Geology",
    altitudeOrContext: "Surface EVA · Sample Return Priority",
    scenario:
      "Your rover team finds two rock types: a bright white coarse-grained rock from the crater rim and a dark vesicular rock from a nearby basin floor. Which sample best represents the Moon's primordial original crust?",
    choices: [
      {
        label: "The bright white plagioclase-rich anorthosite",
        isCorrect: true,
        outcome:
          "Correct! Anorthosite crystallized at the top of the early lunar magma ocean ~4.4 billion years ago, forming the primordial crust.",
      },
      {
        label: "The dark iron-rich mare basalt",
        isCorrect: false,
        outcome:
          "Mare basalt formed hundreds of millions of years later from mantle lava flooding; anorthosite preserves the original crust.",
      },
      {
        label: "A chunk of frozen carbon dioxide frost",
        isCorrect: false,
        outcome:
          "Dry ice cannot survive on sunlit crater rims. Bright anorthosite is the primordial crustal record.",
      },
    ],
  },
  {
    id: "stage-5",
    stageNumber: 5,
    phaseName: "Dust & Thermal Protection",
    altitudeOrContext: "Habitat Airlock · Operations Check",
    scenario:
      "After EVA, fine electrostatic lunar regolith clings to spacesuit joints. Why must the crew remove this dust before entering the pressurized living module?",
    choices: [
      {
        label: "Because lunar dust dissolves rapidly in oxygen",
        isCorrect: false,
        outcome:
          "Incorrect—regolith does not dissolve in oxygen; its hazard comes from mechanical abrasion and respiratory irritation.",
      },
      {
        label: "Because unweathered microscopic glass shards abrade seals and irritate lungs",
        isCorrect: true,
        outcome:
          "Mission complete! Unweathered regolith has razor-sharp edges and electrostatic charge; isolating it preserves seals and crew health.",
      },
      {
        label: "Because lunar dust evaporates into toxic helium gas at room temperature",
        isCorrect: false,
        outcome:
          "Silicate dust remains solid at room temperature, though its sharp glass edges wear down seals and harm lungs if inhaled.",
      },
    ],
  },
];

export const MEMORY_GAME_PAIRS: MemoryCardData[] = [
  {
    pairId: "apollo11",
    title: "Apollo 11",
    detail: "First crewed Moon landing on Mare Tranquillitatis (1969)",
  },
  {
    pairId: "tycho",
    title: "Tycho Crater",
    detail: "Young 85 km crater famed for 1,500 km bright ejecta rays",
  },
  {
    pairId: "ilmenite",
    title: "Ilmenite",
    detail: "Titanium-iron oxide mineral targeted for lunar oxygen extraction",
  },
  {
    pairId: "theia",
    title: "Theia",
    detail: "Mars-sized protoplanet whose collision formed the Moon",
  },
  {
    pairId: "shackleton",
    title: "Shackleton Crater",
    detail: "South Pole cold trap holding water ice in eternal darkness",
  },
  {
    pairId: "luna2",
    title: "Luna 2",
    detail: "First human-made spacecraft to reach the Moon (1959)",
  },
];

export const FEATURE_IDENTIFICATION_ITEMS: FeatureIdentificationItem[] = [
  {
    id: "feat-1",
    prompt: "Identify the prominent geological feature shown in this orbital photograph.",
    image: GENERATED_IMAGES.lunarCrater,
    options: [
      "Complex impact crater with terraced walls and central peak",
      "Basaltic lava ocean floor without elevation relief",
      "Polar water ice glacier",
      "Subsurface lunar lava tube ceiling",
    ],
    correctIndex: 0,
    explanation:
      "Large lunar impacts produce terraced walls from inward rim collapse and a central peak formed by elastic crustal rebound.",
  },
  {
    id: "feat-2",
    prompt: "Examine this specimen plate. Which pair of authentic lunar rock types is displayed?",
    image: GENERATED_IMAGES.lunarRock,
    options: [
      "Sandstone and fossilized limestone",
      "Vesicular mare basalt and highland anorthosite",
      "Volcanic pumice and terrestrial granite",
      "Frozen methane and iron meteorite",
    ],
    correctIndex: 1,
    explanation:
      "The dark pitted side is vesicular basalt from ancient mare lava flows; the bright crystalline side is highland plagioclase anorthosite.",
  },
  {
    id: "feat-3",
    prompt: "Which Apollo-era scientific milestone is illustrated by this surface photograph?",
    image: GENERATED_IMAGES.apolloSurface,
    options: [
      "Deployment of surface science telemetry experiments on lunar regolith",
      "Deep-ocean submersible calibration",
      "Mars rover parachute landing",
      "Solar probe flyby inside Mercury's orbit",
    ],
    correctIndex: 0,
    explanation:
      "Crewed missions deployed solar- and nuclear-powered experiment stations (ALSEP) directly on the lunar regolith to transmit data back to Earth.",
  },
  {
    id: "feat-4",
    prompt: "Look at the dark smooth region vs. bright cratered terrain on the lunar map. Why are the dark maria mostly on one side?",
    image: GENERATED_IMAGES.moonSurfaceMap,
    options: [
      "The near-side crust is thinner, allowing ancient magma to flood basins more easily",
      "Earth's oceans splashed onto the near side during formation",
      "Meteorites only strike the far side of the Moon",
      "Solar wind burned the near side dark",
    ],
    correctIndex: 0,
    explanation:
      "The Moon's near-side crust is significantly thinner than its far-side crust, enabling dense basaltic magma to erupt and fill giant impact basins.",
  },
];

export const LEARNING_PATHS: LearningPath[] = [
  {
    id: "beginner",
    level: "Beginner",
    title: "Discover the Moon",
    description:
      "Start with the story of the Moon's dramatic birth, explore its surface features in the museum gallery, and test your foundational knowledge.",
    steps: [
      { id: "b-1", label: "Explore the Lunar Timeline", targetSection: "timeline", checkType: "section" },
      { id: "b-2", label: "Read 3 Lunar Facts in Discoveries", targetSection: "discoveries", checkType: "facts" },
      { id: "b-3", label: "Tour the Lunar Gallery", targetSection: "gallery", checkType: "section" },
      { id: "b-4", label: "Complete the Beginner Quiz", targetSection: "quiz", checkType: "quiz", targetValue: "Beginner" },
    ],
  },
  {
    id: "intermediate",
    level: "Intermediate",
    title: "Understand Lunar Science",
    description:
      "Dive into lunar geology, gravity, regolith chemistry, and water ice, then reinforce your understanding with interactive games and LUNA.",
    steps: [
      { id: "i-1", label: "Examine Discoveries & Phase Geometry", targetSection: "discoveries", checkType: "section" },
      { id: "i-2", label: "Complete Lunar Memory Match", targetSection: "quiz", checkType: "game", targetValue: "memory" },
      { id: "i-3", label: "Ask LUNA a Scientific Question", targetSection: "assistant", checkType: "assistant" },
      { id: "i-4", label: "Pass the Intermediate Quiz", targetSection: "quiz", checkType: "quiz", targetValue: "Intermediate" },
    ],
  },
  {
    id: "advanced",
    level: "Advanced",
    title: "Explore Lunar Missions & Research",
    description:
      "Master cislunar astrodynamics, KREEP geochemistry, South Pole illumination, and lead a simulated lunar landing mission.",
    steps: [
      { id: "a-1", label: "Inspect Deep Timeline Briefings", targetSection: "timeline", checkType: "section" },
      { id: "a-2", label: "Complete the Moon Mission Challenge", targetSection: "quiz", checkType: "game", targetValue: "mission" },
      { id: "a-3", label: "Master Identify the Lunar Feature", targetSection: "quiz", checkType: "game", targetValue: "identify" },
      { id: "a-4", label: "Conquer the Advanced Quiz", targetSection: "quiz", checkType: "quiz", targetValue: "Advanced" },
    ],
  },
];

export const ACHIEVEMENT_BADGES: AchievementBadge[] = [
  {
    id: "first-orbit",
    title: "First Orbit",
    description: "Visited at least three core MoonXplorer sections.",
    criteriaLabel: "Visit 3 sections",
  },
  {
    id: "historian",
    title: "Lunar Historian",
    description: "Opened and inspected 4+ milestones in the Lunar Timeline.",
    criteriaLabel: "Explore 4 timeline events",
  },
  {
    id: "fact-seeker",
    title: "Curiosity Spark",
    description: "Explored 5 or more lunar facts in the Discoveries module.",
    criteriaLabel: "View 5 lunar facts",
  },
  {
    id: "quiz-cadet",
    title: "Lunar Cadet",
    description: "Completed your first MoonXplorer knowledge quiz.",
    criteriaLabel: "Finish 1 quiz",
  },
  {
    id: "sharp-mind",
    title: "Astrophysics Scholar",
    description: "Achieved 80% or higher accuracy on any quiz difficulty.",
    criteriaLabel: "Score 80%+ on a quiz",
  },
  {
    id: "mission-commander",
    title: "Mission Commander",
    description: "Completed the simulated Moon Mission Challenge.",
    criteriaLabel: "Finish Mission Challenge",
  },
  {
    id: "game-master",
    title: "Surface Specialist",
    description: "Completed all three interactive lunar mini-games.",
    criteriaLabel: "Finish all 3 mini-games",
  },
  {
    id: "luna-conversationalist",
    title: "LUNA Explorer",
    description: "Started a dialogue with LUNA, your AI lunar assistant.",
    criteriaLabel: "Ask LUNA 1+ question",
  },
];

export const SUGGESTED_ASSISTANT_QUESTIONS: string[] = [
  "How was the Moon formed?",
  "Why does the Moon have craters?",
  "Has anyone discovered water on the Moon?",
  "What was the Apollo 11 mission?",
  "What is the Artemis programme?",
  "Could humans live on the Moon?",
  "What is the Moon made of?",
];
