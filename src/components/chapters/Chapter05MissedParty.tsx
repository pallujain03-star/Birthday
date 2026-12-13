import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Coffee,
  Gift,
  Heart,
  Play,
  RotateCcw,
  Star,
} from 'lucide-react';
import { ASSETS, SITE_CONTENT } from '../../config/content';
import { PolaroidFrame } from '../PolaroidFrame';
import { HintSystem } from '../HintSystem';
import { HandDrawnHeart, HandDrawnStar, VintageStamp, WashiTape } from '../ScrapbookIllustrations';
import { sound } from '../../utils/sound';

interface Chapter05Props {
  isCompleted: boolean;
  onComplete: () => void;
  onNext: () => void;
}

type ItemKind = 'star' | 'heart' | 'gift' | 'coffee' | 'clock';

interface FallingItem {
  id: number;
  x: number; // percentage 8..92
  y: number; // percentage 0..100
  speed: number; // % per second
  kind: ItemKind;
}

type GamePhase = 'ready' | 'playing' | 'lost' | 'won';

const GOOD_KINDS: ItemKind[] = ['star', 'heart', 'gift', 'coffee'];
const MAX_LIVES = 3;

function FallingItemIcon({ kind }: { kind: ItemKind }) {
  switch (kind) {
    case 'clock':
      return (
        <div className="w-10 h-10 rounded-full bg-[#7D233B] border-2 border-[#FFFDF8] text-[#FFFDF8] flex items-center justify-center shadow-md">
          <Clock className="w-5 h-5" />
        </div>
      );
    case 'gift':
      return (
        <div className="w-10 h-10 rounded-full bg-[#FFFDF8] border-2 border-[#D6A1A1] text-[#7D233B] flex items-center justify-center shadow-md">
          <Gift className="w-5 h-5" />
        </div>
      );
    case 'coffee':
      return (
        <div className="w-10 h-10 rounded-full bg-[#F5EFE5] border-2 border-[#9A7A62] text-[#54182A] flex items-center justify-center shadow-md">
          <Coffee className="w-5 h-5" />
        </div>
      );
    case 'heart':
      return (
        <div className="w-10 h-10 rounded-full bg-[#FFFDF8] border-2 border-[#7D233B] text-[#7D233B] flex items-center justify-center shadow-md">
          <Heart className="w-5 h-5 fill-[#D6A1A1]" />
        </div>
      );
    default:
      return (
        <div className="w-10 h-10 rounded-full bg-[#FFF9E8] border-2 border-[#D49A4A] text-[#B7791F] flex items-center justify-center shadow-md">
          <Star className="w-5 h-5 fill-[#F4C77B]" />
        </div>
      );
  }
}

