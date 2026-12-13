import React, { useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Check, CheckCircle2, Mail, RotateCcw } from 'lucide-react';
import { ASSETS, SITE_CONTENT } from '../../config/content';
import { PolaroidFrame } from '../PolaroidFrame';
import { HintSystem } from '../HintSystem';
import { HandDrawnHeart, HandDrawnStar, WashiTape } from '../ScrapbookIllustrations';
import { sound } from '../../utils/sound';

interface Chapter06Props {
  isCompleted: boolean;
  onComplete: () => void;
  onOpenFinal: () => void;
}

type Direction = 'across' | 'down';

interface CrosswordClue {
  id: string;
  number: number;
  direction: Direction;
  answer: string;
  row: number;
  col: number;
  clue: string;
}

const GRID_ROWS = 10;
const GRID_COLS = 10;

// Mathematically verified interlocking newspaper crossword grid (zero illegal touches)
const CLUES: CrosswordClue[] = [
  {
    id: '1-down',
    number: 1,
    direction: 'down',
    answer: 'COFFEE',
    row: 0,
    col: 6,
    clue: "Ajay's cold ____ — our non-negotiable campus ritual (6)",
  },
  {
    id: '2-down',
    number: 2,
    direction: 'down',
    answer: 'SANTUSHTI',
    row: 1,
    col: 4,
    clue: 'Our go-to sweet stop on campus (9)',
  },
  {
    id: '3-across',
    number: 3,
    direction: 'across',
    answer: 'PASTA',
    row: 2,
    col: 0,
    clue: 'Our favorite comfort plate worth ordering one more of (5)',
  },
  {
    id: '4-across',
    number: 4,
    direction: 'across',
    answer: 'THEPLA',
    row: 4,
    col: 4,
    clue: 'The ultimate go-to snack Soumya & we always loved having (6)',
  },
  {
    id: '5-down',
    number: 5,
    direction: 'down',
    answer: 'GANG',
    row: 6,
    col: 1,
    clue: 'Our close ____ from Parul University (4)',
  },
  {
    id: '6-across',
    number: 6,
    direction: 'across',
    answer: 'LAUGHTER',
    row: 7,
    col: 0,
    clue: 'Endless ____ and everyday campus moments in our little world (8)',
  },
];

interface CellInfo {
  r: number;
  c: number;
  solution: string;
  number?: number;
  clueIds: string[];
}

function cellKey(r: number, c: number) {
  return `${r},${c}`;
}

function buildSolutionMap(): Map<string, CellInfo> {
  const map = new Map<string, CellInfo>();

  for (const clue of CLUES) {
    for (let i = 0; i < clue.answer.length; i++) {
      const r = clue.direction === 'down' ? clue.row + i : clue.row;
      const c = clue.direction === 'across' ? clue.col + i : clue.col;
      const key = cellKey(r, c);
      const existing = map.get(key);

      if (existing) {
        existing.clueIds.push(clue.id);
        if (i === 0) existing.number = clue.number;
      } else {
        map.set(key, {
          r,
          c,
          solution: clue.answer[i],
          number: i === 0 ? clue.number : undefined,
          clueIds: [clue.id],
        });
      }
    }
  }
  return map;
}

const SOLUTION_MAP = buildSolutionMap();

function getClueCells(clue: CrosswordClue): { r: number; c: number; key: string }[] {
  return Array.from({ length: clue.answer.length }, (_, i) => {
    const r = clue.direction === 'down' ? clue.row + i : clue.row;
    const c = clue.direction === 'across' ? clue.col + i : clue.col;
    return { r, c, key: cellKey(r, c) };
  });
}

function buildInitialEntries(prefill: boolean): Record<string, string> {
  const entries: Record<string, string> = {};
  SOLUTION_MAP.forEach((cell, key) => {
    entries[key] = prefill ? cell.solution : '';
  });
  return entries;
}

