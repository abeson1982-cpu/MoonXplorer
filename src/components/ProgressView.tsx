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

  return (
    <section className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pb-24 space-y-10">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-2 max-w-2xl">
          <div className="text-xs font-mono-tabular uppercase tracking-widest text-sky-400">
            Personal Learning Dashboard
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-white [text-wrap:balance]">
            Explorer Progress &amp; Learning Paths
          </h1>
          <p className="text-sm sm:text-base text-slate-300">
            Your progress is saved automatically in this browser. Choose a learning
            track, review quiz accuracy, and collect lunar exploration badges.
          </p>
        </div>

        <div>
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700 transition-colors cursor-pointer"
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
                className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-rose-600 text-white hover:bg-rose-500 cursor-pointer"
              >
                Confirm Reset
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="px-3 py-1.5 text-xs rounded-lg border border-slate-700 text-slate-300 hover:bg-slate-800 cursor-pointer"
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Top Metrics Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="border border-slate-800 bg-[#0b101d]/90 rounded-xl p-5">
          <div className="text-xs text-slate-400">Overall Completion</div>
          <div className="text-2xl sm:text-3xl font-bold text-white font-mono-tabular mt-1">
            {overallPercent}%
          </div>
          <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden mt-3">
            <div
              className="h-full bg-sky-400 transition-all duration-300"
              style={{ width: `${overallPercent}%` }}
            />
          </div>
        </div>

        <div className="border border-slate-800 bg-[#0b101d]/90 rounded-xl p-5">
          <div className="text-xs text-slate-400">Sections Visited</div>
          <div className="text-2xl sm:text-3xl font-bold text-white font-mono-tabular mt-1">
            {progress.visitedSections.length} / 7
          </div>
          <div className="text-xs text-slate-400 mt-2">
            Timeline events: {progress.timelineExploredIds.length}
          </div>
        </div>

        <div className="border border-slate-800 bg-[#0b101d]/90 rounded-xl p-5">
          <div className="text-xs text-slate-400">Quiz Accuracy</div>
          <div className="text-2xl sm:text-3xl font-bold text-white font-mono-tabular mt-1">
            {progress.quizAttempts.length > 0 ? `${avgAccuracy}%` : "—"}
          </div>
          <div className="text-xs text-slate-400 mt-2">
            Attempts: {progress.quizAttempts.length}
          </div>
        </div>

        <div className="border border-slate-800 bg-[#0b101d]/90 rounded-xl p-5">
          <div className="text-xs text-slate-400">Mini-Games Completed</div>
          <div className="text-2xl sm:text-3xl font-bold text-white font-mono-tabular mt-1">
            {progress.completedGames.length} / 3
          </div>
          <div className="text-xs text-slate-400 mt-2">
            Badges: {earnedBadgeIds.size} / {allBadges.length}
          </div>
        </div>
      </div>

      {/* Personalized Learning Paths */}
      <div className="border border-slate-800 bg-[#0b101d]/90 rounded-xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-800/80">
          <div>
            <h2 className="font-display text-2xl font-bold text-white">
              Personalized Learning Paths
            </h2>
            <p className="text-sm text-slate-300 mt-1">
              Select a curated track tailored to your experience level.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {LEARNING_PATHS.map((path) => {
              const active = path.id === progress.selectedPathId;
              return (
                <button
                  key={path.id}
                  type="button"
                  onClick={() => onSelectPath(path.id)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? "bg-sky-500 text-slate-950"
                      : "bg-slate-900 text-slate-300 border border-slate-800 hover:text-white"
                  }`}
                >
                  {path.level}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 space-y-3">
            <div className="text-xs font-mono-tabular text-sky-400">
              {activePath.level} Track · {completedPathSteps} /{" "}
              {activePath.steps.length} Complete
            </div>
            <h3 className="font-display text-xl font-bold text-white">
              {activePath.title}
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              {activePath.description}
            </p>
            {nextRecommendedStep && (
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate(nextRecommendedStep.targetSection)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs sm:text-sm font-semibold rounded-lg transition-colors cursor-pointer"
                >
                  Continue: {nextRecommendedStep.label}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

          <div className="lg:col-span-7 space-y-2.5">
            {activePath.steps.map((step, i) => {
              const done = isStepCompleted(step);
              return (
                <div
                  key={step.id}
                  className={`flex items-center justify-between gap-4 p-4 rounded-xl border ${
                    done
                      ? "border-emerald-500/40 bg-emerald-950/20"
                      : "border-slate-800 bg-slate-950/60"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {done ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                    ) : (
                      <span className="w-5 h-5 rounded-full border border-slate-600 flex items-center justify-center text-xs font-mono-tabular text-slate-400 shrink-0">
                        {i + 1}
                      </span>
                    )}
                    <span
                      className={`text-sm font-medium ${
                        done ? "text-emerald-100" : "text-slate-200"
                      }`}
                    >
                      {step.label}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onNavigate(step.targetSection)}
                    className="text-xs font-medium text-sky-400 hover:text-sky-300 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {done ? "Revisit" : "Explore"}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Achievement Badges */}
      <div className="space-y-4">
        <div className="flex items-baseline justify-between">
          <h2 className="font-display text-2xl font-bold text-white">
            Achievement Badges
          </h2>
          <span className="text-xs font-mono-tabular text-slate-400">
            Unlocked: {earnedBadgeIds.size} / {allBadges.length}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {allBadges.map((badge) => {
            const unlocked = earnedBadgeIds.has(badge.id);
            return (
              <div
                key={badge.id}
                className={`border rounded-xl p-5 flex flex-col justify-between space-y-3 ${
                  unlocked
                    ? "border-sky-500/50 bg-[#0d1527]"
                    : "border-slate-800/80 bg-[#090d17]/70 opacity-75"
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div
                    className={`p-2 rounded-lg border ${
                      unlocked
                        ? "border-sky-400/40 bg-sky-500/15 text-sky-300"
                        : "border-slate-800 bg-slate-900 text-slate-500"
                    }`}
                  >
                    {unlocked ? (
                      <Award className="w-5 h-5" />
                    ) : (
                      <Lock className="w-5 h-5" />
                    )}
                  </div>
                  <span
                    className={`text-xs font-mono-tabular ${
                      unlocked ? "text-emerald-400" : "text-slate-500"
                    }`}
                  >
                    {unlocked ? "Unlocked" : "Locked"}
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-base font-semibold text-white">
                    {badge.title}
                  </h3>
                  <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                    {badge.description}
                  </p>
                </div>

                <div className="text-[11px] font-mono-tabular text-slate-400 pt-2 border-t border-slate-800/70">
                  Requirement: {badge.criteriaLabel}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Recent Quiz History */}
      {progress.quizAttempts.length > 0 && (
        <div className="border border-slate-800 bg-[#0b101d]/90 rounded-xl p-6 space-y-4">
          <h2 className="font-display text-lg font-semibold text-white">
            Quiz Attempt History
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-800 text-xs text-slate-400">
                <tr>
                  <th className="py-2 pr-4 font-medium">Difficulty</th>
                  <th className="py-2 pr-4 font-medium">Score</th>
                  <th className="py-2 pr-4 font-medium">Accuracy</th>
                  <th className="py-2 font-medium">Completed</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70 font-mono-tabular text-xs sm:text-sm">
                {[...progress.quizAttempts]
                  .reverse()
                  .slice(0, 8)
                  .map((attempt) => {
                    const pct = Math.round(
                      (attempt.score / attempt.total) * 100
                    );
                    return (
                      <tr key={attempt.timestamp} className="text-slate-200">
                        <td className="py-2.5 pr-4 font-sans">
                          {attempt.difficulty}
                        </td>
                        <td className="py-2.5 pr-4">
                          {attempt.score} / {attempt.total}
                        </td>
                        <td className="py-2.5 pr-4 text-sky-400">{pct}%</td>
                        <td className="py-2.5 text-slate-400">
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
    </section>
  );
};