export function Chapter05MissedParty({ isCompleted, onComplete, onNext }: Chapter05Props) {
  const data = SITE_CONTENT.chapter5;
  const meta = SITE_CONTENT.chapters[4];
  const targetScore = data.targetScore;

  const [phase, setPhase] = useState<GamePhase>(isCompleted ? 'won' : 'ready');
  const [score, setScore] = useState<number>(isCompleted ? targetScore : 0);
  const [lives, setLives] = useState<number>(MAX_LIVES);
  const [catcherX, setCatcherX] = useState<number>(50);
  const [items, setItems] = useState<FallingItem[]>([]);
  const [toast, setToast] = useState<string>('');
  const [hintsRevealed, setHintsRevealed] = useState(0);
  const [solved, setSolved] = useState<boolean>(isCompleted);

  const arenaRef = useRef<HTMLDivElement | null>(null);
  const catcherXRef = useRef<number>(50);
  const itemsRef = useRef<FallingItem[]>([]);
  const scoreRef = useRef<number>(isCompleted ? targetScore : 0);
  const livesRef = useRef<number>(MAX_LIVES);
  const nextIdRef = useRef<number>(1);
  const spawnTimerRef = useRef<number>(0);
  const keysRef = useRef<{ left: boolean; right: boolean }>({ left: false, right: false });
  const phaseRef = useRef<GamePhase>(isCompleted ? 'won' : 'ready');

  const hasCustomPartyPhoto = Boolean(ASSETS.chapter5PartyNightPhoto);
  const photoSrc = ASSETS.chapter5PartyNightPhoto ?? ASSETS.chapter4CoupleSticker;

  const startGame = useCallback(() => {
    sound.playTap();
    itemsRef.current = [];
    scoreRef.current = 0;
    livesRef.current = MAX_LIVES;
    catcherXRef.current = 50;
    spawnTimerRef.current = 0.25;
    phaseRef.current = 'playing';

    setItems([]);
    setScore(0);
    setLives(MAX_LIVES);
    setCatcherX(50);
    setToast('');
    setPhase('playing');
  }, []);

  // Keyboard movement (Left/Right/A/D)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (phaseRef.current !== 'playing') return;
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        e.preventDefault();
        keysRef.current.left = true;
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        e.preventDefault();
        keysRef.current.right = true;
      }
    };
    const onKeyUp = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        keysRef.current.left = false;
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        keysRef.current.right = false;
      }
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, []);

  // Smooth 60fps requestAnimationFrame game loop
  useEffect(() => {
    if (phase !== 'playing') return;

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      if (phaseRef.current !== 'playing') return;

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      // Keyboard movement
      const moveSpeed = 76; // % per second
      if (keysRef.current.left) {
        catcherXRef.current = Math.max(10, catcherXRef.current - moveSpeed * dt);
      }
      if (keysRef.current.right) {
        catcherXRef.current = Math.min(90, catcherXRef.current + moveSpeed * dt);
      }

      // Spawn new falling items
      spawnTimerRef.current -= dt;
      if (spawnTimerRef.current <= 0) {
        const isClock = Math.random() < 0.3;
        const kind: ItemKind = isClock
          ? 'clock'
          : GOOD_KINDS[Math.floor(Math.random() * GOOD_KINDS.length)];
        const newItem: FallingItem = {
          id: nextIdRef.current++,
          x: 10 + Math.random() * 80,
          y: -6,
          speed: isClock ? 34 + Math.random() * 14 : 28 + Math.random() * 14,
          kind,
        };
        itemsRef.current = [...itemsRef.current, newItem];
        spawnTimerRef.current = Math.max(0.52, 0.86 - scoreRef.current * 0.025);
      }

      // Advance items and detect collisions
      const remaining: FallingItem[] = [];
      let didWin = false;
      let didLose = false;

      for (const item of itemsRef.current) {
        const nextY = item.y + item.speed * dt;
        const hitVertical = nextY >= 78 && nextY <= 91;
        const hitHorizontal = Math.abs(item.x - catcherXRef.current) <= 13;

        if (hitVertical && hitHorizontal) {
          if (item.kind === 'clock') {
            sound.playError();
            livesRef.current -= 1;
            setLives(livesRef.current);
            setToast('Oops! Hit a ticking late clock!');
            if (livesRef.current <= 0) {
              didLose = true;
            }
          } else {
            sound.playCollect();
            scoreRef.current += 1;
            setScore(scoreRef.current);
            setToast(
              scoreRef.current >= targetScore
                ? 'All 10 campus memories caught!'
                : `+1 memory caught (${scoreRef.current}/${targetScore})`
            );
            if (scoreRef.current >= targetScore) {
              didWin = true;
            }
          }
          continue;
        }

        if (nextY < 104) {
          remaining.push({ ...item, y: nextY });
        }
      }

      itemsRef.current = remaining;
      setCatcherX(catcherXRef.current);
      setItems(remaining);

      if (didWin) {
        phaseRef.current = 'won';
        sound.playSuccess();
        setPhase('won');
        setSolved(true);
        onComplete();
        return;
      }

      if (didLose) {
        phaseRef.current = 'lost';
        setPhase('lost');
        return;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [phase, targetScore, onComplete]);

  const updateCatcherFromClientX = (clientX: number) => {
    if (phaseRef.current !== 'playing' || !arenaRef.current) return;
    const rect = arenaRef.current.getBoundingClientRect();
    const rel = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(10, Math.min(90, rel));
    catcherXRef.current = clamped;
    setCatcherX(clamped);
  };

  const nudgeCatcher = (delta: number) => {
    if (phaseRef.current !== 'playing') return;
    const clamped = Math.max(10, Math.min(90, catcherXRef.current + delta));
    catcherXRef.current = clamped;
    setCatcherX(clamped);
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
        <div className="flex items-center gap-4 text-xs font-mono text-[#7D233B] tabular-nums">
          <span>
            Caught: <strong>{score}/{targetScore}</strong>
          </span>
          <span aria-hidden="true" className="text-[#DCCBB5]">|</span>
          <span className="inline-flex items-center gap-1" aria-label={`${lives} lives left`}>
            {Array.from({ length: MAX_LIVES }).map((_, idx) => (
              <Heart
                key={idx}
                className={`w-3.5 h-3.5 ${
                  idx < lives ? 'text-[#7D233B] fill-[#7D233B]' : 'text-[#DCCBB5]'
                }`}
              />
            ))}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left: Vintage Film-Strip & Polaroid Collage + Exact Memory Note */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="lg:col-span-5 space-y-6"
        >
          <div className="relative max-w-sm mx-auto pt-4">
            <div
              aria-hidden="true"
              className="hidden sm:flex flex-col justify-between py-3 px-1.5 w-8 h-64 bg-[#282525] absolute -left-5 top-10 -rotate-3 rounded-xs shadow-md"
            >
              {Array.from({ length: 8 }).map((_, i) => (
                <span key={i} className="w-full h-3.5 bg-[#F5EFE5] rounded-[1px] opacity-85" />
              ))}
            </div>

            <PolaroidFrame
              src={photoSrc}
              alt={hasCustomPartyPhoto ? 'Party night photograph' : 'Couple illustration for party night'}
              caption={data.photoCaption}
              rotation="rotate-2"
              tapeVariant="burgundy"
              tapePosition="top-left"
              isSticker={!hasCustomPartyPhoto}
            />

            <VintageStamp
              topText="NIGHT"
              mainText="05"
              bottomText="CAMPUS"
              className="absolute -bottom-4 -right-2 sm:-right-5 -rotate-6"
            />
          </div>

          <div className="relative notebook-paper border border-[#DCCBB5] p-6 pl-14 vintage-card-shadow">
            <WashiTape variant="rose" className="absolute -top-3 right-8 rotate-2" />
            <div className="flex items-center gap-2 text-xs font-mono text-[#9A7A62] mb-2.5">
              <span>Scrapbook Memory</span>
              <HandDrawnHeart className="w-4 h-4 text-[#7D233B]" />
            </div>
            <div className="space-y-3 font-hand text-2xl sm:text-[27px] text-[#282525] leading-snug">
              {data.memoryParagraphs.map((para, i) => (
                <p key={i} className={i === 2 ? 'text-[#7D233B] font-semibold' : ''}>
                  {para}
                </p>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Right: Playable "Late for the Party — Campus Night Catch" Arcade Mini-Game */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="lg:col-span-7"
        >
          <div className="relative bg-[#FFFDF8] border border-[#DCCBB5] p-5 sm:p-7 vintage-card-shadow">
            <WashiTape variant="cream" className="absolute -top-3 left-10 -rotate-2" />

            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#54182A] flex items-center gap-2">
                  <span>{data.puzzleTitle}</span>
                  <HandDrawnStar className="w-5 h-5 text-[#7D233B]" />
                </h2>
                <p className="mt-1.5 text-sm sm:text-base text-[#282525]/80 leading-relaxed">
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

            {/* Interactive Midnight Campus Sky Arena */}
            <div
              ref={arenaRef}
              onMouseMove={(e) => updateCatcherFromClientX(e.clientX)}
              onTouchMove={(e) => {
                if (e.touches[0]) updateCatcherFromClientX(e.touches[0].clientX);
              }}
              onClick={(e) => updateCatcherFromClientX(e.clientX)}
              className="mt-5 relative w-full h-[360px] sm:h-[400px] rounded-md overflow-hidden border-2 border-[#54182A] bg-gradient-to-b from-[#2A1722] via-[#451B2C] to-[#6B263D] select-none touch-none"
              role="application"
              aria-label="Campus Night Catch mini-game arena"
            >
              {/* Decorative twilight stars & crescent moon */}
              <div aria-hidden="true" className="pointer-events-none absolute inset-0">
                <span className="absolute top-6 right-8 w-8 h-8 rounded-full bg-[#F7E5C2] opacity-85 shadow-[0_0_20px_rgba(247,229,194,0.45)]" />
                <span className="absolute top-5 right-6 w-7 h-7 rounded-full bg-[#2F1824]" />
                {[
                  { top: '12%', left: '14%' },
                  { top: '20%', left: '38%' },
                  { top: '10%', left: '66%' },
                  { top: '28%', left: '78%' },
                  { top: '34%', left: '22%' },
                  { top: '18%', left: '54%' },
                ].map((pos, i) => (
                  <span
                    key={i}
                    style={pos}
                    className="absolute w-1.5 h-1.5 rounded-full bg-[#FFF7D6]/75"
                  />
                ))}
                {/* Subtle campus ground silhouette */}
                <div className="absolute bottom-0 inset-x-0 h-10 bg-[#22121A]/85 border-t border-[#D6A1A1]/25" />
              </div>

              {/* Live In-Game HUD bar */}
              <div className="relative z-10 px-4 py-2.5 flex items-center justify-between text-xs font-mono text-[#F5EFE5]/90">
                <span className="tabular-nums">SCORE: {score}/{targetScore}</span>
                {toast && <span className="text-[#F4D6A0] truncate max-w-[190px]">{toast}</span>}
              </div>

              {/* Falling Memory Keepsakes & Late Clocks */}
              {phase === 'playing' &&
                items.map((item) => (
                  <div
                    key={item.id}
                    style={{
                      left: `${item.x}%`,
                      top: `${item.y}%`,
                      transform: 'translate(-50%, -50%)',
                    }}
                    className="absolute z-10 pointer-events-none"
                  >
                    <FallingItemIcon kind={item.kind} />
                  </div>
                ))}

              {/* Player Scrapbook Basket Catcher */}
              {(phase === 'playing' || phase === 'won') && (
                <div
                  style={{
                    left: `${catcherX}%`,
                    bottom: '20px',
                    transform: 'translateX(-50%)',
                  }}
                  className="absolute z-20 w-24 h-11 rounded-b-xl rounded-t-sm bg-[#FFFDF8] border-2 border-[#D6A1A1] shadow-lg flex items-center justify-center pointer-events-none"
                >
                  <span className="font-hand text-xl font-bold text-[#7D233B] leading-none">
                    Soumya
                  </span>
                </div>
              )}

              {/* Ready Overlay */}
              {phase === 'ready' && (
                <div className="absolute inset-0 z-20 bg-[#24131C]/75 backdrop-blur-[1px] flex flex-col items-center justify-center text-center p-6">
                  <p className="font-hand text-3xl sm:text-4xl text-[#FFFDF8]">
                    Missed the party? Catch the night instead!
                  </p>
                  <p className="mt-2 text-sm text-[#F5EFE5]/85 max-w-sm">
                    Catch <strong>{targetScore}</strong> keepsakes (gifts, stars, hearts, cold coffee) and dodge the red ticking clocks.
                  </p>
                  <button
                    type="button"
                    onClick={startGame}
                    className="mt-6 inline-flex items-center gap-2 bg-[#FFFDF8] hover:bg-[#F5EFE5] text-[#54182A] font-semibold px-6 py-3 rounded-md text-sm sm:text-base transition-all shadow-md"
                  >
                    <Play className="w-4 h-4 fill-current" />
                    <span>Start Night Catch</span>
                  </button>
                </div>
              )}

              {/* Lost / Try Again Overlay */}
              {phase === 'lost' && (
                <div className="absolute inset-0 z-20 bg-[#24131C]/82 backdrop-blur-[1px] flex flex-col items-center justify-center text-center p-6">
                  <Clock className="w-10 h-10 text-[#D6A1A1] mb-2" />
                  <p className="font-hand text-3xl text-[#FFFDF8]">Too many late clocks!</p>
                  <p className="mt-1 text-sm text-[#F5EFE5]/80">
                    You caught {score} of {targetScore} keepsakes. Ready for another run?
                  </p>
                  <button
                    type="button"
                    onClick={startGame}
                    className="mt-5 inline-flex items-center gap-2 bg-[#FFFDF8] hover:bg-[#F5EFE5] text-[#54182A] font-semibold px-6 py-2.5 rounded-md text-sm transition-all"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Try Again</span>
                  </button>
                </div>
              )}

              {/* Won Overlay inside arena */}
              {phase === 'won' && (
                <div className="absolute inset-0 z-20 bg-[#24131C]/68 backdrop-blur-[1px] flex flex-col items-center justify-center text-center p-6">
                  <CheckCircle2 className="w-10 h-10 text-[#F4D6A0] mb-2" />
                  <p className="font-hand text-3xl sm:text-4xl text-[#FFFDF8]">
                    Night Saved! 10/10 Caught!
                  </p>
                  <button
                    type="button"
                    onClick={startGame}
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-mono text-[#F5EFE5]/85 hover:text-[#FFFDF8] underline underline-offset-4"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Play Again</span>
                  </button>
                </div>
              )}
            </div>

            {/* Mobile / Keyboard quick nudge buttons */}
            {phase === 'playing' && (
              <div className="mt-3 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => nudgeCatcher(-14)}
                  aria-label="Move catcher left"
                  className="flex-1 py-2.5 bg-[#F5EFE5] hover:bg-[#EAE0D2] border border-[#DCCBB5] rounded-md text-[#54182A] inline-flex items-center justify-center gap-1.5 text-sm font-medium"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Left</span>
                </button>
                <button
                  type="button"
                  onClick={() => nudgeCatcher(14)}
                  aria-label="Move catcher right"
                  className="flex-1 py-2.5 bg-[#F5EFE5] hover:bg-[#EAE0D2] border border-[#DCCBB5] rounded-md text-[#54182A] inline-flex items-center justify-center gap-1.5 text-sm font-medium"
                >
                  <span>Right</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}

            {/* Final Chapter 05 Success Reveal */}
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
                    <p className="text-xs font-mono text-[#7D233B]">
                      CAMPUS NIGHT COMPLETE · 10/10 KEEPSAKES CAUGHT
                    </p>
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
          </div>
        </motion.div>
      </div>
    </section>
  );
}
