import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Check, Lock } from 'lucide-react';
import { SITE_CONTENT } from '../config/content';
import {
  HandDrawnHeart,
  HandDrawnStar,
  PaperClipIcon,
  VintageStamp,
  WashiTape,
} from './ScrapbookIllustrations';
import { sound } from '../utils/sound';

interface LandingPageProps {
  completedChapters: number[];
  onStart: () => void;
  onStartFresh: () => void;
}

export function LandingPage({ completedChapters, onStart, onStartFresh }: LandingPageProps) {
  const [visibleLines, setVisibleLines] = useState(0);
  const { landing, chapters } = SITE_CONTENT;
  const hasProgress = completedChapters.length > 0;

  useEffect(() => {
    const timers: number[] = [];
    landing.terminalLines.forEach((_, idx) => {
      const id = window.setTimeout(() => {
        setVisibleLines(idx + 1);
      }, 450 + idx * 520);
      timers.push(id);
    });
    return () => timers.forEach((id) => window.clearTimeout(id));
  }, [landing.terminalLines]);

  return (
    <main className="min-h-[calc(100vh-3.5rem)] flex items-center py-10 sm:py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left: Handcrafted Scrapbook Invitation */}
        <motion.section
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 relative"
        >
          <div className="relative bg-[#FFFDF8] border border-[#DCCBB5] p-7 sm:p-10 md:p-12 vintage-card-shadow">
            {/* Washi tape corners */}
            <WashiTape variant="rose" className="absolute -top-3 left-8 -rotate-6" />
            <WashiTape variant="cream" className="absolute -bottom-3 right-10 rotate-3 hidden sm:block" />

            {/* Decorative vintage stamp in top-right */}
            <VintageStamp
              topText="SOUMYA"
              mainText="06"
              bottomText="CHAPTERS"
              className="hidden sm:inline-flex absolute -top-5 -right-4 rotate-6"
            />

            {/* Subtle editorial kicker — unboxed text */}
            <div className="flex items-center gap-2 text-xs text-[#9A7A62] font-mono tracking-wide">
              <span>Memory Archive</span>
              <span aria-hidden="true">·</span>
              <span>Private Edition</span>
              <span aria-hidden="true">·</span>
              <span>For Soumya</span>
            </div>

            {/* Main handmade heading */}
            <h1 className="mt-5 font-hand text-5xl sm:text-6xl md:text-7xl font-bold text-[#7D233B] leading-[1.05] tracking-tight">
              {landing.heading}
            </h1>

            {/* Subheading */}
            <p className="mt-5 font-serif text-xl sm:text-2xl text-[#282525] leading-snug max-w-xl">
              {landing.subheading}
            </p>

            {/* Supporting copy */}
            <p className="mt-4 text-base sm:text-[17px] text-[#282525]/80 leading-relaxed max-w-xl">
              {landing.supportingText}
            </p>

            {/* Primary CTA */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => {
                  sound.playTap();
                  onStart();
                }}
                className="group inline-flex items-center gap-2.5 bg-[#7D233B] hover:bg-[#54182A] text-[#FFFDF8] px-7 py-3.5 rounded-md font-medium text-base transition-all duration-200 shadow-sm hover:shadow-md active:scale-[0.99] whitespace-nowrap"
              >
                <span>{hasProgress ? landing.continueCtaLabel : landing.ctaLabel}</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>

              {hasProgress && (
                <button
                  type="button"
                  onClick={() => {
                    sound.playTap();
                    onStartFresh();
                  }}
                  className="text-sm text-[#9A7A62] hover:text-[#7D233B] underline underline-offset-4 transition-colors py-2"
                >
                  Start from Chapter 01
                </button>
              )}
            </div>

            {/* Tiny handwritten P.S. note */}
            <div className="mt-6 pt-5 border-t border-dashed border-[#DCCBB5] flex items-center gap-2.5 text-[#54182A]">
              <HandDrawnHeart className="w-4 h-4 text-[#7D233B] shrink-0" />
              <p className="font-hand text-xl sm:text-2xl text-[#54182A]">{landing.psNote}</p>
            </div>
          </div>
        </motion.section>

        {/* Right: SDE Terminal Slip + Scrapbook Archive Index */}
        <motion.aside
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 space-y-6"
        >
          {/* SDE Terminal Card taped onto the scrapbook desk */}
          <div className="relative bg-[#282525] text-[#F5EFE5] rounded-md p-5 sm:p-6 border border-[#54182A]/50 shadow-lg rotate-[0.8deg]">
            <WashiTape variant="burgundy" className="absolute -top-3 left-1/2 -translate-x-1/2 -rotate-2" />

            <div className="flex items-center justify-between border-b border-[#F5EFE5]/15 pb-3 mb-4">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="w-2.5 h-2.5 rounded-full bg-[#D6A1A1]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#DCCBB5]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#9A7A62]" />
              </div>
              <span className="font-mono text-[11px] text-[#DCCBB5]/80">soumya-archive — bash</span>
            </div>

            <div className="font-mono text-xs sm:text-[13px] leading-relaxed space-y-2">
              <p className="text-[#D6A1A1] font-medium">{landing.terminalCommand}</p>
              {landing.terminalLines.map((line, idx) => (
                <motion.p
                  key={line}
                  initial={{ opacity: 0, x: -4 }}
                  animate={idx < visibleLines ? { opacity: 1, x: 0 } : { opacity: 0, x: -4 }}
                  transition={{ duration: 0.3 }}
                  className={idx === 2 ? 'text-[#FFFDF8] font-medium pt-0.5' : 'text-[#F5EFE5]/80'}
                >
                  {line}
                </motion.p>
              ))}
            </div>
          </div>

          {/* Tucked Scrapbook Index Card — cryptic codenames so nothing is spoiled */}
          <div className="relative notebook-paper border border-[#DCCBB5] py-6 pr-6 pl-14 vintage-card-shadow -rotate-[0.8deg]">
            <PaperClipIcon className="w-6 h-12 text-[#7D233B]/75 absolute -top-4 right-6 rotate-6" />

            <div className="flex items-center justify-between mb-3">
              <h2 className="font-serif text-base font-bold text-[#54182A]">Classified Index</h2>
              <HandDrawnStar className="w-4 h-4 text-[#7D233B]" />
            </div>

            <ol className="space-y-2.5 text-sm">
              {chapters.map((ch) => {
                const isDone = completedChapters.includes(ch.id);
                return (
                  <li key={ch.id} className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="font-mono text-xs text-[#9A7A62] tabular-nums shrink-0">
                        #{ch.shortLabel}
                      </span>
                      <span
                        className={`truncate ${
                          isDone
                            ? 'text-[#54182A] font-medium'
                            : 'text-[#282525]/80 italic'
                        }`}
                      >
                        {isDone ? ch.title : ch.crypticIndexTitle}
                      </span>
                    </div>
                    <span className="text-xs text-[#9A7A62] inline-flex items-center gap-1 shrink-0">
                      {isDone ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#7D233B]" />
                          <span className="text-[#7D233B]">Decrypted</span>
                        </>
                      ) : (
                        <>
                          <Lock className="w-3 h-3" />
                          <span>Locked</span>
                        </>
                      )}
                    </span>
                  </li>
                );
              })}
            </ol>

            <p className="mt-4 pt-3 border-t border-[#DCCBB5]/70 font-hand text-lg text-[#9A7A62]">
              Every file hides a memory. Crack them in order to see what waits at the end.
            </p>
          </div>
        </motion.aside>
      </div>
    </main>
  );
}
