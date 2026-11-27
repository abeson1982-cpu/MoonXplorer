export type SectionId =
  | "home"
  | "timeline"
  | "discoveries"
  | "gallery"
  | "quiz"
  | "assistant"
  | "progress";

export interface LunarLandmark {
  id: string;
  name: string;
  coordinates: string;
  lat: number;
  lon: number;
  category: string;
  diameterOrHeight: string;
  summary: string;
}

export interface TimelineEvent {
  id: string;
  dateLabel: string;
  sortOrder: number;
  era: "Origin" | "Robotic Dawn" | "Apollo Era" | "Modern Discovery" | "Artemis Future";
  title: string;
  subtitle: string;
  summary: string;
  details: string;
  keyFacts: string[];
  missionSpecs: { label: string; value: string }[];
  image?: string;
  imageAlt?: string;
  imageCredit?: string;
  svgVisual?: "theia" | "maria" | "galileo" | "luna2" | "waterice";
}

export interface DiscoveryTopic {
  id: string;
  category: string;
  title: string;
  shortSummary: string;
  metrics: { label: string; value: string }[];
  deepDive: string;
  highlights: string[];
  visualType: "origin" | "geology" | "craters" | "minerals" | "gravity" | "water" | "phases" | "mysteries";
}

export interface GalleryItem {
  id: string;
  title: string;
  category:
    | "Lunar Landscapes"
    | "Lunar Materials"
    | "Space Missions"
    | "Astronaut Exploration"
    | "Moon from Space";
  agencyCredit: string;
  year: string;
  resolutionOrInstrument: string;
  description: string;
  scientificNotes: string;
  image?: string;
  svgPlate?: "tycho-profile" | "anorthosite-spectrum" | "luna2-trajectory" | "south-pole-illumination" | "earth-moon-scale";
}

export type QuizDifficulty = "Beginner" | "Intermediate" | "Advanced";

export interface QuizQuestion {
  id: string;
  difficulty: QuizDifficulty;
  topic: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  relatedFact: string;
}

export interface MissionStage {
  id: string;
  stageNumber: number;
  phaseName: string;
  altitudeOrContext: string;
  scenario: string;
  choices: {
    label: string;
    isCorrect: boolean;
    outcome: string;
  }[];
}

export interface MemoryCardData {
  pairId: string;
  title: string;
  detail: string;
}

export interface FeatureIdentificationItem {
  id: string;
  prompt: string;
  image?: string;
  svgHint?: "tycho" | "maria" | "regolith" | "crescent";
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface LearningPath {
  id: "beginner" | "intermediate" | "advanced";
  level: string;
  title: string;
  description: string;
  steps: {
    id: string;
    label: string;
    targetSection: SectionId;
    checkType: "section" | "quiz" | "game" | "assistant" | "facts";
    targetValue?: string;
  }[];
}

export interface AchievementBadge {
  id: string;
  title: string;
  description: string;
  criteriaLabel: string;
}

export interface UserProgress {
  visitedSections: SectionId[];
  timelineExploredIds: string[];
  factsViewedCount: number;
  quizAttempts: {
    difficulty: QuizDifficulty;
    score: number;
    total: number;
    timestamp: number;
  }[];
  completedGames: string[];
  assistantQuestionsCount: number;
  selectedPathId: "beginner" | "intermediate" | "advanced";
}
