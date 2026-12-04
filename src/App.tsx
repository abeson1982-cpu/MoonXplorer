import { useEffect, useState } from "react";
import { AssistantView } from "./components/AssistantView";
import { DiscoveriesView } from "./components/DiscoveriesView";
import { GalleryView } from "./components/GalleryView";
import { HomeView } from "./components/HomeView";
import { Navbar } from "./components/Navbar";
import { ProgressView } from "./components/ProgressView";
import { QuizGamesView } from "./components/QuizGamesView";
import { StarfieldBackground } from "./components/StarfieldBackground";
import { TimelineView } from "./components/TimelineView";
import { useLunaAssistant } from "./hooks/useLunaAssistant";
import { useProgress } from "./hooks/useProgress";
import type { SectionId } from "./types";

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionId>("home");
  const {
    progress,
    earnedBadgeIds,
    allBadges,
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
  } = useProgress();

  const luna = useLunaAssistant(incrementAssistantQuestions);

  const handleNavigate = (section: SectionId) => {
    setActiveSection(section);
    markSectionVisited(section);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    markSectionVisited(activeSection);
  }, [activeSection, markSectionVisited]);

  return (
    <div className="min-h-screen flex flex-col bg-[#040817] text-slate-100 relative overflow-x-hidden">
      <StarfieldBackground />

      <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

      <main className="flex-1">
        {activeSection === "home" && (
          <HomeView
            onNavigate={handleNavigate}
            overallProgressPercent={overallPercent}
            luna={luna}
          />
        )}

        {activeSection === "timeline" && (
          <TimelineView
            exploredIds={progress.timelineExploredIds}
            onExploreEvent={markTimelineExplored}
            onNavigate={handleNavigate}
          />
        )}

        {activeSection === "discoveries" && (
          <DiscoveriesView
            factsViewedCount={progress.factsViewedCount}
            onFactViewed={incrementFactsViewed}
            onNavigate={handleNavigate}
          />
        )}

        {activeSection === "gallery" && (
          <GalleryView onNavigate={handleNavigate} />
        )}

        {activeSection === "quiz" && (
          <QuizGamesView
            completedGames={progress.completedGames}
            onRecordQuiz={recordQuizAttempt}
            onCompleteGame={markGameCompleted}
            onNavigate={handleNavigate}
          />
        )}

        {activeSection === "assistant" && <AssistantView luna={luna} />}

        {activeSection === "progress" && (
          <ProgressView
            progress={progress}
            earnedBadgeIds={earnedBadgeIds}
            allBadges={allBadges}
            overallPercent={overallPercent}
            isStepCompleted={isStepCompleted}
            onSelectPath={selectLearningPath}
            onNavigate={handleNavigate}
            onResetProgress={resetProgress}
          />
        )}
      </main>

      <footer className="relative z-10 border-t border-sky-200/15 bg-[#040817]/95 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div>
            <span className="font-display font-semibold text-sky-200">
              MoonXplorer
            </span>{" "}
            · Explore the Moon. Discover the Unknown.
          </div>
          <div className="flex flex-wrap items-center gap-5">
            {(
              [
                ["timeline", "Timeline"],
                ["discoveries", "Discoveries"],
                ["gallery", "Gallery"],
                ["quiz", "Quiz & Games"],
                ["assistant", "LUNA AI"],
                ["progress", "Progress"],
              ] as Array<[SectionId, string]>
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => handleNavigate(id)}
                className="hover:text-sky-200 transition-colors cursor-pointer whitespace-nowrap"
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
