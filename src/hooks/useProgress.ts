import { useCallback, useEffect, useState } from "react";
import { ACHIEVEMENT_BADGES, LEARNING_PATHS } from "../data/lunarData";
import type { QuizDifficulty, SectionId, UserProgress } from "../types";

const STORAGE_KEY = "moonxplorer_progress_v1";

const DEFAULT_PROGRESS: UserProgress = {
  visitedSections: ["home"],
  timelineExploredIds: [],
  factsViewedCount: 0,
  quizAttempts: [],
  completedGames: [],
  assistantQuestionsCount: 0,
  selectedPathId: "beginner",
};

function loadInitialProgress(): UserProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<UserProgress>;
    return {
      visitedSections: Array.isArray(parsed.visitedSections)
        ? parsed.visitedSections
        : ["home"],
      timelineExploredIds: Array.isArray(parsed.timelineExploredIds)
        ? parsed.timelineExploredIds
        : [],
      factsViewedCount:
        typeof parsed.factsViewedCount === "number" ? parsed.factsViewedCount : 0,
      quizAttempts: Array.isArray(parsed.quizAttempts) ? parsed.quizAttempts : [],
      completedGames: Array.isArray(parsed.completedGames) ? parsed.completedGames : [],
      assistantQuestionsCount:
        typeof parsed.assistantQuestionsCount === "number"
          ? parsed.assistantQuestionsCount
          : 0,
      selectedPathId:
        parsed.selectedPathId === "beginner" ||
        parsed.selectedPathId === "intermediate" ||
        parsed.selectedPathId === "advanced"
          ? parsed.selectedPathId
          : "beginner",
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function useProgress() {
  const [progress, setProgress] = useState<UserProgress>(loadInitialProgress);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors silently
    }
  }, [progress]);

  const markSectionVisited = useCallback((section: SectionId) => {
    setProgress((prev) => {
      if (prev.visitedSections.includes(section)) return prev;
      return {
        ...prev,
        visitedSections: [...prev.visitedSections, section],
      };
    });
  }, []);

  const markTimelineExplored = useCallback((eventId: string) => {
    setProgress((prev) => {
      if (prev.timelineExploredIds.includes(eventId)) return prev;
      return {
        ...prev,
        timelineExploredIds: [...prev.timelineExploredIds, eventId],
      };
    });
  }, []);

  const incrementFactsViewed = useCallback(() => {
    setProgress((prev) => ({
      ...prev,
      factsViewedCount: prev.factsViewedCount + 1,
    }));
  }, []);

  const recordQuizAttempt = useCallback(
    (difficulty: QuizDifficulty, score: number, total: number) => {
      setProgress((prev) => ({
        ...prev,
        quizAttempts: [
          ...prev.quizAttempts,
          { difficulty, score, total, timestamp: Date.now() },
        ],
      }));
    },
    []
  );

  const markGameCompleted = useCallback((gameId: string) => {
    setProgress((prev) => {
      if (prev.completedGames.includes(gameId)) return prev;
      return {
        ...prev,
        completedGames: [...prev.completedGames, gameId],
      };
    });
  }, []);

  const incrementAssistantQuestions = useCallback(() => {
    setProgress((prev) => ({
      ...prev,
      assistantQuestionsCount: prev.assistantQuestionsCount + 1,
    }));
  }, []);

  const selectLearningPath = useCallback(
    (pathId: "beginner" | "intermediate" | "advanced") => {
      setProgress((prev) => ({
        ...prev,
        selectedPathId: pathId,
      }));
    },
    []
  );

  const resetProgress = useCallback(() => {
    setProgress(DEFAULT_PROGRESS);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  }, []);

  const earnedBadgeIds = new Set<string>();
  if (progress.visitedSections.length >= 3) earnedBadgeIds.add("first-orbit");
  if (progress.timelineExploredIds.length >= 4) earnedBadgeIds.add("historian");
  if (progress.factsViewedCount >= 5) earnedBadgeIds.add("fact-seeker");
  if (progress.quizAttempts.length >= 1) earnedBadgeIds.add("quiz-cadet");
  if (
    progress.quizAttempts.some(
      (a) => a.total > 0 && a.score / a.total >= 0.8
    )
  ) {
    earnedBadgeIds.add("sharp-mind");
  }
  if (progress.completedGames.includes("mission")) {
    earnedBadgeIds.add("mission-commander");
  }
  if (
    ["mission", "memory", "identify"].every((g) =>
      progress.completedGames.includes(g)
    )
  ) {
    earnedBadgeIds.add("game-master");
  }
  if (progress.assistantQuestionsCount >= 1) {
    earnedBadgeIds.add("luna-conversationalist");
  }

  const isStepCompleted = useCallback(
    (step: (typeof LEARNING_PATHS)[number]["steps"][number]) => {
      switch (step.checkType) {
        case "section":
          return progress.visitedSections.includes(step.targetSection);
        case "facts":
          return progress.factsViewedCount >= 3;
        case "quiz":
          return progress.quizAttempts.some(
            (q) => q.difficulty === step.targetValue
          );
        case "game":
          return Boolean(
            step.targetValue && progress.completedGames.includes(step.targetValue)
          );
        case "assistant":
          return progress.assistantQuestionsCount >= 1;
        default:
          return false;
      }
    },
    [progress]
  );

  const totalMilestones =
    5 + // core sections visited (timeline, discoveries, gallery, quiz, assistant)
    3 + // quiz difficulties
    3; // mini-games

  const completedCoreSections = (
    ["timeline", "discoveries", "gallery", "quiz", "assistant"] as SectionId[]
  ).filter((s) => progress.visitedSections.includes(s)).length;

  const completedDifficulties = (
    ["Beginner", "Intermediate", "Advanced"] as QuizDifficulty[]
  ).filter((d) => progress.quizAttempts.some((a) => a.difficulty === d)).length;

  const overallPercent = Math.min(
    100,
    Math.round(
      ((completedCoreSections +
        completedDifficulties +
        progress.completedGames.length) /
        totalMilestones) *
        100
    )
  );

  return {
    progress,
    earnedBadgeIds,
    allBadges: ACHIEVEMENT_BADGES,
    overallPercent,
    isStepCompleted,
    markSectionVisited,
    markTimelineExplored,
    incrementFactsViewed,
    recordQuizAttempt,
    markGameCompleted,
    incrementAssistantQuestions,
    selectLearningPath,
    resetProgress,
  };
}
