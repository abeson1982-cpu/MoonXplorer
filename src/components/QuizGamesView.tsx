import React, { useEffect, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  HelpCircle,
  Layers,
  Rocket,
  RotateCcw,
  XCircle,
} from "lucide-react";
import {
  FEATURE_IDENTIFICATION_ITEMS,
  MEMORY_GAME_PAIRS,
  MISSION_CHALLENGE_STAGES,
  QUIZ_QUESTIONS,
} from "../data/lunarData";
import type { QuizDifficulty, SectionId } from "../types";
import { ResilientImage } from "./ScientificVisuals";

interface QuizGamesViewProps {
  completedGames: string[];
  onRecordQuiz: (difficulty: QuizDifficulty, score: number, total: number) => void;
  onCompleteGame: (gameId: string) => void;
  onNavigate?: (section: SectionId) => void;
}

type ModeTab = "quiz" | "mission" | "memory" | "identify";

interface MemoryTile {
  uid: string;
  pairId: string;
  kind: "title" | "detail";
  text: string;
}

function buildShuffledMemoryDeck(): MemoryTile[] {
  const tiles: MemoryTile[] = [];
  for (const pair of MEMORY_GAME_PAIRS) {
    tiles.push({
      uid: `${pair.pairId}-title`,
      pairId: pair.pairId,
      kind: "title",
      text: pair.title,
    });
    tiles.push({
      uid: `${pair.pairId}-detail`,
      pairId: pair.pairId,
      kind: "detail",
      text: pair.detail,
    });
  }
  for (let i = tiles.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [tiles[i], tiles[j]] = [tiles[j], tiles[i]];
  }
  return tiles;
}

const LunarFlightProgress: React.FC<{ progress: number; label: string }> = ({
  progress,
  label,
}) => {
  const clamped = Math.max(0, Math.min(1, progress));
  const craftX = 36 + clamped * 228;
  const craftY = 26 - Math.sin(clamped * Math.PI) * 14;

  return (
    <div className="rounded-2xl bg-slate-900 px-4 py-2.5 border border-slate-800">
      <svg viewBox="0 0 300 36" className="w-full h-9" aria-label={label}>
        <circle cx="24" cy="24" r="8" fill="#2563eb" stroke="#93c5fd" strokeWidth="1" />
        <circle cx="276" cy="24" r="7" fill="#e2e8f0" stroke="#ffffff" strokeWidth="1" />
        <path
          d="M 32,24 Q 150,2 268,24"
          fill="none"
          stroke="rgba(125,211,252,0.35)"
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />
        <circle cx={craftX} cy={craftY} r="4.5" fill="#38bdf8" />
        <circle cx={craftX} cy={craftY} r="8" fill="none" stroke="#7dd3fc" strokeOpacity="0.45" />
      </svg>
    </div>
  );
};

