import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2, RotateCcw } from 'lucide-react';
import { SITE_CONTENT } from '../../config/content';
import { HintSystem } from '../HintSystem';
import { HandDrawnHeart, WashiTape } from '../ScrapbookIllustrations';
import { sound } from '../../utils/sound';

interface Chapter03Props {
  isCompleted: boolean;
  onComplete: () => void;
  onNext: () => void;
}

interface DeckCard {
  uid: string;
  pairId: string;
  label: string;
}

function createShuffledDeck(): DeckCard[] {
  const base = SITE_CONTENT.chapter3.cards;
  const doubled: DeckCard[] = [
    ...base.map((c) => ({ uid: `${c.id}-a`, pairId: c.id, label: c.label })),
    ...base.map((c) => ({ uid: `${c.id}-b`, pairId: c.id, label: c.label })),
  ];
  for (let i = doubled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [doubled[i], doubled[j]] = [doubled[j], doubled[i]];
  }
  return doubled;
}

function KeepsakeArtwork({ pairId }: { pairId: string }) {
  switch (pairId) {
    case 'cover':
      // Phone cover illustration
      return (
        <svg viewBox="0 0 64 64" fill="none" className="w-11 h-11 text-[#54182A]" aria-hidden="true">
          <rect x="19" y="8" width="26" height="48" rx="6" fill="#F5EFE5" stroke="currentColor" strokeWidth="2.5" />
          <rect x="23" y="13" width="10" height="10" rx="2.5" fill="#D6A1A1" fillOpacity="0.6" stroke="#7D233B" strokeWidth="1.8" />
          <circle cx="26.5" cy="16.5" r="1.4" fill="#54182A" />
          <circle cx="29.5" cy="19.5" r="1.4" fill="#54182A" />
          <path d="M27 36 C27 36 24 33.5 24 31.5 C24 30 25.4 29 26.6 29 C27.4 29 28 29.5 28.5 30.2 C29 29.5 29.6 29 30.4 29 C31.6 29 33 30 33 31.5 C33 33.5 27 36 27 36 Z" fill="#7D233B" />
          <line x1="27" y1="49" x2="37" y2="49" stroke="#9A7A62" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'perfume':
      // Classic glass perfume bottle illustration
      return (
        <svg viewBox="0 0 64 64" fill="none" className="w-11 h-11 text-[#7D233B]" aria-hidden="true">
          <rect x="25" y="10" width="14" height="7" rx="2" fill="#54182A" />
          <rect x="28" y="17" width="8" height="6" fill="#DCCBB5" stroke="#54182A" strokeWidth="2" />
          <rect x="17" y="23" width="30" height="31" rx="6" fill="#F9EFEA" stroke="currentColor" strokeWidth="2.4" />
          <rect x="22" y="31" width="20" height="14" rx="2" fill="#FFFDF8" stroke="#9A7A62" strokeWidth="1.6" />
          <line x1="26" y1="36" x2="38" y2="36" stroke="#7D233B" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="28" y1="40" x2="36" y2="40" stroke="#9A7A62" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'fatehgunj':
      // Cozy evening street lantern / Fatehgunj celebration
      return (
        <svg viewBox="0 0 64 64" fill="none" className="w-11 h-11 text-[#54182A]" aria-hidden="true">
          <path d="M12 52 H52" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M32 52 V24" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M22 24 H42 L39 36 H25 Z" fill="#F4D6A0" fillOpacity="0.65" stroke="#7D233B" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M20 24 L32 14 L44 24" stroke="currentColor" strokeWidth="2.3" strokeLinejoin="round" />
          <circle cx="32" cy="30" r="3" fill="#7D233B" />
        </svg>
      );
    case 'gift':
      // Wrapped gift box with ribbon
      return (
        <svg viewBox="0 0 64 64" fill="none" className="w-11 h-11 text-[#7D233B]" aria-hidden="true">
          <rect x="14" y="26" width="36" height="26" rx="2" fill="#F5EFE5" stroke="#54182A" strokeWidth="2.4" />
          <rect x="11" y="20" width="42" height="8" rx="2" fill="#D6A1A1" fillOpacity="0.55" stroke="#54182A" strokeWidth="2.3" />
          <line x1="32" y1="20" x2="32" y2="52" stroke="currentColor" strokeWidth="3.2" />
          <path d="M32 20 C26 11 19 13 22 19 C24 21 32 20 32 20 Z" fill="#7D233B" fillOpacity="0.25" stroke="currentColor" strokeWidth="2" />
          <path d="M32 20 C38 11 45 13 42 19 C40 21 32 20 32 20 Z" fill="#7D233B" fillOpacity="0.25" stroke="currentColor" strokeWidth="2" />
        </svg>
      );
    case 'polaroid':
      return (
        <svg viewBox="0 0 64 64" fill="none" className="w-11 h-11 text-[#54182A]" aria-hidden="true">
          <rect x="12" y="10" width="40" height="44" rx="2" fill="#FFFDF8" stroke="currentColor" strokeWidth="2.4" />
          <rect x="17" y="15" width="30" height="25" fill="#F5EFE5" stroke="#9A7A62" strokeWidth="1.8" />
          <circle cx="26" cy="24" r="3" fill="#7D233B" />
          <path d="M18 37 L27 29 L34 35 L40 30 L46 37" stroke="#7D233B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 64 64" fill="none" className="w-11 h-11 text-[#7D233B]" aria-hidden="true">
          <path
            d="M32 52 C32 52 10 38 10 23 C10 15 16 10 22.5 10 C27 10 30.2 12.6 32 16 C33.8 12.6 37 10 41.5 10 C48 10 54 15 54 23 C54 38 32 52 32 52 Z"
            fill="#D6A1A1"
            fillOpacity="0.45"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}

export function Chapter03MissingMemory({ isCompleted, onComplete, onNext }: Chapter03Props) {
  const data = SITE_CONTENT.chapter3;
  const meta = SITE_CONTENT.chapters[2];

  const [deck, setDeck] = useState<DeckCard[]>(() => createShuffledDeck());
  const [flippedIds, setFlippedIds] = useState<string[]>([]);
  const [matchedPairs, setMatchedPairs] = useState<string[]>(() =>
    isCompleted ? data.cards.map((c) => c.id) : []
  );
  const [peekIds, setPeekIds] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const [locked, setLocked] = useState(false);
  const [solved, setSolved] = useState(isCompleted);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  const handleCardClick = (card: DeckCard) => {
    if (locked || solved) return;
    if (matchedPairs.includes(card.pairId)) return;
    if (flippedIds.includes(card.uid)) return;

    sound.playFlip();
    const nextFlipped = [...flippedIds, card.uid];
    setFlippedIds(nextFlipped);

    if (nextFlipped.length === 2) {
      setMoves((m) => m + 1);
      setLocked(true);

      const firstCard = deck.find((c) => c.uid === nextFlipped[0]);
      const secondCard = deck.find((c) => c.uid === nextFlipped[1]);

      if (firstCard && secondCard && firstCard.pairId === secondCard.pairId) {
        const nextMatched = [...matchedPairs, firstCard.pairId];
        const t = window.setTimeout(() => {
          sound.playCollect();
          setMatchedPairs(nextMatched);
          setFlippedIds([]);
          setLocked(false);

          if (nextMatched.length === data.cards.length) {
            sound.playSuccess();
            setSolved(true);
            onComplete();
          }
        }, 320);
        timersRef.current.push(t);
      } else {
        const t = window.setTimeout(() => {
          setFlippedIds([]);
          setLocked(false);
        }, 720);
        timersRef.current.push(t);
      }
    }
  };

  const handlePeekHint = () => {
    if (locked || solved) return;
    const unmatchedCard = deck.find((c) => !matchedPairs.includes(c.pairId));
    if (!unmatchedCard) return;

    const matchingPairUids = deck
      .filter((c) => c.pairId === unmatchedCard.pairId)
      .map((c) => c.uid);

    sound.playTap();
    setPeekIds(matchingPairUids);
    setLocked(true);

    const t = window.setTimeout(() => {
      setPeekIds([]);
      setLocked(false);
    }, 1350);
    timersRef.current.push(t);
  };

  const handleRestart = () => {
    timersRef.current.forEach((t) => window.clearTimeout(t));
    timersRef.current = [];
    sound.playTap();
    setDeck(createShuffledDeck());
    setFlippedIds([]);
    setMatchedPairs([]);
    setPeekIds([]);
    setMoves(0);
    setLocked(false);
    setSolved(false);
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

        <div className="flex items-center gap-4 text-xs font-mono text-[#54182A] tabular-nums">
          <span>
            Pairs: <strong className="text-[#7D233B]">{matchedPairs.length}/{data.cards.length}</strong>
          </span>
          <span aria-hidden="true" className="text-[#DCCBB5]">|</span>
          <span>Moves: {moves}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Left: Fatehgunj & Yearly Gift Tradition Memory Note */}
        <div className="lg:col-span-4 space-y-5">
          <div className="relative notebook-paper border border-[#DCCBB5] p-6 pl-14 vintage-card-shadow">
            <WashiTape variant="rose" className="absolute -top-3 left-8 -rotate-3" />
            <div className="flex items-center gap-2 text-xs font-mono text-[#9A7A62] mb-2.5">
              <span>Fatehgunj Memory</span>
              <HandDrawnHeart className="w-4 h-4 text-[#7D233B]" />
            </div>
            <h2 className="font-serif text-xl font-bold text-[#54182A]">{data.introHeading}</h2>
            <div className="mt-3 space-y-3 font-hand text-2xl text-[#282525] leading-snug">
              {data.memoryParagraphs.map((para, i) => (
                <p key={i} className={i === 1 ? 'text-[#7D233B] font-semibold' : ''}>
                  {para}
                </p>
              ))}
            </div>
            <p className="mt-4 pt-3 border-t border-dashed border-[#DCCBB5] text-sm text-[#54182A]/80 leading-relaxed">
              {data.introText}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={handleRestart}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#54182A] bg-[#FFFDF8] border border-[#DCCBB5] hover:border-[#7D233B] rounded-md transition-colors whitespace-nowrap"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Shuffle Cards</span>
            </button>

            {!solved && (
              <HintSystem
                hints={['Need a quick glance? Tap below to briefly peek one matching pair of keepsakes.']}
                revealedCount={1}
                onRevealNext={() => {}}
                disabled={locked}
                actionLabel="Peek One Pair"
                onAction={handlePeekHint}
              />
            )}
          </div>
        </div>

        {/* Right: 4x3 Scrapbook Memory-Matching Grid */}
        <div className="lg:col-span-8">
          <div className="bg-[#FFFDF8] border border-[#DCCBB5] p-5 sm:p-7 vintage-card-shadow">
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 sm:gap-4">
              {deck.map((card) => {
                const isMatched = matchedPairs.includes(card.pairId);
                const isRevealed =
                  isMatched || flippedIds.includes(card.uid) || peekIds.includes(card.uid);

                return (
                  <button
                    key={card.uid}
                    type="button"
                    onClick={() => handleCardClick(card)}
                    disabled={isMatched}
                    aria-label={isRevealed ? `Card showing ${card.label}` : 'Face-down scrapbook card'}
                    className="perspective-1000 h-28 sm:h-32 w-full focus-visible:outline-[#7D233B]"
                  >
                    <div
                      className={`relative w-full h-full transition-transform duration-300 preserve-3d ${
                        isRevealed ? 'rotate-y-180' : ''
                      }`}
                    >
                      {/* Card Back */}
                      <div className="absolute inset-0 backface-hidden rounded-md bg-[#7D233B] border-2 border-[#54182A] p-2 flex items-center justify-center shadow-sm hover:bg-[#6A1D32] transition-colors">
                        <div className="w-full h-full border border-[#F5EFE5]/35 rounded-sm flex flex-col items-center justify-center text-[#F5EFE5]/85">
                          <span className="font-serif italic text-lg">S</span>
                          <span className="text-[9px] font-mono tracking-widest mt-0.5 opacity-75">
                            ARCHIVE
                          </span>
                        </div>
                      </div>

                      {/* Card Front */}
                      <div
                        className={`absolute inset-0 backface-hidden rotate-y-180 rounded-md border-2 p-2.5 flex flex-col items-center justify-center gap-1.5 transition-colors ${
                          isMatched
                            ? 'bg-[#F9EFEA] border-[#7D233B]/60'
                            : peekIds.includes(card.uid)
                              ? 'bg-[#FFF9EB] border-[#9A7A62]'
                              : 'bg-[#FFFDF8] border-[#DCCBB5]'
                        }`}
                      >
                        <KeepsakeArtwork pairId={card.pairId} />
                        <span className="font-hand text-base sm:text-lg text-[#54182A] leading-none">
                          {card.label}
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Success Unlock Clue */}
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
                    <p className="text-xs font-mono text-[#7D233B]">ALL 6 KEEPSAKES MATCHED</p>
                    <p className="mt-1 font-hand text-2xl text-[#54182A] leading-snug">
                      {data.successClue}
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
        </div>
      </div>
    </section>
  );
}
