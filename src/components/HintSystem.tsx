import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Lightbulb, X } from 'lucide-react';
import { sound } from '../utils/sound';

interface HintSystemProps {
  hints: string[];
  revealedCount: number;
  onRevealNext: () => void;
  disabled?: boolean;
  /** Optional custom action inside the popup (e.g. "Peek a Pair" or "Reveal a Letter") */
  actionLabel?: string;
  onAction?: () => void;
}

export function HintSystem({
  hints,
  revealedCount,
  onRevealNext,
  disabled = false,
  actionLabel,
  onAction,
}: HintSystemProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [open]);

  const handleToggle = () => {
    if (disabled) return;
    sound.playTap();
    if (!open && revealedCount === 0 && hints.length > 0) {
      onRevealNext();
    }
    setOpen((prev) => !prev);
  };

  const hasMoreHints = revealedCount < hints.length;

  return (
    <div ref={containerRef} className="relative inline-flex items-center">
      <button
        type="button"
        onClick={handleToggle}
        disabled={disabled}
        aria-label="Open hint"
        aria-expanded={open}
        title="Hint"
        className={`w-10 h-10 rounded-full border inline-flex items-center justify-center transition-all disabled:opacity-40 disabled:cursor-not-allowed ${
          open
            ? 'bg-[#7D233B] border-[#54182A] text-[#FFFDF8] shadow-sm'
            : 'bg-[#FBF5EC] border-[#DCCBB5] text-[#7D233B] hover:border-[#7D233B] hover:bg-[#F5E8E3]'
        }`}
      >
        <Lightbulb className="w-4 h-4" />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.97 }}
            transition={{ duration: 0.18 }}
            role="dialog"
            aria-label="Puzzle hint"
            className="absolute right-0 top-12 z-30 w-72 sm:w-80 bg-[#FFFDF8] border border-[#7D233B]/35 rounded-md p-4 vintage-card-shadow text-left"
          >
            <div className="flex items-center justify-between gap-2 pb-2 border-b border-dashed border-[#DCCBB5]">
              <div className="flex items-center gap-1.5 text-xs font-mono text-[#7D233B] font-semibold">
                <Lightbulb className="w-3.5 h-3.5" />
                <span>HINT</span>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close hint"
                className="w-6 h-6 rounded inline-flex items-center justify-center text-[#9A7A62] hover:text-[#54182A] hover:bg-[#F5EFE5] transition-colors"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="mt-3 space-y-2.5">
              {hints.slice(0, Math.max(1, revealedCount)).map((hint, idx) => (
                <p key={idx} className="text-sm text-[#54182A] leading-relaxed">
                  {hints.length > 1 && (
                    <span className="font-mono text-[11px] text-[#9A7A62] mr-1.5">
                      #{idx + 1}
                    </span>
                  )}
                  {hint}
                </p>
              ))}
            </div>

            {(hasMoreHints || (actionLabel && onAction)) && (
              <div className="mt-3.5 pt-2.5 border-t border-[#DCCBB5]/70 flex items-center justify-between gap-2">
                {hasMoreHints && (
                  <button
                    type="button"
                    onClick={() => {
                      sound.playTap();
                      onRevealNext();
                    }}
                    className="text-xs font-medium text-[#7D233B] hover:text-[#54182A] underline underline-offset-4"
                  >
                    Show another hint ({revealedCount}/{hints.length})
                  </button>
                )}

                {actionLabel && onAction && (
                  <button
                    type="button"
                    onClick={() => {
                      onAction();
                      setOpen(false);
                    }}
                    className="ml-auto px-3 py-1.5 bg-[#7D233B] hover:bg-[#54182A] text-[#FFFDF8] text-xs font-medium rounded transition-colors whitespace-nowrap"
                  >
                    {actionLabel}
                  </button>
                )}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
