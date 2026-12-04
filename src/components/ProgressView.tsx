import React, { useState } from "react";
import { ArrowRight, Award, CheckCircle2, Lock, RotateCcw } from "lucide-react";
import { LEARNING_PATHS } from "../data/lunarData";
import type { AchievementBadge, LearningPath, SectionId, UserProgress } from "../types";

interface ProgressViewProps {
  progress: UserProgress;
  earnedBadgeIds: Set<string>;
  allBadges: AchievementBadge[];
  overallPercent: number;
  isStepCompleted: (step: LearningPath["steps"][number]) => boolean;
  onSelectPath: (pathId: "beginner" | "intermediate" | "advanced") => void;
  onNavigate: (section: SectionId) => void;
  onResetProgress: () => void;
}

function getExplorerRank(percent: number): string {
  if (percent >= 85) return "Lunar Mission Commander";
  if (percent >= 55) return "Astrophysics Specialist";
  if (percent >= 25) return "Orbital Navigator";
  return "Horizon Watcher";
}

export const ProgressView: React.FC<ProgressViewProps> = ({
  progress,
  earnedBadgeIds,
  allBadges,
  overallPercent,
  isStepCompleted,
  onSelectPath,
  onNavigate,
  onResetProgress,
}) => {
  const [confirmReset, setConfirmReset] = useState(false);

  const totalQuestionsAnswered = progress.quizAttempts.reduce(
    (sum, a) => sum + a.total,
    0
  );
  const totalCorrect = progress.quizAttempts.reduce(
    (sum, a) => sum + a.score,
    0
  );
  const avgAccuracy =
    totalQuestionsAnswered > 0
      ? Math.round((totalCorrect / totalQuestionsAnswered) * 100)
      : 0;

  const activePath =
    LEARNING_PATHS.find((p) => p.id === progress.selectedPathId) ||
    LEARNING_PATHS[0];

  const completedPathSteps = activePath.steps.filter((s) =>
    isStepCompleted(s)
  ).length;

  const nextRecommendedStep = activePath.steps.find(
    (s) => !isStepCompleted(s)
  );

  const explorerRank = getExplorerRank(overallPercent);
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - overallPercent / 100);

  return (
    <div className="relative z-10">
      {/* BAND 1: DARK CELESTIAL EXPLORER PASSPORT HERO */}
      <section className="planetarium-night border-b border-sky-200/15 py-12 sm:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="flex items-center gap-6">
              {/* Circular SVG Orbital Progress Gauge */}
              <div className="relative w-32 h-32 shrink-0 flex items-center justify-center">
                <svg viewBox="0 0 124 124" className="w-full h-full -rotate-90">
                  <circle
                    cx="62"
                    cy="62"
                    r={radius}
                    fill="none"
                    stroke="rgba(148, 197, 253, 0.16)"
                    strokeWidth="8"
                  />
                  <circle
                    cx="62"
                    cy="62"
                    r={radius}
                    fill="none"
                    stroke="url(#passportRingGrad)"
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={dashOffset}
                  />
                  <defs>
                    <linearGradient id="passportRingGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#7dd3fc" />
                      <stop offset="100%" stopColor="#a78bfa" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <span className="font-mono-tabular text-2xl font-bold text-white">
                    {overallPercent}%
                  </span>
                  <span className="text-[10px] uppercase tracking-wider text-sky-300">
                    Mastery
                  </span>
                </div>
              </div>

              <div className="space-y-2 max-w-xl">
                <div className="text-xs font-mono-tabular uppercase tracking-widest text-sky-300">
                  Explorer Passport · Rank: {explorerRank}
                </div>
                <h1 className="font-display text-3xl sm:text-4xl font-bold lunar-text-gradient [text-wrap:balance]">
                  Progress &amp; Learning Paths
                </h1>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  Saved automatically in your browser. Follow a curated track, review quiz
                  accuracy, and unlock eight lunar explorer badges.
                </p>
              </div>
            </div>

            <div className="shrink-0">
              {!confirmReset ? (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium rounded-xl border border-sky-200/20 text-slate-300 hover:text-white hover:border-sky-300/45 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reset Progress
                </button>
              ) : (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      onResetProgress();
                      setConfirmReset(false);
                    }}
                    className="px-3.5 py-2 text-xs font-semibold rounded-xl bg-rose-600 text-white hover:bg-rose-500 cursor-pointer"
                  >
                    Confirm Reset
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="px-3.5 py-2 text-xs rounded-xl border border-slate-600 text-slate-200 hover:bg-slate-800 cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* 4 Horizon Telemetry Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 border-t border-sky-200/15 pt-7">
            <div>
              <div className="text-xs text-slate-400">Sections Explored</div>
              <div className="text-2xl sm:text-3xl font-bold text-white font-mono-tabular mt-1">
                {progress.visitedSections.length} / 7
              </div>
              <div className="text-xs text-sky-300/90 mt-1">
                Timeline events: {progress.timelineExploredIds.length}
              </div>
            </div>

            <div>
              <div className="text-xs text-slate-400">Quiz Accuracy</div>
              <div className="text-2xl sm:text-3xl font-bold text-white font-mono-tabular mt-1">
                {progress.quizAttempts.length > 0 ? `${avgAccuracy}%` : "—"}
              </div>
              <div className="text-xs text-sky-300/90 mt-1">
                Attempts: {progress.quizAttempts.length}
              </div>
            </div>

            <div>
              <div className="text-xs text-slate-400">Mini-Games Completed</div>
              <div className="text-2xl sm:text-3xl font-bold text-white font-mono-tabular mt-1">
                {progress.completedGames.length} / 3
              </div>
              <div className="text-xs text-sky-300/90 mt-1">
                Mission · Memory · Identify
              </div>
            </div>

            <div>
              <div className="text-xs text-slate-400">Explorer Badges</div>
              <div className="text-2xl sm:text-3xl font-bold text-white font-mono-tabular mt-1">
                {earnedBadgeIds.size} / {allBadges.length}
              </div>
              <div className="text-xs text-sky-300/90 mt-1">
                Facts read: {progress.factsViewedCount}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BAND 2: LIGHT PEARL PERSONALIZED LEARNING TRACKS */}
      <section className="lunar-daylight py-12 sm:py-16 border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="museum-plate-ice rounded-3xl p-6 sm:p-9 space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-slate-200">
              <div>
                <div className="text-xs font-mono-tabular uppercase tracking-wider text-sky-700 font-semibold">
                  Curated Tracks
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mt-0.5">
                  Personalized Learning Paths
                </h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {LEARNING_PATHS.map((path) => {
                  const active = path.id === progress.selectedPathId;
                  return (
                    <button
                      key={path.id}
                      type="button"
                      onClick={() => onSelectPath(path.id)}
                      className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-xl transition-colors cursor-pointer whitespace-nowrap ${
                        active
                          ? "bg-slate-900 text-white font-semibold"
                          : "bg-white text-slate-700 border border-slate-300 hover:border-sky-600"
                      }`}
                    >
                      {path.level}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
              <div className="lg:col-span-5 space-y-4">
                <div className="text-xs font-mono-tabular text-sky-700 font-semibold">
                  {activePath.level} Track · {completedPathSteps} /{" "}
                  {activePath.steps.length} Complete
                </div>
                <h3 className="font-display text-2xl font-bold text-slate-900">
                  {activePath.title}
                </h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {activePath.description}
                </p>
                {nextRecommendedStep && (
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => onNavigate(nextRecommendedStep.targetSection)}
                      className="inline-flex items-center gap-2 px-5 py-3 bg-sky-600 hover:bg-sky-700 text-white text-xs sm:text-sm font-semibold rounded-xl transition-colors cursor-pointer"
                    >
                      Continue: {nextRecommendedStep.label}
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>

              <div className="lg:col-span-7 space-y-3">
                {activePath.steps.map((step, i) => {
                  const done = isStepCompleted(step);
                  return (
                    <div
                      key={step.id}
                      className={`flex items-center justify-between gap-4 p-4 rounded-2xl border ${
                        done
                          ? "border-emerald-500/45 bg-emerald-50"
                          : "border-slate-200 bg-white"
                      }`}
                    >
                      <div className="flex items-center gap-3.5">
                        {done ? (
                          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                        ) : (
                          <span className="w-6 h-6 rounded-full border border-slate-300 bg-slate-50 flex items-center justify-center text-xs font-mono-tabular text-slate-600 shrink-0">
                            {i + 1}
                          </span>
                        )}
                        <span
                          className={`text-sm font-semibold ${
                            done ? "text-emerald-950" : "text-slate-800"
                          }`}
                        >
                          {step.label}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => onNavigate(step.targetSection)}
                        className="text-xs sm:text-sm font-semibold text-sky-700 hover:text-sky-900 whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        {done ? "Revisit" : "Explore"}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BAND 3: PEARL-LAVENDER BADGES VAULT & QUIZ HISTORY */}
      <section className="lunar-lavender-mist py-12 sm:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="space-y-5">
            <div className="flex items-baseline justify-between">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
                Achievement Badges
              </h2>
              <span className="text-xs sm:text-sm font-mono-tabular text-slate-600 font-medium">
                Unlocked: {earnedBadgeIds.size} / {allBadges.length}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {allBadges.map((badge) => {
                const unlocked = earnedBadgeIds.has(badge.id);
                return (
                  <div
                    key={badge.id}
                    className={`rounded-3xl p-5 flex flex-col justify-between space-y-3 transition-all ${
                      unlocked
                        ? "museum-plate-ice"
                        : "museum-plate-light opacity-75"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div
                        className={`p-2.5 rounded-xl border ${
                          unlocked
                            ? "border-sky-300 bg-sky-600 text-white shadow-sm"
                            : "border-slate-200 bg-slate-100 text-slate-400"
                        }`}
                      >
                        {unlocked ? (
                          <Award className="w-5 h-5" />
                        ) : (
                          <Lock className="w-5 h-5" />
                        )}
                      </div>
                      <span
                        className={`text-xs font-mono-tabular font-semibold ${
                          unlocked ? "text-emerald-700" : "text-slate-400"
                        }`}
                      >
                        {unlocked ? "Unlocked" : "Locked"}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-display text-base font-bold text-slate-900">
                        {badge.title}
                      </h3>
                      <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                        {badge.description}
                      </p>
                    </div>

                    <div className="text-[11px] font-mono-tabular text-slate-500 pt-2 border-t border-slate-200">
                      Requirement: {badge.criteriaLabel}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {progress.quizAttempts.length > 0 && (
            <div className="museum-plate-light rounded-3xl p-6 sm:p-8 space-y-4">
              <h2 className="font-display text-xl font-bold text-slate-900">
                Quiz Attempt History
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-slate-200 text-xs text-slate-500">
                    <tr>
                      <th className="py-2 pr-4 font-medium">Difficulty</th>
                      <th className="py-2 pr-4 font-medium">Score</th>
                      <th className="py-2 pr-4 font-medium">Accuracy</th>
                      <th className="py-2 font-medium">Completed</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 font-mono-tabular text-xs sm:text-sm">
                    {[...progress.quizAttempts]
                      .reverse()
                      .slice(0, 8)
                      .map((attempt) => {
                        const pct = Math.round(
                          (attempt.score / attempt.total) * 100
                        );
                        return (
                          <tr key={attempt.timestamp} className="text-slate-800">
                            <td className="py-3 pr-4 font-sans font-medium">
                              {attempt.difficulty}
                            </td>
                            <td className="py-3 pr-4">
                              {attempt.score} / {attempt.total}
                            </td>
                            <td className="py-3 pr-4 text-sky-700 font-semibold">
                              {pct}%
                            </td>
                            <td className="py-3 text-slate-500">
                              {new Date(attempt.timestamp).toLocaleDateString()}
                            </td>
                          </tr>
                        );
                      })}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