export const QuizGamesView: React.FC<QuizGamesViewProps> = ({
  completedGames,
  onRecordQuiz,
  onCompleteGame,
  onNavigate,
}) => {
  const [activeTab, setActiveTab] = useState<ModeTab>("quiz");

  // --- QUIZ STATE ---
  const [difficulty, setDifficulty] = useState<QuizDifficulty>("Beginner");
  const [qIndex, setQIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [quizScore, setQuizScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  const activeQuestions = QUIZ_QUESTIONS.filter(
    (q) => q.difficulty === difficulty
  );
  const currentQuestion = activeQuestions[qIndex];

  const handleSelectDifficulty = (diff: QuizDifficulty) => {
    setDifficulty(diff);
    setQIndex(0);
    setSelectedOption(null);
    setQuizScore(0);
    setQuizFinished(false);
  };

  const handleAnswerQuiz = (optionIdx: number) => {
    if (selectedOption !== null) return;
    setSelectedOption(optionIdx);
    if (optionIdx === currentQuestion.correctIndex) {
      setQuizScore((prev) => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    if (qIndex + 1 < activeQuestions.length) {
      setQIndex((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      setQuizFinished(true);
      onRecordQuiz(difficulty, quizScore, activeQuestions.length);
    }
  };

  const restartQuiz = () => {
    setQIndex(0);
    setSelectedOption(null);
    setQuizScore(0);
    setQuizFinished(false);
  };

  // --- MISSION CHALLENGE GAME STATE ---
  const [missionStageIdx, setMissionStageIdx] = useState(0);
  const [missionChoiceIdx, setMissionChoiceIdx] = useState<number | null>(null);
  const [missionCorrectCount, setMissionCorrectCount] = useState(0);
  const [missionFinished, setMissionFinished] = useState(false);

  const currentMissionStage = MISSION_CHALLENGE_STAGES[missionStageIdx];

  const handleMissionPick = (idx: number) => {
    if (missionChoiceIdx !== null) return;
    setMissionChoiceIdx(idx);
    if (currentMissionStage.choices[idx].isCorrect) {
      setMissionCorrectCount((prev) => prev + 1);
    }
  };

  const handleNextMissionStage = () => {
    if (missionStageIdx + 1 < MISSION_CHALLENGE_STAGES.length) {
      setMissionStageIdx((prev) => prev + 1);
      setMissionChoiceIdx(null);
    } else {
      setMissionFinished(true);
      onCompleteGame("mission");
    }
  };

  const resetMission = () => {
    setMissionStageIdx(0);
    setMissionChoiceIdx(null);
    setMissionCorrectCount(0);
    setMissionFinished(false);
  };

  // --- MEMORY MATCH GAME STATE ---
  const [deck, setDeck] = useState<MemoryTile[]>(() => buildShuffledMemoryDeck());
  const [flippedUids, setFlippedUids] = useState<string[]>([]);
  const [matchedPairIds, setMatchedPairIds] = useState<string[]>([]);
  const [movesCount, setMovesCount] = useState(0);
  const [isCheckingMatch, setIsCheckingMatch] = useState(false);

  const handleFlipCard = (tile: MemoryTile) => {
    if (
      isCheckingMatch ||
      flippedUids.includes(tile.uid) ||
      matchedPairIds.includes(tile.pairId)
    ) {
      return;
    }

    const nextFlipped = [...flippedUids, tile.uid];
    setFlippedUids(nextFlipped);

    if (nextFlipped.length === 2) {
      setMovesCount((prev) => prev + 1);
      setIsCheckingMatch(true);
      const firstTile = deck.find((t) => t.uid === nextFlipped[0]);
      const secondTile = tile;

      if (firstTile && firstTile.pairId === secondTile.pairId) {
        const nextMatched = [...matchedPairIds, secondTile.pairId];
        setMatchedPairIds(nextMatched);
        setFlippedUids([]);
        setIsCheckingMatch(false);
        if (nextMatched.length === MEMORY_GAME_PAIRS.length) {
          onCompleteGame("memory");
        }
      } else {
        setTimeout(() => {
          setFlippedUids([]);
          setIsCheckingMatch(false);
        }, 900);
      }
    }
  };

  const resetMemoryGame = () => {
    setDeck(buildShuffledMemoryDeck());
    setFlippedUids([]);
    setMatchedPairIds([]);
    setMovesCount(0);
    setIsCheckingMatch(false);
  };

  // --- IDENTIFY FEATURE GAME STATE ---
  const [identIdx, setIdentIdx] = useState(0);
  const [identSelected, setIdentSelected] = useState<number | null>(null);
  const [identScore, setIdentScore] = useState(0);
  const [identFinished, setIdentFinished] = useState(false);

  const currentIdentItem = FEATURE_IDENTIFICATION_ITEMS[identIdx];

  const handleIdentSelect = (idx: number) => {
    if (identSelected !== null) return;
    setIdentSelected(idx);
    if (idx === currentIdentItem.correctIndex) {
      setIdentScore((prev) => prev + 1);
    }
  };

  const handleIdentNext = () => {
    if (identIdx + 1 < FEATURE_IDENTIFICATION_ITEMS.length) {
      setIdentIdx((prev) => prev + 1);
      setIdentSelected(null);
    } else {
      setIdentFinished(true);
      onCompleteGame("identify");
    }
  };

  const resetIdentGame = () => {
    setIdentIdx(0);
    setIdentSelected(null);
    setIdentScore(0);
    setIdentFinished(false);
  };

  useEffect(() => {
    if (matchedPairIds.length === MEMORY_GAME_PAIRS.length) {
      onCompleteGame("memory");
    }
  }, [matchedPairIds.length, onCompleteGame]);

  return (
    <div className="relative z-10">
      {/* Dark Celestial Challenge Masthead */}
      <section className="planetarium-night border-b border-sky-200/15 py-12 sm:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="space-y-3 max-w-3xl">
            <div className="text-xs font-mono-tabular uppercase tracking-widest text-sky-300">
              Wing 04 · Interactive Assessment &amp; Mini-Games
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-bold lunar-text-gradient [text-wrap:balance]">
              Lunar Quiz &amp; Interactive Games
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Test your mastery across three quiz difficulty tiers, command a simulated
              polar landing mission, pair lunar concepts, and identify orbital imagery.
            </p>
          </div>

          {/* Mode Switcher Tabs */}
          <div
            role="tablist"
            aria-label="Quiz and games selector"
            className="flex flex-wrap gap-2.5 pt-2"
          >
            {[
              { id: "quiz" as const, label: "Multiple-Choice Quiz", icon: HelpCircle },
              {
                id: "mission" as const,
                label: `Moon Mission Challenge${completedGames.includes("mission") ? " · Done" : ""}`,
                icon: Rocket,
              },
              {
                id: "memory" as const,
                label: `Lunar Memory Match${completedGames.includes("memory") ? " · Done" : ""}`,
                icon: Layers,
              },
              {
                id: "identify" as const,
                label: `Identify the Feature${completedGames.includes("identify") ? " · Done" : ""}`,
                icon: Compass,
              },
            ].map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-medium rounded-xl transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? "bg-sky-300 text-slate-950 font-semibold shadow-sm"
                      : "bg-white/[0.06] text-slate-200 border border-sky-200/20 hover:border-sky-300/45 hover:text-white"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Light Pearl-Moonlight Playful Game Arena */}
      <section className="lunar-daylight py-12 sm:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* TAB 1: MULTIPLE-CHOICE QUIZ */}
          {activeTab === "quiz" && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 museum-plate-light rounded-2xl p-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs text-slate-500 font-medium mr-1">
                    Difficulty:
                  </span>
                  {(["Beginner", "Intermediate", "Advanced"] as QuizDifficulty[]).map(
                    (diff) => (
                      <button
                        key={diff}
                        type="button"
                        onClick={() => handleSelectDifficulty(diff)}
                        className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                          difficulty === diff
                            ? "bg-slate-900 text-white font-semibold"
                            : "text-slate-700 border border-slate-300 bg-white hover:border-sky-600"
                        }`}
                      >
                        {diff}
                      </button>
                    )
                  )}
                </div>

                <div className="flex items-center gap-6 text-xs font-mono-tabular">
                  <span className="text-slate-600">
                    Question:{" "}
                    <strong className="text-slate-900">
                      {Math.min(qIndex + 1, activeQuestions.length)} /{" "}
                      {activeQuestions.length}
                    </strong>
                  </span>
                  <span className="text-slate-600">
                    Score:{" "}
                    <strong className="text-sky-700">{quizScore}</strong>
                  </span>
                </div>
              </div>

              {!quizFinished && currentQuestion ? (
                <div className="museum-plate-ice rounded-3xl p-6 sm:p-8 space-y-6">
                  <LunarFlightProgress
                    progress={
                      (qIndex + (selectedOption !== null ? 1 : 0)) /
                      activeQuestions.length
                    }
                    label="Earth to Moon quiz progress"
                  />

                  <div className="space-y-2">
                    <div className="text-xs font-mono-tabular text-sky-700 font-semibold">
                      {difficulty} · {currentQuestion.topic}
                    </div>
                    <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 leading-snug">
                      {currentQuestion.question}
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 gap-3">
                    {currentQuestion.options.map((opt, idx) => {
                      const isAnswered = selectedOption !== null;
                      const isCorrect = idx === currentQuestion.correctIndex;
                      const isPicked = idx === selectedOption;

                      let buttonClasses =
                        "border-slate-200 bg-white text-slate-800 hover:border-sky-600 hover:bg-sky-50/70";
                      if (isAnswered) {
                        if (isCorrect) {
                          buttonClasses =
                            "border-emerald-600 bg-emerald-50 text-emerald-950 font-medium";
                        } else if (isPicked && !isCorrect) {
                          buttonClasses =
                            "border-rose-600 bg-rose-50 text-rose-950 font-medium";
                        } else {
                          buttonClasses =
                            "border-slate-200 bg-slate-100/70 text-slate-500";
                        }
                      }

                      return (
                        <button
                          key={opt}
                          type="button"
                          disabled={isAnswered}
                          onClick={() => handleAnswerQuiz(idx)}
                          className={`w-full text-left px-5 py-4 rounded-2xl border text-sm sm:text-base transition-colors flex items-center justify-between gap-3 shadow-xs ${
                            !isAnswered ? "cursor-pointer" : "cursor-default"
                          } ${buttonClasses}`}
                        >
                          <span>{opt}</span>
                          {isAnswered && isCorrect && (
                            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                          )}
                          {isAnswered && isPicked && !isCorrect && (
                            <XCircle className="w-5 h-5 text-rose-600 shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {selectedOption !== null && (
                    <div className="border border-slate-200 bg-white rounded-2xl p-5 space-y-3 shadow-sm">
                      <div className="flex items-center gap-2">
                        {selectedOption === currentQuestion.correctIndex ? (
                          <>
                            <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                            <span className="text-sm font-bold text-emerald-800">
                              Correct Answer — Well Done!
                            </span>
                          </>
                        ) : (
                          <>
                            <XCircle className="w-5 h-5 text-rose-600" />
                            <span className="text-sm font-bold text-rose-800">
                              Incorrect — Correct Answer:{" "}
                              {currentQuestion.options[currentQuestion.correctIndex]}
                            </span>
                          </>
                        )}
                      </div>

                      <p className="text-sm text-slate-700 leading-relaxed">
                        {currentQuestion.explanation}
                      </p>
                      <p className="text-xs text-slate-500 leading-relaxed pt-2 border-t border-slate-200">
                        Related Lunar Fact: {currentQuestion.relatedFact}
                      </p>

                      <div className="pt-2">
                        <button
                          type="button"
                          onClick={handleNextQuestion}
                          className="px-5 py-2.5 bg-slate-900 hover:bg-sky-700 text-white font-semibold text-sm rounded-xl transition-colors cursor-pointer"
                        >
                          {qIndex + 1 < activeQuestions.length
                            ? "Next Question"
                            : "View Final Results"}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="museum-plate-ice rounded-3xl p-8 sm:p-10 text-center space-y-5">
                  <div className="text-xs font-mono-tabular uppercase tracking-widest text-sky-700 font-semibold">
                    {difficulty} Quiz Complete
                  </div>
                  <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 font-mono-tabular">
                    {quizScore} / {activeQuestions.length} Correct (
                    {Math.round((quizScore / activeQuestions.length) * 100)}%)
                  </h2>
                  <p className="text-sm sm:text-base text-slate-600 max-w-xl mx-auto leading-relaxed">
                    {quizScore >= 5
                      ? "Outstanding command of lunar science and spaceflight history. Try the next difficulty tier or command a simulated Moon landing."
                      : quizScore >= 3
                        ? "Solid foundation. Review the Lunar Discoveries briefings to sharpen your knowledge and aim for a perfect score."
                        : "Great starting point. Explore the Lunar Timeline and Discoveries sections, then retake the quiz to watch your score climb."}
                  </p>
                  <div className="flex flex-wrap justify-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={restartQuiz}
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-900 hover:bg-sky-700 text-white font-semibold text-sm rounded-xl transition-colors cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4" />
                      Restart {difficulty} Quiz
                    </button>
                    {difficulty !== "Advanced" && (
                      <button
                        type="button"
                        onClick={() =>
                          handleSelectDifficulty(
                            difficulty === "Beginner" ? "Intermediate" : "Advanced"
                          )
                        }
                        className="px-5 py-2.5 border border-slate-300 bg-white hover:border-sky-600 text-slate-800 text-sm font-semibold rounded-xl transition-colors cursor-pointer"
                      >
                        Try {difficulty === "Beginner" ? "Intermediate" : "Advanced"} Tier
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 2: MOON MISSION CHALLENGE */}
          {activeTab === "mission" && (
            <div className="museum-plate-ice rounded-3xl p-6 sm:p-8 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200">
                <div>
                  <div className="text-xs font-mono-tabular text-sky-700 font-semibold">
                    Simulated Lunar Expedition
                  </div>
                  <h2 className="font-display text-2xl font-bold text-slate-900">
                    Moon Mission Challenge
                  </h2>
                </div>
                <div className="text-xs font-mono-tabular text-slate-600">
                  Stage{" "}
                  {Math.min(missionStageIdx + 1, MISSION_CHALLENGE_STAGES.length)} /{" "}
                  {MISSION_CHALLENGE_STAGES.length} · Optimal: {missionCorrectCount}
                </div>
              </div>

              {!missionFinished ? (
                <div className="space-y-5">
                  <LunarFlightProgress
                    progress={
                      (missionStageIdx + (missionChoiceIdx !== null ? 1 : 0)) /
                      MISSION_CHALLENGE_STAGES.length
                    }
                    label="Moon mission flight trajectory"
                  />

                  <div className="space-y-1.5">
                    <div className="text-xs font-mono-tabular text-indigo-700 font-semibold">
                      Phase {currentMissionStage.stageNumber}:{" "}
                      {currentMissionStage.phaseName} ·{" "}
                      {currentMissionStage.altitudeOrContext}
                    </div>
                    <p className="text-base sm:text-lg text-slate-900 font-medium leading-relaxed">
                      {currentMissionStage.scenario}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-3">
                    {currentMissionStage.choices.map((choice, idx) => {
                      const answered = missionChoiceIdx !== null;
                      const isPicked = missionChoiceIdx === idx;
                      let cls =
                        "border-slate-200 bg-white text-slate-800 hover:border-sky-600";
                      if (answered) {
                        if (choice.isCorrect) {
                          cls =
                            "border-emerald-600 bg-emerald-50 text-emerald-950 font-medium";
                        } else if (isPicked) {
                          cls =
                            "border-rose-600 bg-rose-50 text-rose-950 font-medium";
                        } else {
                          cls =
                            "border-slate-200 bg-slate-100/70 text-slate-500";
                        }
                      }
                      return (
                        <button
                          key={choice.label}
                          type="button"
                          disabled={answered}
                          onClick={() => handleMissionPick(idx)}
                          className={`w-full text-left p-4 rounded-2xl border text-sm sm:text-base transition-colors flex items-center justify-between gap-3 ${
                            !answered ? "cursor-pointer" : "cursor-default"
                          } ${cls}`}
                        >
                          <span>{choice.label}</span>
                          {answered && choice.isCorrect && (
                            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                          )}
                          {answered && isPicked && !choice.isCorrect && (
                            <XCircle className="w-5 h-5 text-rose-600 shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {missionChoiceIdx !== null && (
                    <div className="border border-slate-200 bg-white rounded-2xl p-5 space-y-3">
                      <p className="text-sm text-slate-700 leading-relaxed">
                        {currentMissionStage.choices[missionChoiceIdx].outcome}
                      </p>
                      <button
                        type="button"
                        onClick={handleNextMissionStage}
                        className="px-5 py-2.5 bg-slate-900 hover:bg-sky-700 text-white font-semibold text-sm rounded-xl transition-colors cursor-pointer"
                      >
                        {missionStageIdx + 1 < MISSION_CHALLENGE_STAGES.length
                          ? "Advance to Next Mission Phase"
                          : "Complete Expedition"}
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <div className="py-6 text-center space-y-4">
                  <div className="text-xs font-mono-tabular text-emerald-700 font-semibold uppercase tracking-wider">
                    Expedition Debrief
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
                    Touchdown &amp; Surface Operations Complete
                  </h3>
                  <p className="text-sm sm:text-base text-slate-600 max-w-xl mx-auto">
                    You made {missionCorrectCount} out of{" "}
                    {MISSION_CHALLENGE_STAGES.length} optimal engineering decisions from
                    Trans-Lunar Injection through South Pole airlock operations.
                  </p>
                  <button
                    type="button"
                    onClick={resetMission}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-900 hover:bg-sky-700 text-white font-semibold text-sm rounded-xl transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    Replay Mission
                  </button>
                </div>
              )}
            </div>
          )}

          {/* TAB 3: LUNAR MEMORY MATCH */}
          {activeTab === "memory" && (
            <div className="museum-plate-ice rounded-3xl p-6 sm:p-8 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
                <div>
                  <div className="text-xs font-mono-tabular text-sky-700 font-semibold">
                    Concept Pairing Challenge
                  </div>
                  <h2 className="font-display text-2xl font-bold text-slate-900">
                    Lunar Memory Match
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1">
                    Match each lunar landmark, mission, or mineral with its scientific
                    description.
                  </p>
                </div>
                <div className="flex items-center gap-4 text-xs font-mono-tabular">
                  <span className="text-slate-700">
                    Pairs: {matchedPairIds.length} / {MEMORY_GAME_PAIRS.length}
                  </span>
                  <span className="text-slate-700">Moves: {movesCount}</span>
                  <button
                    type="button"
                    onClick={resetMemoryGame}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-slate-800 hover:border-sky-600 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Reset
                  </button>
                </div>
              </div>

              {matchedPairIds.length === MEMORY_GAME_PAIRS.length && (
                <div className="border border-emerald-500/40 bg-emerald-50 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-sm text-emerald-900 font-medium">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                    <span>
                      All 6 lunar pairs matched in{" "}
                      <strong className="font-mono-tabular">{movesCount}</strong> moves!
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={resetMemoryGame}
                    className="px-4 py-1.5 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold rounded-lg cursor-pointer self-start sm:self-auto"
                  >
                    Play Again
                  </button>
                </div>
              )}

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-4">
                {deck.map((tile) => {
                  const isMatched = matchedPairIds.includes(tile.pairId);
                  const isFlipped = flippedUids.includes(tile.uid) || isMatched;

                  return (
                    <button
                      key={tile.uid}
                      type="button"
                      onClick={() => handleFlipCard(tile)}
                      aria-label={isFlipped ? tile.text : "Hidden lunar card"}
                      className={`min-h-[132px] p-4 rounded-2xl border text-left transition-all flex flex-col justify-between cursor-pointer shadow-xs ${
                        isMatched
                          ? "border-emerald-500 bg-emerald-50 text-emerald-950"
                          : isFlipped
                            ? "border-sky-600 bg-white text-slate-900 shadow-md"
                            : "border-slate-800 bg-gradient-to-br from-[#0b1636] to-[#172554] hover:border-sky-400 text-sky-100"
                      }`}
                    >
                      {isFlipped ? (
                        <>
                          <span className="text-[11px] font-mono-tabular uppercase tracking-wider text-sky-700 font-semibold">
                            {tile.kind === "title" ? "Term" : "Description"}
                          </span>
                          <span
                            className={`${
                              tile.kind === "title"
                                ? "font-display text-base font-bold"
                                : "text-xs leading-relaxed text-slate-700"
                            }`}
                          >
                            {tile.text}
                          </span>
                        </>
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center text-center gap-2">
                          <span className="w-8 h-8 rounded-full border border-sky-300/40 bg-sky-400/15 flex items-center justify-center text-xs font-mono-tabular text-sky-200">
                            ?
                          </span>
                          <span className="text-xs text-sky-100/90 font-medium">
                            Reveal Card
                          </span>
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 4: IDENTIFY THE LUNAR FEATURE */}
          {activeTab === "identify" && (
            <div className="museum-plate-ice rounded-3xl p-6 sm:p-8 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200">
                <div>
                  <div className="text-xs font-mono-tabular text-sky-700 font-semibold">
                    Visual Reconnaissance Game
                  </div>
                  <h2 className="font-display text-2xl font-bold text-slate-900">
                    Identify the Lunar Feature
                  </h2>
                </div>
                <div className="text-xs font-mono-tabular text-slate-600">
                  Plate {Math.min(identIdx + 1, FEATURE_IDENTIFICATION_ITEMS.length)}{" "}
                  / {FEATURE_IDENTIFICATION_ITEMS.length} · Score: {identScore}
                </div>
              </div>

              {!identFinished ? (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  <div className="lg:col-span-5 aspect-[4/3] rounded-2xl overflow-hidden border border-slate-300 bg-slate-950 shadow-sm">
                    {currentIdentItem.image && (
                      <ResilientImage
                        src={currentIdentItem.image}
                        alt="Lunar visual identification challenge"
                        fallbackTitle="Lunar Reconnaissance Frame"
                      />
                    )}
                  </div>

                  <div className="lg:col-span-7 space-y-4">
                    <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900">
                      {currentIdentItem.prompt}
                    </h3>

                    <div className="grid grid-cols-1 gap-2.5">
                      {currentIdentItem.options.map((opt, idx) => {
                        const answered = identSelected !== null;
                        const isCorrect = idx === currentIdentItem.correctIndex;
                        const isPicked = idx === identSelected;

                        let cls =
                          "border-slate-200 bg-white text-slate-800 hover:border-sky-600";
                        if (answered) {
                          if (isCorrect) {
                            cls =
                              "border-emerald-600 bg-emerald-50 text-emerald-950 font-medium";
                          } else if (isPicked) {
                            cls =
                              "border-rose-600 bg-rose-50 text-rose-950 font-medium";
                          } else {
                            cls =
                              "border-slate-200 bg-slate-100/70 text-slate-500";
                          }
                        }

                        return (
                          <button
                            key={opt}
                            type="button"
                            disabled={answered}
                            onClick={() => handleIdentSelect(idx)}
                            className={`w-full text-left px-4 py-3.5 rounded-2xl border text-sm transition-colors flex items-center justify-between gap-3 ${
                              !answered ? "cursor-pointer" : "cursor-default"
                            } ${cls}`}
                          >
                            <span>{opt}</span>
                            {answered && isCorrect && (
                              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                            )}
                            {answered && isPicked && !isCorrect && (
                              <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {identSelected !== null && (
                      <div className="border border-slate-200 bg-white rounded-2xl p-4 space-y-3">
                        <p className="text-sm text-slate-700 leading-relaxed">
                          {currentIdentItem.explanation}
                        </p>
                        <button
                          type="button"
                          onClick={handleIdentNext}
                          className="px-4 py-2 bg-slate-900 hover:bg-sky-700 text-white font-semibold text-sm rounded-xl cursor-pointer"
                        >
                          {identIdx + 1 < FEATURE_IDENTIFICATION_ITEMS.length
                            ? "Next Photograph"
                            : "Finish Challenge"}
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="py-6 text-center space-y-4">
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 font-mono-tabular">
                    Score: {identScore} / {FEATURE_IDENTIFICATION_ITEMS.length}
                  </h3>
                  <p className="text-sm text-slate-600 max-w-lg mx-auto">
                    Visual reconnaissance complete. Visit the Lunar Gallery anytime to
                    study more orbital and specimen details.
                  </p>
                  <button
                    type="button"
                    onClick={resetIdentGame}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-900 hover:bg-sky-700 text-white font-semibold text-sm rounded-xl cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    Play Again
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Continue Voyage CTA */}
          {onNavigate && (
            <div className="pt-8 border-t border-slate-300/70 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="text-sm sm:text-base text-slate-700">
                Have deeper lunar questions? Ask LUNA by voice or text, or inspect your
                explorer badges.
              </div>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate("assistant")}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-900 hover:bg-sky-700 text-white font-semibold text-sm rounded-xl transition-colors cursor-pointer"
                >
                  Ask LUNA Assistant
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate("progress")}
                  className="px-4 py-2.5 border border-slate-300 bg-white text-slate-800 hover:border-sky-600 rounded-xl text-sm font-semibold transition-colors cursor-pointer"
                >
                  View Progress
                </button>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