export function Chapter06LittleWorld({ isCompleted, onComplete, onOpenFinal }: Chapter06Props) {
  const data = SITE_CONTENT.chapter6;
  const meta = SITE_CONTENT.chapters[5];

  const [entries, setEntries] = useState<Record<string, string>>(() =>
    buildInitialEntries(isCompleted)
  );
  const [activeClueId, setActiveClueId] = useState<string>('3-across');
  const [activeKey, setActiveKey] = useState<string>(cellKey(2, 0));
  const [checkedWrongKeys, setCheckedWrongKeys] = useState<Set<string>>(new Set());
  const [feedback, setFeedback] = useState<string>('');
  const [solved, setSolved] = useState<boolean>(isCompleted);

  const inputRefs = useRef<Record<string, HTMLInputElement | null>>({});

  const activeClue = useMemo(
    () => CLUES.find((c) => c.id === activeClueId) ?? CLUES[0],
    [activeClueId]
  );

  const activeWordKeys = useMemo(
    () => new Set(getClueCells(activeClue).map((cell) => cell.key)),
    [activeClue]
  );

  const solvedClueIds = useMemo(() => {
    const done = new Set<string>();
    for (const clue of CLUES) {
      const cells = getClueCells(clue);
      const isWordRight = cells.every(
        (cell, i) => (entries[cell.key] || '').toUpperCase() === clue.answer[i]
      );
      if (isWordRight) done.add(clue.id);
    }
    return done;
  }, [entries]);

  const checkAllSolved = (nextEntries: Record<string, string>) => {
    let allCorrect = true;
    SOLUTION_MAP.forEach((cell, key) => {
      if ((nextEntries[key] || '').toUpperCase() !== cell.solution) {
        allCorrect = false;
      }
    });
    if (allCorrect) {
      sound.playSuccess();
      setSolved(true);
      setCheckedWrongKeys(new Set());
      setFeedback('');
      onComplete();
    }
  };

  const focusCell = (key: string) => {
    setActiveKey(key);
    window.requestAnimationFrame(() => {
      inputRefs.current[key]?.focus();
    });
  };

  const handleSelectClue = (clue: CrosswordClue) => {
    sound.playTap();
    setActiveClueId(clue.id);
    const cells = getClueCells(clue);
    const firstEmpty = cells.find((cell) => !entries[cell.key]);
    focusCell((firstEmpty ?? cells[0]).key);
  };

  const handleCellClick = (cell: CellInfo) => {
    const key = cellKey(cell.r, cell.c);
    if (key === activeKey && cell.clueIds.length > 1) {
      // Toggle direction on intersection cell
      const otherClueId = cell.clueIds.find((id) => id !== activeClueId);
      if (otherClueId) setActiveClueId(otherClueId);
    } else if (!cell.clueIds.includes(activeClueId)) {
      setActiveClueId(cell.clueIds[0]);
    }
    setActiveKey(key);
  };

  const handleInputChange = (cell: CellInfo, rawValue: string) => {
    if (solved) return;
    const key = cellKey(cell.r, cell.c);
    const letter = rawValue.toUpperCase().replace(/[^A-Z]/g, '').slice(-1);

    const nextEntries = { ...entries, [key]: letter };
    setEntries(nextEntries);
    setFeedback('');

    if (checkedWrongKeys.has(key)) {
      const nextWrong = new Set(checkedWrongKeys);
      nextWrong.delete(key);
      setCheckedWrongKeys(nextWrong);
    }

    if (letter) {
      sound.playTap();
      // Auto-advance along the active word
      const cells = getClueCells(activeClue);
      const idx = cells.findIndex((c) => c.key === key);
      if (idx !== -1 && idx + 1 < cells.length) {
        focusCell(cells[idx + 1].key);
      }
    }

    checkAllSolved(nextEntries);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, cell: CellInfo) => {
    if (solved) return;
    const key = cellKey(cell.r, cell.c);
    const cells = getClueCells(activeClue);
    const idx = cells.findIndex((c) => c.key === key);

    if (e.key === 'Backspace') {
      if (!entries[key] && idx > 0) {
        e.preventDefault();
        const prevKey = cells[idx - 1].key;
        setEntries((prev) => ({ ...prev, [prevKey]: '' }));
        focusCell(prevKey);
      }
      return;
    }

    const step = (dr: number, dc: number) => {
      const nr = cell.r + dr;
      const nc = cell.c + dc;
      const nextKey = cellKey(nr, nc);
      const nextCell = SOLUTION_MAP.get(nextKey);
      if (nextCell) {
        e.preventDefault();
        if (!nextCell.clueIds.includes(activeClueId)) {
          setActiveClueId(nextCell.clueIds[0]);
        }
        focusCell(nextKey);
      }
    };

    if (e.key === 'ArrowRight') step(0, 1);
    else if (e.key === 'ArrowLeft') step(0, -1);
    else if (e.key === 'ArrowDown') step(1, 0);
    else if (e.key === 'ArrowUp') step(-1, 0);
  };

  const handleCheckGrid = () => {
    if (solved) return;
    const wrong = new Set<string>();
    let filledCount = 0;

    SOLUTION_MAP.forEach((cell, key) => {
      const val = (entries[key] || '').toUpperCase();
      if (val) {
        filledCount++;
        if (val !== cell.solution) wrong.add(key);
      }
    });

    setCheckedWrongKeys(wrong);
    if (wrong.size > 0) {
      sound.playError();
      setFeedback(
        `${wrong.size} filled ${wrong.size === 1 ? 'box needs' : 'boxes need'} another look (highlighted in rose).`
      );
    } else if (filledCount < SOLUTION_MAP.size) {
      sound.playTap();
      setFeedback('Every letter filled so far is spot-on! Keep filling the remaining empty boxes.');
    } else {
      checkAllSolved(entries);
    }
  };

  const handleRevealLetter = () => {
    if (solved) return;
    const activeCells = getClueCells(activeClue);
    const targetInWord = activeCells.find(
      (c) => (entries[c.key] || '').toUpperCase() !== SOLUTION_MAP.get(c.key)?.solution
    );

    let targetKey = targetInWord?.key;
    if (!targetKey) {
      for (const [k, cell] of SOLUTION_MAP.entries()) {
        if ((entries[k] || '').toUpperCase() !== cell.solution) {
          targetKey = k;
          break;
        }
      }
    }

    if (!targetKey) return;
    const solutionLetter = SOLUTION_MAP.get(targetKey)!.solution;
    const nextEntries = { ...entries, [targetKey]: solutionLetter };

    sound.playCollect();
    setEntries(nextEntries);
    const nextWrong = new Set(checkedWrongKeys);
    nextWrong.delete(targetKey);
    setCheckedWrongKeys(nextWrong);
    setFeedback(`Hint: Revealed the letter "${solutionLetter}"!`);
    focusCell(targetKey);
    checkAllSolved(nextEntries);
  };

  const handleClearGrid = () => {
    sound.playTap();
    setEntries(buildInitialEntries(false));
    setCheckedWrongKeys(new Set());
    setFeedback('');
    setSolved(false);
    setActiveClueId('3-across');
    focusCell(cellKey(2, 0));
  };

  const acrossClues = CLUES.filter((c) => c.direction === 'across');
  const downClues = CLUES.filter((c) => c.direction === 'down');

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
        <span className="font-mono text-xs text-[#7D233B] tabular-nums">
          Words Solved: {solvedClueIds.size}/{CLUES.length}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Left: Vintage Newspaper Crossword Clipping */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-7"
        >
          <div className="relative bg-[#FAF6EE] border border-[#282525]/25 p-5 sm:p-7 vintage-card-shadow">
            <WashiTape variant="rose" className="absolute -top-3 left-10 -rotate-2" />

            {/* Newspaper Masthead */}
            <div className="border-y-2 border-[#282525] py-2.5 text-center mb-5">
              <p className="font-serif text-xl sm:text-2xl font-bold tracking-[0.14em] text-[#282525]">
                {data.newspaperTitle}
              </p>
              <p className="font-mono text-[11px] text-[#7D233B] mt-0.5 tracking-wide">
                {data.newspaperSubtitle}
              </p>
            </div>

            {/* Active Clue Banner */}
            <div className="mb-4 bg-[#FFFDF8] border border-[#DCCBB5] rounded-sm px-3.5 py-2.5 flex items-center justify-between gap-3">
              <p className="text-xs sm:text-sm text-[#282525]">
                <strong className="font-mono text-[#7D233B] mr-2 uppercase">
                  {activeClue.number} {activeClue.direction}:
                </strong>
                {activeClue.clue}
              </p>
            </div>

            {/* 10x10 Classic Newspaper Crossword Grid */}
            <div
              className="w-full max-w-[440px] mx-auto grid grid-cols-10 border-2 border-[#282525] bg-[#282525] gap-[1px] select-none"
              role="grid"
              aria-label="Our Little World newspaper crossword grid"
            >
              {Array.from({ length: GRID_ROWS }).map((_, r) =>
                Array.from({ length: GRID_COLS }).map((__, c) => {
                  const key = cellKey(r, c);
                  const cell = SOLUTION_MAP.get(key);

                  if (!cell) {
                    return (
                      <div
                        key={key}
                        aria-hidden="true"
                        className="aspect-square bg-[#2E2528]"
                      />
                    );
                  }

                  const isActiveCell = key === activeKey;
                  const isInActiveWord = activeWordKeys.has(key);
                  const isWrong = checkedWrongKeys.has(key);

                  return (
                    <div
                      key={key}
                      onClick={() => handleCellClick(cell)}
                      className={`relative aspect-square transition-colors ${
                        isActiveCell
                          ? 'bg-[#F3D8D6]'
                          : isWrong
                            ? 'bg-[#FBE2E2]'
                            : isInActiveWord
                              ? 'bg-[#FAF0E6]'
                              : 'bg-[#FFFDF8]'
                      }`}
                    >
                      {cell.number !== undefined && (
                        <span
                          aria-hidden="true"
                          className="absolute top-[1px] left-[2px] font-mono text-[8px] sm:text-[9px] font-bold text-[#54182A] leading-none pointer-events-none"
                        >
                          {cell.number}
                        </span>
                      )}
                      <input
                        ref={(el) => {
                          inputRefs.current[key] = el;
                        }}
                        type="text"
                        inputMode="text"
                        maxLength={2}
                        autoComplete="off"
                        autoCorrect="off"
                        spellCheck={false}
                        disabled={solved}
                        value={entries[key] || ''}
                        onFocus={() => handleCellClick(cell)}
                        onChange={(e) => handleInputChange(cell, e.target.value)}
                        onKeyDown={(e) => handleKeyDown(e, cell)}
                        aria-label={`Row ${r + 1} Column ${c + 1}${cell.number ? `, clue ${cell.number}` : ''}`}
                        className={`w-full h-full bg-transparent text-center font-mono text-sm sm:text-base font-bold uppercase focus:outline-none caret-transparent ${
                          isWrong
                            ? 'text-[#B91C1C]'
                            : solved
                              ? 'text-[#7D233B]'
                              : 'text-[#282525]'
                        }`}
                      />
                    </div>
                  );
                })
              )}
            </div>

            {/* Crossword Action Controls */}
            <div className="mt-5 flex flex-wrap items-center justify-between gap-2.5">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleCheckGrid}
                  disabled={solved}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-medium bg-[#7D233B] hover:bg-[#54182A] text-[#FFFDF8] rounded transition-colors disabled:opacity-50 whitespace-nowrap"
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>Check Grid</span>
                </button>
                <button
                  type="button"
                  onClick={handleClearGrid}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#54182A] hover:bg-[#EAE0D2] rounded transition-colors whitespace-nowrap"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Clear</span>
                </button>
              </div>

              {!solved && (
                <HintSystem
                  hints={[
                    'Stuck on a word? Tap the button below to reveal one letter inside your selected clue.',
                  ]}
                  revealedCount={1}
                  onRevealNext={() => {}}
                  actionLabel="Reveal 1 Letter"
                  onAction={handleRevealLetter}
                />
              )}
            </div>

            {feedback && (
              <p className="mt-3 text-xs sm:text-sm font-medium text-[#7D233B]">{feedback}</p>
            )}

            {/* Newspaper-Style Two-Column Across & Down Clues */}
            <div className="mt-6 pt-5 border-t border-[#282525]/25 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <h2 className="font-serif text-sm font-bold tracking-widest uppercase text-[#282525] border-b border-[#282525]/30 pb-1.5 mb-2.5">
                  Across
                </h2>
                <ul className="space-y-2">
                  {acrossClues.map((clue) => {
                    const isSelected = clue.id === activeClueId;
                    const isDone = solvedClueIds.has(clue.id);
                    return (
                      <li key={clue.id}>
                        <button
                          type="button"
                          onClick={() => handleSelectClue(clue)}
                          className={`w-full text-left text-xs sm:text-sm px-2.5 py-1.5 rounded transition-colors flex items-start gap-2 ${
                            isSelected
                              ? 'bg-[#F3E5DF] text-[#54182A] font-medium'
                              : 'hover:bg-[#EFE7DA] text-[#282525]/85'
                          }`}
                        >
                          <span className="font-mono font-bold text-[#7D233B] shrink-0">
                            {clue.number}.
                          </span>
                          <span className={isDone ? 'line-through opacity-65' : ''}>{clue.clue}</span>
                          {isDone && <CheckCircle2 className="w-3.5 h-3.5 text-[#7D233B] shrink-0 mt-0.5 ml-auto" />}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div>
                <h2 className="font-serif text-sm font-bold tracking-widest uppercase text-[#282525] border-b border-[#282525]/30 pb-1.5 mb-2.5">
                  Down
                </h2>
                <ul className="space-y-2">
                  {downClues.map((clue) => {
                    const isSelected = clue.id === activeClueId;
                    const isDone = solvedClueIds.has(clue.id);
                    return (
                      <li key={clue.id}>
                        <button
                          type="button"
                          onClick={() => handleSelectClue(clue)}
                          className={`w-full text-left text-xs sm:text-sm px-2.5 py-1.5 rounded transition-colors flex items-start gap-2 ${
                            isSelected
                              ? 'bg-[#F3E5DF] text-[#54182A] font-medium'
                              : 'hover:bg-[#EFE7DA] text-[#282525]/85'
                          }`}
                        >
                          <span className="font-mono font-bold text-[#7D233B] shrink-0">
                            {clue.number}.
                          </span>
                          <span className={isDone ? 'line-through opacity-65' : ''}>{clue.clue}</span>
                          {isDone && <CheckCircle2 className="w-3.5 h-3.5 text-[#7D233B] shrink-0 mt-0.5 ml-auto" />}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>

            {/* Solved Celebration & Final Locked Envelope Unlock */}
            {solved && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="mt-7 pt-6 border-t border-dashed border-[#7D233B]/45"
              >
                <div className="bg-[#54182A] text-[#FFFDF8] rounded-md p-6 text-center space-y-4">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#7D233B] border border-[#D6A1A1]/60 mx-auto">
                    <Mail className="w-6 h-6 text-[#F5EFE5]" />
                  </div>

                  <p className="font-hand text-3xl sm:text-4xl text-[#FFFDF8] leading-snug">
                    {data.successMessage}
                  </p>
                  <p className="text-sm text-[#F5EFE5]/80 max-w-md mx-auto">
                    {data.lockedEnvelopeNote}
                  </p>

                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        sound.playEnvelopeOpen();
                        onOpenFinal();
                      }}
                      className="inline-flex items-center gap-2.5 bg-[#FFFDF8] hover:bg-[#F5EFE5] text-[#54182A] font-semibold px-7 py-3.5 rounded-md text-base transition-all shadow-md whitespace-nowrap"
                    >
                      <span>{data.finalButtonLabel}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>

        {/* Right: Parul University Friends Sticker + Scrapbook Memory Clues */}
        <motion.aside
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="lg:col-span-5 space-y-6"
        >
          <div className="max-w-md mx-auto">
            <PolaroidFrame
              src={ASSETS.chapter6FriendsSticker}
              alt="Parul University friends group sticker illustration"
              caption={data.friendsCaption}
              rotation="rotate-1"
              tapeVariant="cream"
              tapePosition="top-center"
              isSticker={true}
              aspectClass="aspect-[4/4]"
            />
          </div>

          <div className="relative notebook-paper border border-[#DCCBB5] p-6 pl-12 vintage-card-shadow">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <HandDrawnHeart className="w-4 h-4 text-[#7D233B]" />
                <h3 className="font-serif text-lg font-bold text-[#54182A]">
                  Little Things That Made Our World
                </h3>
              </div>
              <HandDrawnStar className="w-4 h-4 text-[#9A7A62]" />
            </div>

            <p className="text-sm text-[#282525]/80 leading-relaxed mb-4">{data.introText}</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { clueId: '5-down', label: '5 Down', ...data.annotations[0] },
                { clueId: '4-across', label: '4 Across', ...data.annotations[1] },
                { clueId: '2-down', label: '2 Down', ...data.annotations[2] },
                { clueId: '1-down', label: '1 Down', ...data.annotations[3] },
                { clueId: '3-across', label: '3 Across', ...data.annotations[4] },
                { clueId: '6-across', label: '6 Across', ...data.annotations[5] },
              ].map((item) => {
                const isRevealed = solved || solvedClueIds.has(item.clueId);
                return (
                  <div
                    key={item.clueId}
                    className={`border rounded-sm px-3 py-2.5 transition-colors ${
                      isRevealed
                        ? 'bg-[#F9EFEA] border-[#7D233B]/45'
                        : 'bg-[#FFFDF8]/75 border-dashed border-[#DCCBB5]'
                    }`}
                  >
                    {isRevealed ? (
                      <>
                        <p className="font-hand text-2xl font-semibold text-[#7D233B] leading-tight">
                          {item.title}
                        </p>
                        <p className="mt-0.5 text-xs text-[#54182A]/80 leading-snug">{item.note}</p>
                      </>
                    ) : (
                      <>
                        <p className="font-mono text-xs text-[#9A7A62]">LOCKED · {item.label}</p>
                        <p className="mt-1 font-hand text-xl text-[#9A7A62]/85 leading-tight">
                          Solve {item.label} to unlock
                        </p>
                      </>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </motion.aside>
      </div>
    </section>
  );
}
