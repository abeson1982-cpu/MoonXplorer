import React, { useEffect, useState } from "react";
import {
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
import type { QuizDifficulty } from "../types";
import { ResilientImage } from "./ScientificVisuals";

interface QuizGamesViewProps {
  completedGames: string[];
  onRecordQuiz: (difficulty: QuizDifficulty, score: number, total: number) => void;
  onCompleteGame: (gameId: string) => void;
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

export const QuizGamesView: React.FC<QuizGamesViewProps> = ({
  completedGames,
  onRecordQuiz,
  onCompleteGame,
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
    const isCorrect = optionIdx === currentQuestion.correctIndex;
    if (isCorrect) {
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
    <section className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pb-24 space-y-8">
      <div className="space-y-3 max-w-3xl">
        <div className="text-xs font-mono-tabular uppercase tracking-widest text-sky-400">
          Section 04 · Interactive Assessment &amp; Mini-Games
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-white [text-wrap:balance]">
          Lunar Quiz &amp; Interactive Games
        </h1>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
          Challenge your understanding with multi-tier lunar quizzes, command a simulated
          polar landing mission, match lunar science concepts, and identify orbital photography.
        </p>
      </div>

      {/* Mode Switcher Tabs */}
      <div
        role="tablist"
        aria-label="Quiz and games selector"
        className="flex flex-wrap gap-2 pb-4 border-b border-slate-800/80"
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
              className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                active
                  ? "bg-sky-500 text-slate-950"
                  : "bg-slate-900/80 text-slate-300 border border-slate-800 hover:border-slate-700 hover:text-white"
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* TAB 1: MULTIPLE-CHOICE QUIZ */}
      {activeTab === "quiz" && (
        <div className="space-y-6">
          {/* Difficulty Selector & Progress Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-slate-800 bg-[#0b101d]/90 rounded-xl p-5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs text-slate-400 mr-1">Difficulty:</span>
              {(["Beginner", "Intermediate", "Advanced"] as QuizDifficulty[]).map(
                (diff) => (
                  <button
                    key={diff}
                    type="button"
                    onClick={() => handleSelectDifficulty(diff)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                      difficulty === diff
                        ? "bg-sky-500/20 text-sky-300 border border-sky-400/40"
                        : "text-slate-400 border border-slate-800 hover:text-slate-200"
                    }`}
                  >
                    {diff}
                  </button>
                )
              )}
            </div>

            <div className="flex items-center gap-6 text-xs font-mono-tabular">
              <span className="text-slate-400">
                Question:{" "}
                <strong className="text-white">
                  {Math.min(qIndex + 1, activeQuestions.length)} /{" "}
                  {activeQuestions.length}
                </strong>
              </span>
              <span className="text-slate-400">
                Score: <strong className="text-sky-400">{quizScore}</strong>
              </span>
            </div>
          </div>

          {/* Question or Final Results */}
          {!quizFinished && currentQuestion ? (
            <div className="border border-slate-800 bg-[#0b101d]/90 rounded-xl p-6 sm:p-8 space-y-6">
              {/* Progress Bar */}
              <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden">
                <div
                  className="h-full bg-sky-400 transition-all duration-300"
                  style={{
                    width: `${((qIndex + (selectedOption !== null ? 1 : 0)) / activeQuestions.length) * 100}%`,
                  }}
                />
              </div>

              <div className="space-y-2">
                <div className="text-xs font-mono-tabular text-sky-400">
                  {difficulty} · {currentQuestion.topic}
                </div>
                <h2 className="font-display text-xl sm:text-2xl font-semibold text-white leading-snug">
                  {currentQuestion.question}
                </h2>
              </div>

              {/* Answer Options */}
              <div className="grid grid-cols-1 gap-3">
                {currentQuestion.options.map((opt, idx) => {
                  const isAnswered = selectedOption !== null;
                  const isCorrect = idx === currentQuestion.correctIndex;
                  const isPicked = idx === selectedOption;

                  let buttonClasses =
                    "border-slate-800 bg-slate-950/60 text-slate-200 hover:border-slate-600 hover:bg-slate-900/70";
                  if (isAnswered) {
                    if (isCorrect) {
                      buttonClasses =
                        "border-emerald-500/70 bg-emerald-950/40 text-emerald-100";
                    } else if (isPicked && !isCorrect) {
                      buttonClasses =
                        "border-rose-500/70 bg-rose-950/40 text-rose-100";
                    } else {
                      buttonClasses =
                        "border-slate-800/60 bg-slate-950/30 text-slate-500";
                    }
                  }

                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={isAnswered}
                      onClick={() => handleAnswerQuiz(idx)}
                      className={`w-full text-left px-4 py-3.5 rounded-lg border text-sm sm:text-base transition-colors flex items-center justify-between gap-3 ${
                        !isAnswered ? "cursor-pointer" : "cursor-default"
                      } ${buttonClasses}`}
                    >
                      <span>{opt}</span>
                      {isAnswered && isCorrect && (
                        <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                      )}
                      {isAnswered && isPicked && !isCorrect && (
                        <XCircle className="w-5 h-5 text-rose-400 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Immediate Educational Feedback */}
              {selectedOption !== null && (
                <div className="border border-slate-800 bg-slate-950/80 rounded-xl p-5 space-y-3">
                  <div className="flex items-center gap-2">
                    {selectedOption === currentQuestion.correctIndex ? (
                      <>
                        <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                        <span className="text-sm font-semibold text-emerald-300">
                          Correct Answer — Well Done!
                        </span>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-5 h-5 text-rose-400" />
                        <span className="text-sm font-semibold text-rose-300">
                          Incorrect — Correct Answer:{" "}
                          {currentQuestion.options[currentQuestion.correctIndex]}
                        </span>
                      </>
                    )}
                  </div>

                  <p className="text-sm text-slate-200 leading-relaxed">
                    {currentQuestion.explanation}
                  </p>
                  <p className="text-xs text-slate-400 leading-relaxed pt-1 border-t border-slate-800/80">
                    Related Lunar Fact: {currentQuestion.relatedFact}
                  </p>

                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={handleNextQuestion}
                      className="px-5 py-2.5 bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold text-sm rounded-lg transition-colors cursor-pointer"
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
            <div className="border border-slate-800 bg-[#0b101d]/90 rounded-xl p-8 text-center space-y-5">
              <div className="text-xs font-mono-tabular uppercase tracking-widest text-sky-400">
                {difficulty} Quiz Complete
              </div>
              <h2 className="font-display text-3xl font-bold text-white font-mono-tabular">
                {quizScore} / {activeQuestions.length} Correct (
                {Math.round((quizScore / activeQuestions.length) * 100)}%)
              </h2>
              <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto leading-relaxed">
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
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold text-sm rounded-lg transition-colors cursor-pointer"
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
                    className="px-5 py-2.5 border border-slate-700 hover:border-slate-500 text-slate-200 text-sm font-medium rounded-lg transition-colors cursor-pointer"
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
        <div className="border border-slate-800 bg-[#0b101d]/90 rounded-xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-800/80">
            <div>
              <div className="text-xs font-mono-tabular text-sky-400">
                Simulated Lunar Expedition
              </div>
              <h2 className="font-display text-2xl font-bold text-white">
                Moon Mission Challenge
              </h2>
            </div>
            <div className="text-xs font-mono-tabular text-slate-400">
              Stage {Math.min(missionStageIdx + 1, MISSION_CHALLENGE_STAGES.length)} /{" "}
              {MISSION_CHALLENGE_STAGES.length} · Decisions Optimal: {missionCorrectCount}
            </div>
          </div>

          {!missionFinished ? (
            <div className="space-y-5">
              <div className="space-y-1.5">
                <div className="text-xs font-mono-tabular text-slate-400">
                  Phase {currentMissionStage.stageNumber}: {currentMissionStage.phaseName} ·{" "}
                  {currentMissionStage.altitudeOrContext}
                </div>
                <p className="text-base text-slate-100 leading-relaxed">
                  {currentMissionStage.scenario}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3">
                {currentMissionStage.choices.map((choice, idx) => {
                  const answered = missionChoiceIdx !== null;
                  const isPicked = missionChoiceIdx === idx;
                  let cls =
                    "border-slate-800 bg-slate-950/60 text-slate-200 hover:border-slate-600";
                  if (answered) {
                    if (choice.isCorrect) {
                      cls = "border-emerald-500/70 bg-emerald-950/35 text-emerald-100";
                    } else if (isPicked) {
                      cls = "border-rose-500/70 bg-rose-950/35 text-rose-100";
                    } else {
                      cls = "border-slate-800/60 bg-slate-950/30 text-slate-500";
                    }
                  }
                  return (
                    <button
                      key={choice.label}
                      type="button"
                      disabled={answered}
                      onClick={() => handleMissionPick(idx)}
                      className={`w-full text-left p-4 rounded-lg border text-sm sm:text-base transition-colors flex items-center justify-between gap-3 ${
                        !answered ? "cursor-pointer" : "cursor-default"
                      } ${cls}`}
                    >
                      <span>{choice.label}</span>
                      {answered && choice.isCorrect && (
                        <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                      )}
                      {answered && isPicked && !choice.isCorrect && (
                        <XCircle className="w-5 h-5 text-rose-400 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {missionChoiceIdx !== null && (
                <div className="border border-slate-800 bg-slate-950/80 rounded-xl p-5 space-y-3">
                  <p className="text-sm text-slate-200 leading-relaxed">
                    {currentMissionStage.choices[missionChoiceIdx].outcome}
                  </p>
                  <button
                    type="button"
                    onClick={handleNextMissionStage}
                    className="px-5 py-2.5 bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold text-sm rounded-lg transition-colors cursor-pointer"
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
              <div className="text-xs font-mono-tabular text-emerald-400 uppercase tracking-wider">
                Expedition Debrief
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                Touchdown &amp; Surface Operations Complete
              </h3>
              <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto">
                You made {missionCorrectCount} out of {MISSION_CHALLENGE_STAGES.length}{" "}
                optimal engineering decisions from Trans-Lunar Injection through South Pole
                airlock operations.
              </p>
              <button
                type="button"
                onClick={resetMission}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold text-sm rounded-lg transition-colors cursor-pointer"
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
        <div className="border border-slate-800 bg-[#0b101d]/90 rounded-xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800/80">
            <div>
              <div className="text-xs font-mono-tabular text-sky-400">
                Concept Pairing Challenge
              </div>
              <h2 className="font-display text-2xl font-bold text-white">
                Lunar Memory Match
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 mt-1">
                Match each lunar landmark, mission, or mineral with its scientific description.
              </p>
            </div>
            <div className="flex items-center gap-4 text-xs font-mono-tabular">
              <span className="text-slate-300">
                Pairs: {matchedPairIds.length} / {MEMORY_GAME_PAIRS.length}
              </span>
              <span className="text-slate-300">Moves: {movesCount}</span>
              <button
                type="button"
                onClick={resetMemoryGame}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-700 text-slate-200 hover:bg-slate-800 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset
              </button>
            </div>
          </div>

          {matchedPairIds.length === MEMORY_GAME_PAIRS.length && (
            <div className="border border-emerald-500/40 bg-emerald-950/30 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-sm text-emerald-200">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                <span>
                  All 6 lunar pairs matched in{" "}
                  <strong className="font-mono-tabular">{movesCount}</strong> moves!
                </span>
              </div>
              <button
                type="button"
                onClick={resetMemoryGame}
                className="px-4 py-1.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-semibold rounded-lg cursor-pointer self-start sm:self-auto"
              >
                Play Again
              </button>
            </div>
          )}

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
            {deck.map((tile) => {
              const isMatched = matchedPairIds.includes(tile.pairId);
              const isFlipped = flippedUids.includes(tile.uid) || isMatched;

              return (
                <button
                  key={tile.uid}
                  type="button"
                  onClick={() => handleFlipCard(tile)}
                  aria-label={isFlipped ? tile.text : "Hidden lunar card"}
                  className={`min-h-[124px] p-3.5 rounded-xl border text-left transition-colors flex flex-col justify-between cursor-pointer ${
                    isMatched
                      ? "border-emerald-500/50 bg-emerald-950/30 text-emerald-100"
                      : isFlipped
                        ? "border-sky-400/60 bg-slate-900 text-white"
                        : "border-slate-800 bg-slate-950/80 hover:border-slate-600 text-slate-400"
                  }`}
                >
                  {isFlipped ? (
                    <>
                      <span className="text-[11px] font-mono-tabular uppercase tracking-wider text-sky-400">
                        {tile.kind === "title" ? "Term" : "Description"}
                      </span>
                      <span
                        className={`${
                          tile.kind === "title"
                            ? "font-display text-base font-semibold"
                            : "text-xs leading-relaxed text-slate-200"
                        }`}
                      >
                        {tile.text}
                      </span>
                    </>
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center text-center gap-1.5">
                      <span className="w-6 h-6 rounded-full border border-slate-700 flex items-center justify-center text-xs font-mono-tabular text-slate-500">
                        ?
                      </span>
                      <span className="text-xs text-slate-500">Reveal Card</span>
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
        <div className="border border-slate-800 bg-[#0b101d]/90 rounded-xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-800/80">
            <div>
              <div className="text-xs font-mono-tabular text-sky-400">
                Visual Reconnaissance Game
              </div>
              <h2 className="font-display text-2xl font-bold text-white">
                Identify the Lunar Feature
              </h2>
            </div>
            <div className="text-xs font-mono-tabular text-slate-400">
              Plate {Math.min(identIdx + 1, FEATURE_IDENTIFICATION_ITEMS.length)} /{" "}
              {FEATURE_IDENTIFICATION_ITEMS.length} · Score: {identScore}
            </div>
          </div>

          {!identFinished ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-5 aspect-[4/3] rounded-xl overflow-hidden border border-slate-800 bg-slate-950">
                {currentIdentItem.image && (
                  <ResilientImage
                    src={currentIdentItem.image}
                    alt="Lunar visual identification challenge"
                    fallbackTitle="Lunar Reconnaissance Frame"
                  />
                )}
              </div>

              <div className="lg:col-span-7 space-y-4">
                <h3 className="font-display text-lg sm:text-xl font-semibold text-white">
                  {currentIdentItem.prompt}
                </h3>

                <div className="grid grid-cols-1 gap-2.5">
                  {currentIdentItem.options.map((opt, idx) => {
                    const answered = identSelected !== null;
                    const isCorrect = idx === currentIdentItem.correctIndex;
                    const isPicked = idx === identSelected;

                    let cls =
                      "border-slate-800 bg-slate-950/60 text-slate-200 hover:border-slate-600";
                    if (answered) {
                      if (isCorrect) {
                        cls =
                          "border-emerald-500/70 bg-emerald-950/40 text-emerald-100";
                      } else if (isPicked) {
                        cls = "border-rose-500/70 bg-rose-950/40 text-rose-100";
                      } else {
                        cls = "border-slate-800/60 bg-slate-950/30 text-slate-500";
                      }
                    }

                    return (
                      <button
                        key={opt}
                        type="button"
                        disabled={answered}
                        onClick={() => handleIdentSelect(idx)}
                        className={`w-full text-left px-4 py-3 rounded-lg border text-sm transition-colors flex items-center justify-between gap-3 ${
                          !answered ? "cursor-pointer" : "cursor-default"
                        } ${cls}`}
                      >
                        <span>{opt}</span>
                        {answered && isCorrect && (
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                        )}
                        {answered && isPicked && !isCorrect && (
                          <XCircle className="w-4 h-4 text-rose-400 shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {identSelected !== null && (
                  <div className="border border-slate-800 bg-slate-950/80 rounded-xl p-4 space-y-3">
                    <p className="text-sm text-slate-200 leading-relaxed">
                      {currentIdentItem.explanation}
                    </p>
                    <button
                      type="button"
                      onClick={handleIdentNext}
                      className="px-4 py-2 bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold text-sm rounded-lg cursor-pointer"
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
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white font-mono-tabular">
                Score: {identScore} / {FEATURE_IDENTIFICATION_ITEMS.length}
              </h3>
              <p className="text-sm text-slate-300 max-w-lg mx-auto">
                Visual reconnaissance complete. Visit the Lunar Gallery anytime to study
                more orbital and specimen details.
              </p>
              <button
                type="button"
                onClick={resetIdentGame}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold text-sm rounded-lg cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                Play Again
              </button>
            </div>
          )}
        </div>
      )}
    </section>
  );
};
