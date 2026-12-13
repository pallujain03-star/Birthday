import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2, Disc, Play, Terminal } from 'lucide-react';
import { ASSETS, SITE_CONTENT } from '../../config/content';
import { PolaroidFrame } from '../PolaroidFrame';
import { HintSystem } from '../HintSystem';
import { WashiTape } from '../ScrapbookIllustrations';
import { sound } from '../../utils/sound';

interface Chapter04Props {
  isCompleted: boolean;
  onComplete: () => void;
  onNext: () => void;
}

export function Chapter04PitParking({ isCompleted, onComplete, onNext }: Chapter04Props) {
  const data = SITE_CONTENT.chapter4;
  const meta = SITE_CONTENT.chapters[3];

  const [selectedId, setSelectedId] = useState<string>(isCompleted ? data.correctOptionId : '');
  const [isRunning, setIsRunning] = useState(false);
  const [progressPct, setProgressPct] = useState(isCompleted ? 100 : 0);
  const [consoleLog, setConsoleLog] = useState<string[]>(
    isCompleted
      ? ['> node pit_parking_check.js', `> stdout: "${data.expectedStdout}"`, '> Exit code 0 — verified.']
      : ['> Ready. Select the predicted stdout and press Run Code.']
  );
  const [errorMsg, setErrorMsg] = useState('');
  const [hintsRevealed, setHintsRevealed] = useState(0);
  const [solved, setSolved] = useState(isCompleted);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, []);

  const handleRunCode = () => {
    if (!selectedId || isRunning || solved) return;
    sound.playTap();
    setIsRunning(true);
    setErrorMsg('');
    setProgressPct(12);
    setConsoleLog(['> Compiling pit_parking_check.js...']);

    let step = 12;
    timerRef.current = window.setInterval(() => {
      step += 22;
      if (step < 100) {
        setProgressPct(step);
      } else {
        if (timerRef.current) window.clearInterval(timerRef.current);
        setProgressPct(100);
        setIsRunning(false);

        const chosen = data.options.find((o) => o.id === selectedId);
        if (selectedId === data.correctOptionId) {
          sound.playSuccess();
          setSolved(true);
          setConsoleLog([
            '> node pit_parking_check.js',
            `> Predicted: "${chosen?.label}"`,
            `> Actual stdout: "${data.expectedStdout}"`,
            '> Match confirmed! Access to Chapter 05 granted.',
          ]);
          onComplete();
        } else {
          sound.playError();
          setErrorMsg(data.wrongFeedback);
          setConsoleLog([
            '> node pit_parking_check.js',
            `> Predicted: "${chosen?.label}"`,
            '> AssertionError: output does not match actual stdout.',
          ]);
        }
      }
    }, 130);
  };

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Chapter Header */}
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-[#DCCBB5] pb-5">
        <div>
          <p className="font-mono text-xs text-[#9A7A62] tracking-wide">
            {meta.code} · {meta.subtitle}
          </p>
          <h1 className="mt-1.5 font-serif text-3xl sm:text-4xl font-bold text-[#54182A]">
            {meta.title}
          </h1>
        </div>
        <div className="inline-flex items-center gap-2 font-mono text-xs text-[#7D233B]">
          <Disc className="w-4 h-4" />
          <span>DISK 04 · SDE CLEARANCE</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Left/Main: Vintage Computer Desktop Window */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-8"
        >
          <div className="bg-[#FFFDF8] border-2 border-[#54182A] rounded-md overflow-hidden vintage-card-shadow">
            {/* Retro OS Title Bar */}
            <div className="bg-[#54182A] text-[#F5EFE5] px-4 py-2.5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <Terminal className="w-4 h-4 text-[#D6A1A1] shrink-0" />
                <span className="font-mono text-xs sm:text-sm truncate">
                  C:\MEMORIES\PIT_PARKING_ARCHIVE.EXE
                </span>
              </div>
              <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                <span className="w-3 h-3 rounded-xs border border-[#F5EFE5]/50 bg-[#7D233B]" />
                <span className="w-3 h-3 rounded-xs border border-[#F5EFE5]/50 bg-[#9A7A62]" />
                <span className="w-3 h-3 rounded-xs border border-[#F5EFE5]/50 bg-[#D6A1A1]" />
              </div>
            </div>

            {/* Retro Memory File Strip */}
            <div className="bg-[#F5EFE5] border-b border-[#DCCBB5] px-5 py-4">
              <p className="font-mono text-[11px] text-[#9A7A62]">FILE: pit_parking_log.txt</p>
              <p className="mt-1 font-hand text-3xl sm:text-4xl font-semibold text-[#7D233B]">
                “{data.memoryPhrase}”
              </p>
              <p className="mt-1 font-mono text-xs text-[#54182A]/75">{data.memorySubnote}</p>
            </div>

            {/* Interactive Code Editor + Output Predictor */}
            <div className="p-5 sm:p-7 space-y-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="font-serif text-xl font-bold text-[#54182A]">{data.puzzleTitle}</h2>
                  <p className="mt-1.5 text-sm text-[#282525]/80">{data.puzzlePrompt}</p>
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

              {/* Code Block */}
              <div className="bg-[#282525] text-[#F5EFE5] rounded-md border border-[#54182A]/40 overflow-x-auto">
                <div className="px-4 py-2 border-b border-[#F5EFE5]/10 flex items-center justify-between text-[11px] font-mono text-[#DCCBB5]/75">
                  <span>pit_parking_check.js</span>
                  <span>JavaScript (ES2022)</span>
                </div>
                <pre className="p-4 sm:p-5 font-mono text-xs sm:text-[13px] leading-relaxed">
                  {data.codeSnippet.split('\n').map((line, i) => (
                    <div key={i} className="flex gap-4">
                      <span className="select-none text-[#9A7A62]/70 w-5 text-right tabular-nums shrink-0">
                        {i + 1}
                      </span>
                      <code className="text-[#F5EFE5] whitespace-pre">{line}</code>
                    </div>
                  ))}
                </pre>
              </div>

              {/* Multiple-choice Output Options */}
              <div>
                <p className="text-xs font-mono text-[#9A7A62] mb-2.5">
                  WHAT WILL BE THE OUTPUT? SELECT ONE:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {data.options.map((opt) => {
                    const isSelected = selectedId === opt.id;
                    const isRightAnswer = solved && opt.id === data.correctOptionId;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        disabled={solved || isRunning}
                        onClick={() => {
                          sound.playTap();
                          setSelectedId(opt.id);
                          setErrorMsg('');
                        }}
                        className={`text-left px-4 py-3 rounded-md border font-mono text-sm transition-all flex items-center justify-between gap-2 ${
                          isRightAnswer
                            ? 'bg-[#F9EFEA] border-[#7D233B] text-[#54182A] font-semibold'
                            : isSelected
                              ? 'bg-[#7D233B] border-[#54182A] text-[#FFFDF8] font-semibold'
                              : 'bg-[#FFFDF8] border-[#DCCBB5] text-[#282525] hover:border-[#7D233B]'
                        } disabled:cursor-default`}
                      >
                        <span>
                          <span className="opacity-65 mr-2 uppercase">{opt.id})</span>
                          {opt.label}
                        </span>
                        {isRightAnswer && <CheckCircle2 className="w-4 h-4 text-[#7D233B] shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Retro Progress Bar & Run Button */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 pt-1">
                <button
                  type="button"
                  onClick={handleRunCode}
                  disabled={!selectedId || isRunning || solved}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#7D233B] hover:bg-[#54182A] disabled:bg-[#DCCBB5] disabled:text-[#9A7A62] text-[#FFFDF8] font-mono text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>{isRunning ? 'Executing...' : solved ? 'Verified' : 'Run Code'}</span>
                </button>

                <div className="flex-1">
                  <div className="flex items-center justify-between text-[11px] font-mono text-[#9A7A62] mb-1">
                    <span>ARCHIVE RUNNER</span>
                    <span className="tabular-nums">{progressPct}%</span>
                  </div>
                  <div className="h-3 bg-[#F5EFE5] border border-[#DCCBB5] rounded-xs overflow-hidden p-0.5">
                    <div
                      className="h-full bg-[#7D233B] transition-all duration-150"
                      style={{ width: `${progressPct}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Console Output Box */}
              <div className="bg-[#282525] text-[#F5EFE5] rounded-md px-4 py-3 font-mono text-xs leading-relaxed space-y-1">
                {consoleLog.map((line, i) => (
                  <p
                    key={i}
                    className={
                      line.includes('AssertionError')
                        ? 'text-[#D6A1A1]'
                        : line.includes('Match confirmed') || line.includes('verified')
                          ? 'text-[#F4D6A0]'
                          : 'text-[#F5EFE5]/85'
                    }
                  >
                    {line}
                  </p>
                ))}
              </div>

              {errorMsg && (
                <p role="alert" className="text-sm text-[#7D233B] font-medium">
                  {errorMsg}
                </p>
              )}

              {/* Success Reveal */}
              {solved && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  className="pt-5 border-t border-dashed border-[#7D233B]/40 space-y-4"
                >
                  <div className="bg-[#F9EFEA] border border-[#D6A1A1] rounded-md p-4">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[#7D233B] shrink-0 mt-1" />
                      <div>
                        <p className="font-hand text-2xl sm:text-3xl text-[#54182A] leading-snug">
                          “{data.successMessage}”
                        </p>
                        <p className="mt-2 text-xs sm:text-sm text-[#282525]/80 leading-relaxed">
                          {data.explanation}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-end">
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
            </div>
          </div>
        </motion.div>

        {/* Right Side Column: Pit Parking SUV Couple Artwork (placed cleanly on the side, not center) */}
        <motion.aside
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="lg:col-span-4 lg:sticky lg:top-20 space-y-6"
        >
          <div className="w-full max-w-sm mx-auto lg:mx-0">
            <PolaroidFrame
              src={ASSETS.chapter4PitParkingPhoto}
              alt="Couple standing together by the parked SUV at the pit parking area"
              caption={data.photoCaption}
              rotation="rotate-2"
              tapeVariant="rose"
              tapePosition="top-center"
              isSticker={false}
              aspectClass="aspect-[3/4]"
              placeholderTitle={data.photoPlaceholderTitle}
              placeholderNote={data.photoPlaceholderCaption}
            />
          </div>

          <div className="relative notebook-paper border border-[#DCCBB5] p-5 pl-12 vintage-card-shadow -rotate-1 max-w-sm mx-auto lg:mx-0">
            <WashiTape variant="cream" className="absolute -top-3 right-6 rotate-6" />
            <p className="font-mono text-[11px] text-[#9A7A62]">SIDENOTE · ARCHIVE 04</p>
            <p className="mt-1.5 font-hand text-2xl text-[#54182A] leading-snug">
              Sunlight through the trees, the parked car, and one of my favorite photos of us.
            </p>
          </div>
        </motion.aside>
      </div>
    </section>
  );
}
