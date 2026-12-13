import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ProgressTracker, type AppView } from './components/ProgressTracker';
import { LandingPage } from './components/LandingPage';
import { Chapter01FirstGlance } from './components/chapters/Chapter01FirstGlance';
import { Chapter02CanteenMemory } from './components/chapters/Chapter02CanteenMemory';
import { Chapter03MissingMemory } from './components/chapters/Chapter03MissingMemory';
import { Chapter04PitParking } from './components/chapters/Chapter04PitParking';
import { Chapter05MissedParty } from './components/chapters/Chapter05MissedParty';
import { Chapter06LittleWorld } from './components/chapters/Chapter06LittleWorld';
import { FinalBirthdayPage } from './components/FinalBirthdayPage';
import { sound } from './utils/sound';

const STORAGE_KEY = 'project_soumya_exe_progress_v1';

interface SavedProgress {
  completedChapters: number[];
  currentChapter: number;
  view: AppView;
  muted: boolean;
}

function loadSavedProgress(): SavedProgress {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return { completedChapters: [], currentChapter: 1, view: 'landing', muted: false };
    }
    const parsed = JSON.parse(raw) as Partial<SavedProgress>;
    const completed = Array.isArray(parsed.completedChapters)
      ? Array.from(
          new Set(parsed.completedChapters.filter((n) => typeof n === 'number' && n >= 1 && n <= 6))
        ).sort((a, b) => a - b)
      : [];

    const maxUnlocked = Math.min(6, completed.length + 1);
    const savedChapter =
      typeof parsed.currentChapter === 'number' &&
      parsed.currentChapter >= 1 &&
      parsed.currentChapter <= maxUnlocked
        ? parsed.currentChapter
        : maxUnlocked;

    // Enforce strict lock on final birthday page
    let savedView: AppView = 'landing';
    if (parsed.view === 'chapter') {
      savedView = 'chapter';
    } else if (parsed.view === 'final' && completed.length === 6) {
      savedView = 'final';
    }

    return {
      completedChapters: completed,
      currentChapter: savedChapter,
      view: savedView,
      muted: Boolean(parsed.muted),
    };
  } catch {
    return { completedChapters: [], currentChapter: 1, view: 'landing', muted: false };
  }
}

export default function App() {
  const initial = loadSavedProgress();
  const [completedChapters, setCompletedChapters] = useState<number[]>(initial.completedChapters);
  const [currentChapter, setCurrentChapter] = useState<number>(initial.currentChapter);
  const [view, setView] = useState<AppView>(initial.view);
  const [muted, setMuted] = useState<boolean>(initial.muted);

  useEffect(() => {
    sound.setMuted(muted);
  }, [muted]);

  useEffect(() => {
    try {
      const payload: SavedProgress = {
        completedChapters,
        currentChapter,
        view,
        muted,
      };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors
    }
  }, [completedChapters, currentChapter, view, muted]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const markChapterComplete = (chapterId: number) => {
    setCompletedChapters((prev) =>
      prev.includes(chapterId) ? prev : [...prev, chapterId].sort((a, b) => a - b)
    );
  };

  const handleMoveAheadFromLanding = () => {
    const nextChapter = Math.min(6, completedChapters.length + 1);
    setCurrentChapter(nextChapter);
    setView('chapter');
    scrollToTop();
  };

  const handleSelectChapter = (chapterId: number) => {
    const highestUnlocked = Math.min(6, completedChapters.length + 1);
    if (chapterId <= highestUnlocked || completedChapters.includes(chapterId)) {
      setCurrentChapter(chapterId);
      setView('chapter');
      scrollToTop();
    }
  };

  const handleGoNextChapter = (nextId: number) => {
    setCurrentChapter(nextId);
    setView('chapter');
    scrollToTop();
  };

  const handleOpenFinal = () => {
    // Strictly prevent accessing the birthday reveal before all 6 chapters are solved
    if (completedChapters.length < 6) return;
    setView('final');
    scrollToTop();
  };

  const handleResetProgress = () => {
    setCompletedChapters([]);
    setCurrentChapter(1);
    setView('landing');
    scrollToTop();
  };

  const handleToggleMute = () => {
    setMuted((prev) => !prev);
  };

  const renderChapter = () => {
    switch (currentChapter) {
      case 1:
        return (
          <Chapter01FirstGlance
            isCompleted={completedChapters.includes(1)}
            onComplete={() => markChapterComplete(1)}
            onNext={() => handleGoNextChapter(2)}
          />
        );
      case 2:
        return (
          <Chapter02CanteenMemory
            isCompleted={completedChapters.includes(2)}
            onComplete={() => markChapterComplete(2)}
            onNext={() => handleGoNextChapter(3)}
          />
        );
      case 3:
        return (
          <Chapter03MissingMemory
            isCompleted={completedChapters.includes(3)}
            onComplete={() => markChapterComplete(3)}
            onNext={() => handleGoNextChapter(4)}
          />
        );
      case 4:
        return (
          <Chapter04PitParking
            isCompleted={completedChapters.includes(4)}
            onComplete={() => markChapterComplete(4)}
            onNext={() => handleGoNextChapter(5)}
          />
        );
      case 5:
        return (
          <Chapter05MissedParty
            isCompleted={completedChapters.includes(5)}
            onComplete={() => markChapterComplete(5)}
            onNext={() => handleGoNextChapter(6)}
          />
        );
      case 6:
        return (
          <Chapter06LittleWorld
            isCompleted={completedChapters.includes(6)}
            onComplete={() => markChapterComplete(6)}
            onOpenFinal={handleOpenFinal}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen paper-grain text-[#282525] flex flex-col">
      <ProgressTracker
        view={view}
        currentChapter={currentChapter}
        completedChapters={completedChapters}
        muted={muted}
        onToggleMute={handleToggleMute}
        onGoHome={() => {
          setView('landing');
          scrollToTop();
        }}
        onSelectChapter={handleSelectChapter}
        onOpenFinal={handleOpenFinal}
        onResetProgress={handleResetProgress}
      />

      <div className="flex-1">
        <AnimatePresence mode="wait">
          {view === 'landing' && (
            <motion.div
              key="view-landing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.28 }}
            >
              <LandingPage
                completedChapters={completedChapters}
                onStart={handleMoveAheadFromLanding}
                onStartFresh={() => {
                  setCompletedChapters([]);
                  setCurrentChapter(1);
                  setView('chapter');
                  scrollToTop();
                }}
              />
            </motion.div>
          )}

          {view === 'chapter' && (
            <motion.main
              key={`view-chapter-${currentChapter}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
              {renderChapter()}
            </motion.main>
          )}

          {view === 'final' && completedChapters.length === 6 && (
            <motion.main
              key="view-final"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45 }}
            >
              <FinalBirthdayPage />
            </motion.main>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
