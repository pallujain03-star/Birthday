import React, { useState } from 'react';
import { Check, Lock, RotateCcw, Volume2, VolumeX, Mail } from 'lucide-react';
import { SITE_CONTENT } from '../config/content';

export type AppView = 'landing' | 'chapter' | 'final';

interface ProgressTrackerProps {
  view: AppView;
  currentChapter: number;
  completedChapters: number[];
  muted: boolean;
  onToggleMute: () => void;
  onGoHome: () => void;
  onSelectChapter: (chapterId: number) => void;
  onOpenFinal: () => void;
  onResetProgress: () => void;
}

export function ProgressTracker({
  view,
  currentChapter,
  completedChapters,
  muted,
  onToggleMute,
  onGoHome,
  onSelectChapter,
  onOpenFinal,
  onResetProgress,
}: ProgressTrackerProps) {
  const [confirmReset, setConfirmReset] = useState(false);

  const highestUnlocked = Math.min(6, completedChapters.length + 1);
  const allCompleted = completedChapters.length === 6;

  return (
    <>
      <header className="sticky top-0 z-40 bg-[#F5EFE5]/95 backdrop-blur-sm border-b border-[#DCCBB5]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Compact top bar: Brand — Archive Progress — Sound/Reset controls */}
          <div className="h-14 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={onGoHome}
              className="font-serif text-base sm:text-lg font-bold tracking-tight text-[#54182A] hover:text-[#7D233B] transition-colors whitespace-nowrap shrink-0"
            >
              {SITE_CONTENT.archiveTitle}
            </button>

            {/* Desktop progress sequence */}
            {view !== 'landing' && (
              <nav
                aria-label="Memory archive chapters"
                className="hidden lg:flex items-center gap-1.5 text-xs"
              >
                <span className="font-mono text-[11px] text-[#9A7A62] mr-2 whitespace-nowrap">
                  MEMORY ARCHIVE
                </span>
                {SITE_CONTENT.chapters.map((ch, idx) => {
                  const isDone = completedChapters.includes(ch.id);
                  const isUnlocked = ch.id <= highestUnlocked || isDone;
                  const isActive = view === 'chapter' && currentChapter === ch.id;

                  return (
                    <React.Fragment key={ch.id}>
                      <button
                        type="button"
                        disabled={!isUnlocked}
                        onClick={() => isUnlocked && onSelectChapter(ch.id)}
                        title={
                          isUnlocked
                            ? `${ch.code}: ${ch.title}`
                            : `Solve previous chapter to unlock ${ch.code}`
                        }
                        className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md transition-colors whitespace-nowrap shrink-0 ${
                          isActive
                            ? 'bg-[#7D233B] text-[#FFFDF8] font-medium'
                            : isDone
                              ? 'bg-[#FFFDF8] text-[#54182A] border border-[#7D233B]/35 hover:bg-[#F3E7E3]'
                              : isUnlocked
                                ? 'text-[#282525] hover:bg-[#EAE0D2]'
                                : 'text-[#9A7A62]/65 cursor-not-allowed'
                        }`}
                      >
                        {isDone ? (
                          <Check className="w-3 h-3 shrink-0" />
                        ) : !isUnlocked ? (
                          <Lock className="w-3 h-3 shrink-0" />
                        ) : null}
                        <span className="tabular-nums">{ch.code}</span>
                      </button>
                      {idx < SITE_CONTENT.chapters.length - 1 && (
                        <span aria-hidden="true" className="text-[#9A7A62]/60 select-none">
                          →
                        </span>
                      )}
                    </React.Fragment>
                  );
                })}

                {allCompleted && (
                  <>
                    <span aria-hidden="true" className="text-[#9A7A62]/60 select-none">
                      →
                    </span>
                    <button
                      type="button"
                      onClick={onOpenFinal}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md transition-colors whitespace-nowrap shrink-0 ${
                        view === 'final'
                          ? 'bg-[#54182A] text-[#FFFDF8] font-medium'
                          : 'bg-[#F8EAE8] text-[#7D233B] border border-[#7D233B]/40 hover:bg-[#7D233B] hover:text-[#FFFDF8]'
                      }`}
                    >
                      <Mail className="w-3.5 h-3.5 shrink-0" />
                      <span>Last Memory</span>
                    </button>
                  </>
                )}
              </nav>
            )}

            {/* Right controls */}
            <div className="flex items-center gap-2 shrink-0">
              {completedChapters.length > 0 && (
                <span className="hidden sm:inline lg:hidden text-xs text-[#9A7A62] tabular-nums whitespace-nowrap">
                  {completedChapters.length}/6 unlocked
                </span>
              )}
              <button
                type="button"
                onClick={onToggleMute}
                aria-label={muted ? 'Unmute sound effects' : 'Mute sound effects'}
                title={muted ? 'Unmute sound effects' : 'Mute sound effects'}
                className="w-9 h-9 inline-flex items-center justify-center rounded-md text-[#54182A] hover:bg-[#EAE0D2] transition-colors"
              >
                {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>

              {completedChapters.length > 0 && (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  aria-label="Restart memory archive"
                  title="Restart from Chapter 01"
                  className="w-9 h-9 inline-flex items-center justify-center rounded-md text-[#9A7A62] hover:text-[#7D233B] hover:bg-[#EAE0D2] transition-colors"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Mobile/tablet compact progress bar (only when inside chapters) */}
          {view !== 'landing' && (
            <div className="lg:hidden pb-2.5 flex items-center justify-between gap-2 overflow-x-auto">
              <div className="flex items-center gap-1.5">
                {SITE_CONTENT.chapters.map((ch) => {
                  const isDone = completedChapters.includes(ch.id);
                  const isUnlocked = ch.id <= highestUnlocked || isDone;
                  const isActive = view === 'chapter' && currentChapter === ch.id;
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      disabled={!isUnlocked}
                      onClick={() => isUnlocked && onSelectChapter(ch.id)}
                      className={`min-w-[36px] h-8 px-2 rounded text-xs font-mono tabular-nums inline-flex items-center justify-center gap-1 transition-colors shrink-0 ${
                        isActive
                          ? 'bg-[#7D233B] text-[#FFFDF8] font-semibold'
                          : isDone
                            ? 'bg-[#FFFDF8] text-[#7D233B] border border-[#7D233B]/35'
                            : isUnlocked
                              ? 'bg-[#EAE0D2]/70 text-[#282525]'
                              : 'bg-transparent text-[#9A7A62]/55 border border-[#DCCBB5]/60 cursor-not-allowed'
                      }`}
                      aria-label={`${ch.code} ${isDone ? 'completed' : isUnlocked ? 'unlocked' : 'locked'}`}
                    >
                      {isDone ? <Check className="w-3 h-3" /> : !isUnlocked ? <Lock className="w-2.5 h-2.5" /> : null}
                      <span>{ch.shortLabel}</span>
                    </button>
                  );
                })}
                {allCompleted && (
                  <button
                    type="button"
                    onClick={onOpenFinal}
                    className={`h-8 px-2.5 rounded text-xs font-medium inline-flex items-center gap-1 whitespace-nowrap shrink-0 ${
                      view === 'final'
                        ? 'bg-[#54182A] text-[#FFFDF8]'
                        : 'bg-[#F8EAE8] text-[#7D233B] border border-[#7D233B]/40'
                    }`}
                  >
                    <Mail className="w-3 h-3" />
                    <span>Final</span>
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Custom accessible confirmation dialog for resetting progress */}
      {confirmReset && (
        <div
          className="fixed inset-0 z-50 bg-[#282525]/50 backdrop-blur-[2px] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="reset-dialog-title"
        >
          <div className="bg-[#FFFDF8] border border-[#DCCBB5] rounded-lg max-w-sm w-full p-6 vintage-card-shadow">
            <h2 id="reset-dialog-title" className="font-serif text-xl font-bold text-[#54182A]">
              Replay from the beginning?
            </h2>
            <p className="mt-2 text-sm text-[#282525]/80 leading-relaxed">
              This will lock all chapters again so you can experience every puzzle from Chapter 01 fresh.
            </p>
            <div className="mt-5 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="px-4 py-2 text-sm font-medium text-[#54182A] hover:bg-[#F5EFE5] rounded-md transition-colors"
              >
                Keep Progress
              </button>
              <button
                type="button"
                onClick={() => {
                  setConfirmReset(false);
                  onResetProgress();
                }}
                className="px-4 py-2 text-sm font-medium text-[#FFFDF8] bg-[#7D233B] hover:bg-[#54182A] rounded-md transition-colors"
              >
                Restart Archive
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
