import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2, Minus, Plus } from 'lucide-react';
import { ASSETS, SITE_CONTENT } from '../../config/content';
import { PolaroidFrame } from '../PolaroidFrame';
import { HintSystem } from '../HintSystem';
import { PaperClipIcon, WashiTape } from '../ScrapbookIllustrations';
import { sound } from '../../utils/sound';

interface Chapter02Props {
  isCompleted: boolean;
  onComplete: () => void;
  onNext: () => void;
}

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

function decodeCaesar(text: string, shiftBack: number): string {
  return text
    .split('')
    .map((ch) => {
      const idx = ALPHABET.indexOf(ch);
      if (idx === -1) return ch;
      const decodedIdx = (idx - shiftBack + 26) % 26;
      return ALPHABET[decodedIdx];
    })
    .join('');
}

export function Chapter02CanteenMemory({ isCompleted, onComplete, onNext }: Chapter02Props) {
  const data = SITE_CONTENT.chapter2;
  const meta = SITE_CONTENT.chapters[1];

  const [shiftBack, setShiftBack] = useState(isCompleted ? data.correctShift : 0);
  const [answer, setAnswer] = useState(isCompleted ? 'DAL BHAFFLE' : '');
  const [errorMsg, setErrorMsg] = useState('');
  const [shake, setShake] = useState(false);
  const [hintsRevealed, setHintsRevealed] = useState(0);
  const [solved, setSolved] = useState(isCompleted);

  const previewDecoded = useMemo(
    () => decodeCaesar(data.encodedText, shiftBack),
    [data.encodedText, shiftBack]
  );

  const sampleMapping = useMemo(() => {
    const sampleLetters = ['D', 'E', 'G', 'I', 'K', 'O'];
    return sampleLetters.map((letter) => ({
      encoded: letter,
      decoded: decodeCaesar(letter, shiftBack),
    }));
  }, [shiftBack]);

  const adjustShift = (delta: number) => {
    if (solved) return;
    sound.playTap();
    setShiftBack((prev) => (prev + delta + 26) % 26);
    setErrorMsg('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (solved) return;

    const normalized = answer.trim().toUpperCase().replace(/\s+/g, ' ');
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
      {/* Chapter Header */}
      <div className="mb-8 sm:mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-[#DCCBB5] pb-5">
        <div>
          <p className="font-mono text-xs text-[#9A7A62] tracking-wide">
            {meta.code} · {meta.subtitle}
          </p>
          <h1 className="mt-1.5 font-serif text-3xl sm:text-4xl font-bold text-[#54182A]">
            {meta.title}
          </h1>
        </div>
        <span className="font-mono text-xs text-[#7D233B] border border-[#7D233B]/45 px-2.5 py-1 rotate-[-2deg]">
          {data.dateStamp}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left: Vintage Canteen Photograph & Memory Box Note */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="lg:col-span-5 space-y-6"
        >
          <div className="relative max-w-sm mx-auto">
            <PaperClipIcon className="w-7 h-14 text-[#54182A]/75 absolute -top-5 left-5 z-20 -rotate-12" />
            <PolaroidFrame
              src={ASSETS.chapter2HandsSticker}
              alt="Two intertwined hands in white and grey sleeves illustration"
              caption={data.photoCaption}
              rotation="rotate-1"
              tapeVariant="cream"
              tapePosition="top-right"
              isSticker={true}
            />
          </div>

          <div className="relative bg-[#FBF4E9] border border-[#DCCBB5] p-6 vintage-card-shadow torn-paper-edge">
            <p className="font-mono text-[11px] text-[#9A7A62] mb-2.5">FOUND INSIDE MEMORY BOX</p>
            <div className="space-y-3 font-hand text-2xl sm:text-[27px] text-[#282525] leading-snug">
              {data.memoryParagraphs.map((p, idx) => (
                <p key={idx} className={idx === 1 ? 'text-[#54182A] font-semibold' : 'text-[#9A7A62]'}>
                  {p}
                </p>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Right: Interactive Caesar Cipher Note */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="lg:col-span-7"
        >
          <motion.div
            animate={shake ? { x: [-6, 6, -5, 5, 0] } : { x: 0 }}
            transition={{ duration: 0.35 }}
            className="relative bg-[#FFFDF8] border border-[#DCCBB5] p-6 sm:p-8 vintage-card-shadow"
          >
            <WashiTape variant="burgundy" className="absolute -top-3 left-10 -rotate-3" />

            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#54182A]">
                  {data.puzzleTitle}
                </h2>
                <p className="mt-2 text-sm sm:text-base text-[#282525]/80 leading-relaxed">
                  {data.puzzlePrompt}
                </p>
              </div>
              {!solved && (
                <div className="shrink-0">
                  <HintSystem
                    hints={data.hints}
                    revealedCount={hintsRevealed}
                    onRevealNext={() => setHintsRevealed((c) => Math.min(data.hints.length, c + 1))}
                  />
                </div>
              )}
            </div>

            {/* Encoded Note Display */}
            <div className="mt-6 bg-[#F5EFE5] border border-[#DCCBB5] rounded-md p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#9A7A62]">
                <span>ORIGINAL ENCODED INK</span>
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-2">
                {data.encodedText.split('').map((ch, idx) =>
                  ch === ' ' ? (
                    <span key={idx} className="w-4" aria-hidden="true" />
                  ) : (
                    <span
                      key={idx}
                      className="w-9 h-10 sm:w-10 sm:h-11 bg-[#FFFDF8] border border-[#DCCBB5] rounded flex items-center justify-center font-mono text-lg font-bold text-[#54182A]"
                    >
                      {ch}
                    </span>
                  )
                )}
              </div>

              {/* Interactive Caesar Shift Dial */}
              <div className="mt-6 pt-5 border-t border-dashed border-[#DCCBB5]">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-mono text-[#54182A] font-medium">
                      INTERACTIVE CAESAR DECODER
                    </p>
                    <p className="text-xs text-[#9A7A62]">
                      Shift each letter backward by <strong className="text-[#7D233B] tabular-nums">{shiftBack}</strong>
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={solved}
                      onClick={() => adjustShift(-1)}
                      aria-label="Decrease shift by 1"
                      className="w-10 h-10 rounded-md border border-[#DCCBB5] bg-[#FFFDF8] hover:border-[#7D233B] text-[#54182A] inline-flex items-center justify-center transition-colors disabled:opacity-50"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="min-w-[68px] text-center font-mono text-sm font-semibold text-[#7D233B] tabular-nums">
                      -{shiftBack}
                    </span>
                    <button
                      type="button"
                      disabled={solved}
                      onClick={() => adjustShift(1)}
                      aria-label="Increase shift by 1"
                      className="w-10 h-10 rounded-md border border-[#DCCBB5] bg-[#FFFDF8] hover:border-[#7D233B] text-[#54182A] inline-flex items-center justify-center transition-colors disabled:opacity-50"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <input
                  type="range"
                  min={0}
                  max={25}
                  value={shiftBack}
                  disabled={solved}
                  onChange={(e) => {
                    setShiftBack(Number(e.target.value));
                    setErrorMsg('');
                  }}
                  aria-label="Caesar cipher backward shift amount"
                  className="mt-3 w-full accent-[#7D233B] cursor-pointer"
                />

                {/* Sample letter key */}
                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-mono text-[#9A7A62]">
                  {sampleMapping.map((m) => (
                    <span key={m.encoded}>
                      {m.encoded}→<strong className="text-[#282525]">{m.decoded}</strong>
                    </span>
                  ))}
                </div>

                {/* Live Decoded Preview */}
                <div className="mt-4 bg-[#FFFDF8] border border-[#DCCBB5] rounded-md px-4 py-3 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="block text-[11px] font-mono text-[#9A7A62]">
                      DECODED PREVIEW (SHIFT -{shiftBack})
                    </span>
                    <span className="font-mono text-lg sm:text-xl font-bold tracking-[0.18em] text-[#7D233B]">
                      {previewDecoded}
                    </span>
                  </div>
                  {!solved && (
                    <button
                      type="button"
                      onClick={() => {
                        sound.playTap();
                        setAnswer(previewDecoded);
                        setErrorMsg('');
                      }}
                      className="text-xs font-medium text-[#54182A] underline underline-offset-4 hover:text-[#7D233B] whitespace-nowrap"
                    >
                      Use this text
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Answer Submit Form */}
            <form onSubmit={handleSubmit} className="mt-6 flex flex-col sm:flex-row gap-3">
              <label htmlFor="ch2-answer" className="sr-only">
                Decoded secret phrase
              </label>
              <input
                id="ch2-answer"
                type="text"
                value={answer}
                disabled={solved}
                onChange={(e) => {
                  setAnswer(e.target.value);
                  setErrorMsg('');
                }}
                placeholder="Enter the decoded two-word phrase..."
                autoComplete="off"
                className="flex-1 bg-[#F5EFE5]/60 border border-[#DCCBB5] focus:border-[#7D233B] rounded-md px-4 py-3 font-mono text-base uppercase text-[#282525] placeholder:normal-case placeholder:font-sans placeholder:text-[#9A7A62]/80 disabled:opacity-75"
              />
              <button
                type="submit"
                disabled={solved || answer.trim().length === 0}
                className="px-6 py-3 bg-[#7D233B] hover:bg-[#54182A] disabled:bg-[#DCCBB5] disabled:text-[#9A7A62] text-[#FFFDF8] font-medium text-sm sm:text-base rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                {solved ? 'Decoded' : 'Check Answer'}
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
                    <p className="text-xs font-mono text-[#7D233B]">CIPHER CRACKED · DAL BHAFFLE</p>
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
