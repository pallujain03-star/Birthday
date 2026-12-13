import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2, RotateCcw } from 'lucide-react';
import { ASSETS, SITE_CONTENT } from '../../config/content';
import { PolaroidFrame } from '../PolaroidFrame';
import { HintSystem } from '../HintSystem';
import {
  HandDrawnHeart,
  HandDrawnStar,
  StreetwearBoySticker,
  VintageStamp,
  WashiTape,
} from '../ScrapbookIllustrations';
import { sound } from '../../utils/sound';

interface Chapter01Props {
  isCompleted: boolean;
  onComplete: () => void;
  onNext: () => void;
}

export function Chapter01FirstGlance({ isCompleted, onComplete, onNext }: Chapter01Props) {
  const data = SITE_CONTENT.chapter1;
  const meta = SITE_CONTENT.chapters[0];

  const [answer, setAnswer] = useState(isCompleted ? 'BHALU' : '');
  const [errorMsg, setErrorMsg] = useState('');
  const [shake, setShake] = useState(false);
  const [hintsRevealed, setHintsRevealed] = useState(0);
  const [solved, setSolved] = useState(isCompleted);

  const handleInputChange = (val: string) => {
    if (solved) return;
    setErrorMsg('');
    const cleaned = val.toUpperCase().replace(/[^A-Z]/g, '').slice(0, 8);
    setAnswer(cleaned);
  };

  const handleClear = () => {
    if (solved) return;
    sound.playTap();
    setAnswer('');
    setErrorMsg('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (solved) return;

    const normalized = answer.trim().toUpperCase();
    if (data.acceptedAnswers.includes(normalized)) {
      sound.playSuccess();
      setSolved(true);
      setErrorMsg('');
      onComplete();
    } else {
      sound.playError();
      setErrorMsg(data.wrongFeedback);
      setShake(true);
      window.setTimeout(() => setShake(false), 420);
    }
  };

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Chapter editorial header */}
      <div className="mb-8 sm:mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-[#DCCBB5] pb-5">
        <div>
          <p className="font-mono text-xs text-[#9A7A62] tracking-wide">
            {meta.code} · {meta.subtitle}
          </p>
          <h1 className="mt-1.5 font-serif text-3xl sm:text-4xl font-bold text-[#54182A]">
            {meta.title}
          </h1>
        </div>
        <div className="flex items-center gap-2 text-xs font-mono text-[#7D233B]">
          <HandDrawnStar className="w-4 h-4" />
          <span>{meta.stampText}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left: Polaroid featuring the uploaded Black-Sweatshirt Boy Sticker */}
        <motion.div
          initial={{ opacity: 0, y: 18, rotate: -2 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 flex flex-col items-center"
        >
          <div className="relative w-full max-w-sm">
            <PolaroidFrame
              src={ASSETS.chapter1BoySticker}
              alt="Faceless curly-haired boy in black sweatshirt streetwear sticker"
              caption={data.polaroidCaption}
              rotation="-rotate-2"
              tapeVariant="rose"
              tapePosition="top-center"
              isSticker={true}
              aspectClass="aspect-[3/4]"
              customVisual={<StreetwearBoySticker className="h-64 sm:h-72 w-auto" />}
            />

            <VintageStamp
              topText="GLANCE"
              mainText="01"
              bottomText="FIRST"
              className="absolute -bottom-4 -right-3 sm:-right-6 rotate-6"
            />
          </div>
        </motion.div>

        {/* Right: Handwritten Memory + Secret Nickname Riddle (Answer: BHALU) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 space-y-6"
        >
          {/* Handwritten Memory Card */}
          <div className="relative notebook-paper border border-[#DCCBB5] p-6 sm:p-8 pl-12 sm:pl-14 vintage-card-shadow">
            <WashiTape variant="cream" className="absolute -top-3 right-8 rotate-3" />
            <div className="flex items-center gap-2 text-xs font-mono text-[#9A7A62] mb-3">
              <span>Handwritten Memory Note</span>
              <HandDrawnHeart className="w-4 h-4 text-[#7D233B]" />
            </div>

            <div className="space-y-4 font-hand text-2xl sm:text-[28px] text-[#282525] leading-snug">
              {data.memoryParagraphs.map((para, idx) => (
                <p key={idx} className={idx === 1 ? 'text-[#7D233B] font-semibold' : ''}>
                  {para}
                </p>
              ))}
            </div>
          </div>

          {/* Interactive Nickname Riddle Note */}
          <motion.div
            animate={shake ? { x: [-6, 6, -5, 5, 0] } : { x: 0 }}
            transition={{ duration: 0.35 }}
            className="bg-[#FFFDF8] border border-[#DCCBB5] p-6 sm:p-8 vintage-card-shadow"
          >
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#54182A]">
                {data.puzzleTitle}
              </h2>
              <div className="flex items-center gap-2 shrink-0">
                {!solved && answer.length > 0 && (
                  <button
                    type="button"
                    onClick={handleClear}
                    className="inline-flex items-center gap-1.5 text-xs text-[#9A7A62] hover:text-[#7D233B] transition-colors mr-1"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Clear</span>
                  </button>
                )}
                {!solved && (
                  <HintSystem
                    hints={data.hints}
                    revealedCount={hintsRevealed}
                    onRevealNext={() => setHintsRevealed((c) => Math.min(data.hints.length, c + 1))}
                  />
                )}
              </div>
            </div>

            <p className="mt-2.5 text-sm sm:text-base text-[#282525]/85 leading-relaxed">
              {data.puzzlePrompt}
            </p>

            {/* 5 Visual Letter Boxes showing live progress */}
            <div className="mt-6">
              <div className="flex items-center gap-2.5 sm:gap-3" aria-hidden="true">
                {Array.from({ length: data.answerLength }).map((_, idx) => {
                  const ch = answer[idx] ?? '';
                  return (
                    <div
                      key={idx}
                      className={`w-12 h-13 sm:w-14 sm:h-14 rounded-md border-2 flex items-center justify-center font-serif text-2xl font-bold transition-all ${
                        solved
                          ? 'bg-[#7D233B] border-[#54182A] text-[#FFFDF8]'
                          : ch
                            ? 'bg-[#F9EFEA] border-[#7D233B] text-[#54182A]'
                            : 'bg-[#F5EFE5]/60 border-dashed border-[#DCCBB5] text-[#9A7A62]'
                      }`}
                    >
                      {ch || '·'}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Answer Form */}
            <form onSubmit={handleSubmit} className="mt-6 flex flex-col sm:flex-row gap-3">
              <label htmlFor="ch1-answer" className="sr-only">
                Type the nickname I call you
              </label>
              <input
                id="ch1-answer"
                type="text"
                value={answer}
                disabled={solved}
                onChange={(e) => handleInputChange(e.target.value)}
                placeholder="Type what I call you..."
                autoComplete="off"
                className="flex-1 bg-[#F5EFE5]/60 border border-[#DCCBB5] focus:border-[#7D233B] rounded-md px-4 py-3 font-mono text-base tracking-[0.22em] uppercase text-[#282525] placeholder:tracking-normal placeholder:font-sans placeholder:text-[#9A7A62]/80 disabled:opacity-75"
              />
              <button
                type="submit"
                disabled={solved || answer.trim().length === 0}
                className="px-6 py-3 bg-[#7D233B] hover:bg-[#54182A] disabled:bg-[#DCCBB5] disabled:text-[#9A7A62] text-[#FFFDF8] font-medium text-sm sm:text-base rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                {solved ? 'Solved' : 'Check Answer'}
              </button>
            </form>

            {errorMsg && (
              <p role="alert" className="mt-3 text-sm text-[#7D233B] font-medium">
                {errorMsg}
              </p>
            )}

            {/* Success Reveal */}
            {solved && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="mt-6 pt-6 border-t border-dashed border-[#7D233B]/40"
              >
                <div className="flex items-start gap-3 bg-[#F9EFEA] border border-[#D6A1A1] rounded-md p-4">
                  <CheckCircle2 className="w-5 h-5 text-[#7D233B] shrink-0 mt-1" />
                  <div>
                    <p className="text-xs font-mono text-[#7D233B]">MEMORY VERIFIED · ANSWER: BHALU</p>
                    <p className="mt-1 font-hand text-2xl sm:text-3xl text-[#54182A] leading-snug">
                      “{data.successMessage}”
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex justify-end">
                  <button
                    type="button"
                    onClick={() => {
                      sound.playTap();
                      onNext();
                    }}
                    className="inline-flex items-center gap-2 bg-[#54182A] hover:bg-[#7D233B] text-[#FFFDF8] px-6 py-3 rounded-md font-medium text-sm sm:text-base transition-colors whitespace-nowrap"
                  >
                    <span>{data.nextButtonLabel}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            )}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
