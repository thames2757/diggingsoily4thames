import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  Languages,
  Pickaxe,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
  XCircle,
} from 'lucide-react';
import { DiamondIcon } from './components/DiamondIcon';
import { GameSummaryModal } from './components/GameSummaryModal';
import { MathModal } from './components/MathModal';
import { PlayerDashboard } from './components/PlayerDashboard';
import { SoilTile } from './components/SoilTile';
import {
  LANGUAGE_OPTIONS,
  LanguageCode,
  TRANSLATIONS,
} from './i18n/translations';
import {
  BurstParticle,
  DifficultyLevel,
  GameStatus,
  MathQuestion,
  SoilBlock,
} from './types/game';
import { generateMathQuestion } from './utils/mathGenerator';
import { soundEngine } from './utils/sound';

const LEVEL_STYLES: {
  id: DifficultyLevel;
  activeClass: string;
}[] = [
  {
    id: 'easy',
    activeClass: 'bg-emerald-500 text-white border-emerald-300 shadow-[0_3px_0_#047857]',
  },
  {
    id: 'medium',
    activeClass: 'bg-amber-400 text-stone-950 border-amber-200 shadow-[0_3px_0_#b45309]',
  },
  {
    id: 'hard',
    activeClass: 'bg-rose-500 text-white border-rose-300 shadow-[0_3px_0_#be123c]',
  },
];

const GRID_ROWS = 5;
const GRID_COLS = 8;
const TOTAL_BLOCKS = GRID_ROWS * GRID_COLS;
const TOTAL_DIAMONDS = 12;
const LANGUAGE_STORAGE_KEY = 'digging_soil_lang';
const PLAYER_NAME_STORAGE_KEY = 'digging_soil_player_name';
const BEST_SCORE_STORAGE_KEY = 'digging_soil_best_score';
const GAMES_PLAYED_STORAGE_KEY = 'digging_soil_games_won';

const LAYER_COLORS = [
  '#A46936',
  '#92582A',
  '#7F4922',
  '#6C3B1A',
  '#592F14',
  '#47240F',
];

function getInitialLanguage(): LanguageCode {
  try {
    const saved = window.localStorage.getItem(LANGUAGE_STORAGE_KEY) as LanguageCode | null;
    if (saved && saved in TRANSLATIONS) {
      return saved;
    }
  } catch {
    // Ignore storage access errors
  }
  return 'en';
}

function getInitialPlayerName(): string {
  try {
    return window.localStorage.getItem(PLAYER_NAME_STORAGE_KEY) ?? '';
  } catch {
    return '';
  }
}

function getInitialStoredNumber(key: string): number {
  try {
    const raw = window.localStorage.getItem(key);
    const parsed = raw ? Number.parseInt(raw, 10) : 0;
    return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
  } catch {
    return 0;
  }
}

function createBoard(): SoilBlock[] {
  // Shuffle indices 0..TOTAL_BLOCKS-1 to place diamonds randomly
  const indices = Array.from({ length: TOTAL_BLOCKS }, (_, i) => i);
  for (let i = indices.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [indices[i], indices[j]] = [indices[j], indices[i]];
  }
  const diamondSet = new Set(indices.slice(0, TOTAL_DIAMONDS));

  const blocks: SoilBlock[] = [];
  for (let row = 0; row < GRID_ROWS; row++) {
    for (let col = 0; col < GRID_COLS; col++) {
      const idx = row * GRID_COLS + col;
      blocks.push({
        id: `block-${row}-${col}`,
        row,
        col,
        hasDiamond: diamondSet.has(idx),
        dug: false,
        diamondCollected: false,
        textureSeed: (row * 7 + col * 3 + Math.floor(Math.random() * 4)) % 4,
      });
    }
  }
  return blocks;
}

export default function App() {
  const [language, setLanguage] = useState<LanguageCode>(() => getInitialLanguage());
  const [playerName, setPlayerName] = useState<string>(() => getInitialPlayerName());
  const [bestScore, setBestScore] = useState<number>(() =>
    getInitialStoredNumber(BEST_SCORE_STORAGE_KEY)
  );
  const [gamesPlayed, setGamesPlayed] = useState<number>(() =>
    getInitialStoredNumber(GAMES_PLAYED_STORAGE_KEY)
  );
  const [level, setLevel] = useState<DifficultyLevel>('easy');
  const [blocks, setBlocks] = useState<SoilBlock[]>(() => createBoard());
  const [status, setStatus] = useState<GameStatus>('PLAYING');
  const [score, setScore] = useState(0);
  const [diamondsFound, setDiamondsFound] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [incorrectCount, setIncorrectCount] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [activeQuestion, setActiveQuestion] = useState<MathQuestion | null>(null);
  const [discoveringBlockId, setDiscoveringBlockId] = useState<string | null>(null);
  const [particles, setParticles] = useState<BurstParticle[]>([]);
  const [scoreDelta, setScoreDelta] = useState<{ id: number; text: string; positive: boolean } | null>(
    null
  );

  const timersRef = useRef<number[]>([]);
  const t = TRANSLATIONS[language];
  const displayPlayerName = playerName.trim() || t.defaultPlayerName;

  useEffect(() => {
    document.documentElement.lang = language;
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    } catch {
      // Ignore storage access errors
    }
  }, [language]);

  useEffect(() => {
    try {
      window.localStorage.setItem(PLAYER_NAME_STORAGE_KEY, playerName);
    } catch {
      // Ignore storage access errors
    }
  }, [playerName]);

  const clearPendingTimers = useCallback(() => {
    timersRef.current.forEach((tId) => window.clearTimeout(tId));
    timersRef.current = [];
  }, []);

  useEffect(() => {
    return () => {
      clearPendingTimers();
    };
  }, [clearPendingTimers]);

  const dugCount = useMemo(() => blocks.filter((b) => b.dug).length, [blocks]);
  const blocksRemaining = TOTAL_BLOCKS - dugCount;

  const handleToggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    soundEngine.setEnabled(next);
  };

  const handleRestart = (nextLevel?: DifficultyLevel) => {
    clearPendingTimers();
    if (nextLevel) {
      setLevel(nextLevel);
    }
    setBlocks(createBoard());
    setStatus('PLAYING');
    setScore(0);
    setDiamondsFound(0);
    setCorrectCount(0);
    setIncorrectCount(0);
    setActiveQuestion(null);
    setDiscoveringBlockId(null);
    setParticles([]);
    setScoreDelta(null);
  };

  const handleSelectLevel = (nextLevel: DifficultyLevel) => {
    if (nextLevel === level || status === 'DISCOVERING' || status === 'QUESTION') {
      return;
    }
    if (status === 'EXITED') {
      setLevel(nextLevel);
    } else if (dugCount === 0 && status === 'PLAYING') {
      setLevel(nextLevel);
    } else {
      handleRestart(nextLevel);
    }
  };

  const handleExit = () => {
    clearPendingTimers();
    setActiveQuestion(null);
    setDiscoveringBlockId(null);
    setParticles([]);
    setScoreDelta(null);
    setStatus('EXITED');
  };

  const spawnBurstParticles = useCallback((block: SoilBlock) => {
    const baseColor = LAYER_COLORS[block.row % LAYER_COLORS.length];
    const newParticles: BurstParticle[] = Array.from({ length: 8 }, (_, idx) => {
      const angle = (Math.PI * 2 * idx) / 8 + (Math.random() - 0.5) * 0.4;
      const dist = 26 + Math.random() * 28;
      const isSparkle = block.hasDiamond && idx % 2 === 0;
      return {
        id: `p-${block.id}-${Date.now()}-${idx}`,
        row: block.row,
        col: block.col,
        tx: Math.round(Math.cos(angle) * dist),
        ty: Math.round(Math.sin(angle) * dist - 14),
        rot: Math.round((Math.random() - 0.5) * 220),
        color: isSparkle ? '#38BDF8' : idx % 2 === 0 ? baseColor : '#D6A06C',
        size: isSparkle ? 8 : 7 + (idx % 3) * 2,
        isDiamondSparkle: isSparkle,
      };
    });

    setParticles((prev) => [...prev, ...newParticles]);

    const cleanupTimer = window.setTimeout(() => {
      const ids = new Set(newParticles.map((p) => p.id));
      setParticles((prev) => prev.filter((p) => !ids.has(p.id)));
    }, 620);
    timersRef.current.push(cleanupTimer);
  }, []);

  const completeGame = useCallback((finalScore: number) => {
    setBestScore((prev) => {
      const nextBest = Math.max(prev, finalScore);
      try {
        window.localStorage.setItem(BEST_SCORE_STORAGE_KEY, String(nextBest));
      } catch {
        // Ignore storage access errors
      }
      return nextBest;
    });
    setGamesPlayed((prev) => {
      const nextGames = prev + 1;
      try {
        window.localStorage.setItem(GAMES_PLAYED_STORAGE_KEY, String(nextGames));
      } catch {
        // Ignore storage access errors
      }
      return nextGames;
    });
    setStatus('GAME_OVER');
    soundEngine.playVictory();
  }, []);

  const handleDigBlock = (clickedBlock: SoilBlock) => {
    if (status !== 'PLAYING' || clickedBlock.dug) {
      return;
    }

    const updatedBlocks = blocks.map((b) =>
      b.id === clickedBlock.id ? { ...b, dug: true } : b
    );
    setBlocks(updatedBlocks);
    spawnBurstParticles(clickedBlock);
    soundEngine.playDig();

    const newDugCount = updatedBlocks.filter((b) => b.dug).length;

    if (clickedBlock.hasDiamond) {
      // Pause digging immediately while discovery animation plays and question appears
      setStatus('DISCOVERING');
      setDiscoveringBlockId(clickedBlock.id);
      setDiamondsFound((prev) => prev + 1);
      soundEngine.playDiamondDiscovery();

      const modalTimer = window.setTimeout(() => {
        setActiveQuestion(generateMathQuestion(level));
        setStatus('QUESTION');
      }, 520);
      timersRef.current.push(modalTimer);
    } else if (newDugCount === TOTAL_BLOCKS) {
      const endTimer = window.setTimeout(() => {
        completeGame(score);
      }, 360);
      timersRef.current.push(endTimer);
    }
  };

  const handleAnswerSubmitted = (isCorrect: boolean) => {
    if (isCorrect) {
      setScore((prev) => prev + 2);
      setCorrectCount((prev) => prev + 1);
      setScoreDelta({ id: Date.now(), text: '+2', positive: true });
      soundEngine.playCorrect();
    } else {
      setScore((prev) => Math.max(0, prev - 1));
      setIncorrectCount((prev) => prev + 1);
      setScoreDelta({ id: Date.now(), text: '-1', positive: false });
      soundEngine.playWrong();
    }

    const clearDeltaTimer = window.setTimeout(() => {
      setScoreDelta(null);
    }, 1200);
    timersRef.current.push(clearDeltaTimer);
  };

  const handleContinueDigging = () => {
    setActiveQuestion(null);
    setDiscoveringBlockId(null);

    if (dugCount >= TOTAL_BLOCKS) {
      completeGame(score);
    } else {
      setStatus('PLAYING');
    }
  };

  const isDiggingPaused = status !== 'PLAYING';

  return (
    <div className="min-h-screen bg-[#1B110A] text-amber-50 flex flex-col">
      {/* Above-Ground Sky & Title Header */}
      <header className="relative overflow-hidden bg-gradient-to-b from-sky-500 via-sky-400 to-sky-200 border-b-4 border-[#15803D] shadow-md">
        {/* Decorative Cartoon Clouds */}
        <div
          className="pointer-events-none absolute top-3 left-[6%] w-24 h-8 rounded-full bg-white/75 blur-[0.5px] animate-cloud-drift"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute top-6 right-[10%] w-28 h-9 rounded-full bg-white/65 blur-[0.5px] animate-cloud-drift"
          aria-hidden="true"
        />

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 pt-4 pb-5 flex flex-wrap items-center justify-between gap-4">
          {/* Brand Title */}
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-sky-950/20 border-2 border-white/60 shadow-sm flex items-center justify-center shrink-0">
              <DiamondIcon className="w-9 h-9 sm:w-11 sm:h-11" />
            </div>
            <div className="min-w-0">
              <h1
                className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-sky-950 drop-shadow-[0_2px_0_rgba(255,255,255,0.65)] leading-none"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                DIGGING SOIL Y4 THAMES
              </h1>
              <p className="text-xs sm:text-sm font-bold text-sky-900 mt-1">{t.subtitle}</p>
            </div>
          </div>

          {/* Action Controls: Language Switcher, Sound Toggle & Restart */}
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <label className="relative flex items-center min-h-[44px] rounded-xl bg-white border-2 border-sky-700/30 shadow-[0_3px_0_#0369a1] px-3 py-1.5 text-sky-950 font-bold text-sm cursor-pointer focus-within:ring-3 focus-within:ring-sky-900">
              <Languages className="w-4 h-4 text-sky-600 shrink-0 mr-1.5" aria-hidden="true" />
              <span className="sr-only">{t.languageLabel}</span>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value as LanguageCode)}
                aria-label={t.languageLabel}
                data-testid="language-select"
                className="bg-transparent font-bold text-sky-950 focus:outline-none cursor-pointer pr-1"
              >
                {LANGUAGE_OPTIONS.map((opt) => (
                  <option key={opt.code} value={opt.code} className="text-stone-900 bg-white">
                    {opt.nativeLabel}
                  </option>
                ))}
              </select>
            </label>

            <button
              type="button"
              onClick={handleToggleSound}
              aria-pressed={soundEnabled}
              className={`min-h-[44px] px-4 py-2 rounded-xl font-bold text-sm border-2 transition-all flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-sky-900 ${
                soundEnabled
                  ? 'bg-white text-sky-950 border-sky-700/30 shadow-[0_3px_0_#0369a1] hover:bg-sky-50 active:translate-y-0.5'
                  : 'bg-sky-950/20 text-sky-950 border-sky-900/30 shadow-[0_3px_0_rgba(12,74,110,0.3)] hover:bg-sky-950/30 active:translate-y-0.5'
              }`}
            >
              {soundEnabled ? (
                <Volume2 className="w-4 h-4 text-sky-600 shrink-0" />
              ) : (
                <VolumeX className="w-4 h-4 text-sky-900 shrink-0" />
              )}
              <span>{soundEnabled ? t.soundOn : t.soundOff}</span>
            </button>

            <button
              type="button"
              onClick={() => handleRestart()}
              className="min-h-[44px] px-4 py-2 rounded-xl font-bold text-sm bg-amber-400 hover:bg-amber-300 text-stone-950 border-2 border-amber-700/40 shadow-[0_3px_0_#b45309] active:translate-y-0.5 transition-all flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-stone-900"
            >
              <RotateCcw className="w-4 h-4 shrink-0" />
              <span>{t.restart}</span>
            </button>
          </div>
        </div>

        {/* Lush Surface Grass Border Strip */}
        <div className="h-3 w-full bg-[#22C55E] border-t-2 border-[#4ADE80]" />
      </header>

      {/* Main Underground Game Arena or Exited Screen */}
      <main className="flex-1 w-full max-w-4xl mx-auto px-4 sm:px-6 py-5 flex flex-col gap-4">
        {/* Player Name & Records Dashboard */}
        <PlayerDashboard
          playerName={playerName}
          bestScore={bestScore}
          gamesPlayed={gamesPlayed}
          t={t}
          onPlayerNameChange={setPlayerName}
        />

        {status === 'EXITED' ? (
          <section
            aria-label="Game exited"
            className="flex-1 flex items-center justify-center py-4"
          >
            <div className="animate-modal-in w-full max-w-lg rounded-3xl bg-[#26170E] border-4 border-[#4A2E1B] p-6 sm:p-8 shadow-2xl text-center">
              <div className="mx-auto w-20 h-20 rounded-2xl bg-sky-950/50 border-2 border-sky-400/50 flex items-center justify-center mb-4">
                <DiamondIcon className="w-15 h-15" />
              </div>
              <h2
                className="text-3xl sm:text-4xl font-bold text-amber-100 leading-tight"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {t.thanksForPlaying}
              </h2>
              <p className="text-sm sm:text-base font-medium text-amber-200/80 mt-2 mb-6">
                {t.exitSubtitle}
              </p>

              {/* Level Picker before starting again */}
              <div className="mb-6 text-left">
                <p className="text-xs sm:text-sm font-bold text-amber-100/90 mb-2">
                  {t.chooseLevel}
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {LEVEL_STYLES.map((option) => {
                    const isActive = level === option.id;
                    const levelCopy = t.levels[option.id];
                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => handleSelectLevel(option.id)}
                        aria-pressed={isActive}
                        className={`min-h-[46px] rounded-xl px-3 py-2 border-2 transition-all text-left flex flex-col justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-sky-300 ${
                          isActive
                            ? option.activeClass
                            : 'bg-[#1D120B] text-amber-100/85 border-[#4A2E1B] hover:border-amber-300/60 hover:bg-[#26180F]'
                        }`}
                      >
                        <span
                          className="text-sm sm:text-base font-bold leading-tight whitespace-nowrap"
                          style={{ fontFamily: 'var(--font-display)' }}
                        >
                          {levelCopy.label}
                        </span>
                        <span
                          className={`text-[11px] sm:text-xs font-semibold leading-tight truncate ${
                            isActive ? 'opacity-95' : 'text-amber-200/65'
                          }`}
                        >
                          {levelCopy.topic}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleRestart()}
                className="w-full min-h-[56px] rounded-2xl bg-emerald-500 hover:bg-emerald-600 active:translate-y-0.5 text-white font-bold text-xl shadow-[0_4px_0_#047857] transition-all flex items-center justify-center gap-2.5 cursor-pointer whitespace-nowrap"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                <Play className="w-6 h-6 fill-current" />
                <span>{t.startGame}</span>
              </button>
            </div>
          </section>
        ) : (
          <>
            {/* Game Stats Bar */}
            <section
              aria-label="Game scoreboard"
              className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3"
            >
              {/* Current Score */}
              <div className="relative rounded-2xl bg-[#2E1D12] border-2 border-[#5C3A23] px-4 py-3 flex items-center justify-between shadow-md">
                <div>
                  <p className="text-xs font-bold text-amber-200/80">{t.score}</p>
                  <p
                    className="text-2xl sm:text-3xl font-bold font-mono tabular-nums text-amber-300 leading-tight"
                    data-testid="score-value"
                  >
                    {score}
                  </p>
                </div>
                <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-400/30 flex items-center justify-center">
                  <Pickaxe className="w-5 h-5 text-amber-300" />
                </div>

                {scoreDelta && (
                  <span
                    key={scoreDelta.id}
                    className={`animate-score-delta pointer-events-none absolute -top-2 right-4 text-lg font-extrabold font-mono px-2 py-0.5 rounded-lg shadow ${
                      scoreDelta.positive
                        ? 'bg-emerald-500 text-white'
                        : 'bg-rose-500 text-white'
                    }`}
                  >
                    {scoreDelta.text}
                  </span>
                )}
              </div>

              {/* Diamonds Discovered */}
              <div className="rounded-2xl bg-[#2E1D12] border-2 border-[#5C3A23] px-4 py-3 flex items-center justify-between shadow-md">
                <div>
                  <p className="text-xs font-bold text-sky-200/80">{t.diamonds}</p>
                  <p
                    className="text-2xl sm:text-3xl font-bold font-mono tabular-nums text-sky-300 leading-tight"
                    data-testid="diamonds-value"
                  >
                    {diamondsFound}
                    <span className="text-base text-sky-200/60 font-semibold">/{TOTAL_DIAMONDS}</span>
                  </p>
                </div>
                <DiamondIcon className="w-10 h-10 shrink-0" animateSparkles={false} />
              </div>

              {/* Correct Answers */}
              <div className="rounded-2xl bg-[#2E1D12] border-2 border-[#5C3A23] px-4 py-3 flex items-center justify-between shadow-md">
                <div>
                  <p className="text-xs font-bold text-emerald-200/80">{t.correct}</p>
                  <p
                    className="text-2xl sm:text-3xl font-bold font-mono tabular-nums text-emerald-400 leading-tight"
                    data-testid="correct-value"
                  >
                    {correctCount}
                  </p>
                </div>
                <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-center">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                </div>
              </div>

              {/* Incorrect Answers */}
              <div className="rounded-2xl bg-[#2E1D12] border-2 border-[#5C3A23] px-4 py-3 flex items-center justify-between shadow-md">
                <div>
                  <p className="text-xs font-bold text-rose-200/80">{t.incorrect}</p>
                  <p
                    className="text-2xl sm:text-3xl font-bold font-mono tabular-nums text-rose-400 leading-tight"
                    data-testid="incorrect-value"
                  >
                    {incorrectCount}
                  </p>
                </div>
                <div className="w-10 h-10 rounded-xl bg-rose-500/15 border border-rose-400/30 flex items-center justify-center">
                  <XCircle className="w-5 h-5 text-rose-400" />
                </div>
              </div>
            </section>

            {/* Level Selector */}
            <section
              aria-label={t.chooseLevel}
              className="rounded-2xl bg-[#2E1D12] border-2 border-[#5C3A23] p-2.5 sm:p-3 shadow-md"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                <span className="text-xs sm:text-sm font-bold text-amber-100/90 px-1 whitespace-nowrap">
                  {t.chooseLevel}
                </span>
                <div className="grid grid-cols-3 gap-2 flex-1 max-w-2xl">
                  {LEVEL_STYLES.map((option) => {
                    const isActive = level === option.id;
                    const isDisabled = status === 'DISCOVERING' || status === 'QUESTION';
                    const levelCopy = t.levels[option.id];
                    return (
                      <button
                        key={option.id}
                        type="button"
                        disabled={isDisabled}
                        onClick={() => handleSelectLevel(option.id)}
                        aria-pressed={isActive}
                        className={`min-h-[46px] rounded-xl px-3 py-2 border-2 transition-all text-left flex flex-col justify-center focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-sky-300 ${
                          isDisabled ? 'cursor-not-allowed opacity-60' : 'cursor-pointer'
                        } ${
                          isActive
                            ? option.activeClass
                            : 'bg-[#1D120B] text-amber-100/85 border-[#4A2E1B] hover:border-amber-300/60 hover:bg-[#26180F]'
                        }`}
                      >
                        <span
                          className="text-sm sm:text-base font-bold leading-tight whitespace-nowrap"
                          style={{ fontFamily: 'var(--font-display)' }}
                        >
                          {levelCopy.label}
                        </span>
                        <span
                          className={`text-[11px] sm:text-xs font-semibold leading-tight truncate ${
                            isActive ? 'opacity-95' : 'text-amber-200/65'
                          }`}
                        >
                          {levelCopy.topic}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* Excavating Board Container */}
            <section
              aria-label="Underground digging grid"
              className="rounded-3xl bg-[#26170E] border-4 border-[#4A2E1B] p-2.5 sm:p-5 shadow-2xl flex flex-col items-center"
            >
              {/* Progress & Guidance Bar */}
              <div className="w-full max-w-[680px] flex flex-wrap items-center justify-between gap-2 mb-3.5 px-1">
                <p className="text-sm font-semibold text-amber-100/90">
                  {status === 'PLAYING'
                    ? t.promptPlay
                    : status === 'GAME_OVER'
                    ? t.promptDone
                    : t.promptDiamond}
                </p>
                <p className="text-xs sm:text-sm font-mono font-bold tabular-nums text-amber-300/90 whitespace-nowrap">
                  {blocksRemaining}{' '}
                  {blocksRemaining === 1 ? t.blockLeftSingular : t.blockLeftPlural}
                </p>
              </div>

              {/* 5x8 Soil Layers Grid (40 blocks, 12 diamonds) */}
              <div
                className={`w-full max-w-[680px] grid grid-cols-8 gap-1 sm:gap-2 p-1.5 sm:p-3 rounded-2xl bg-[#160D07] border-2 border-[#3B2314] transition-opacity duration-200 ${
                  isDiggingPaused && status !== 'DISCOVERING' ? 'opacity-75' : 'opacity-100'
                }`}
              >
                {blocks.map((block) => {
                  const tileParticles = particles.filter(
                    (p) => p.row === block.row && p.col === block.col
                  );
                  return (
                    <SoilTile
                      key={block.id}
                      block={block}
                      disabled={isDiggingPaused}
                      isDiscovering={discoveringBlockId === block.id}
                      particles={tileParticles}
                      t={t}
                      onDig={handleDigBlock}
                    />
                  );
                })}
              </div>

              {/* Quick Rules Legend */}
              <div className="w-full max-w-[680px] mt-3.5 pt-3 border-t border-white/10 flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-xs sm:text-sm font-semibold text-amber-200/80">
                <span>{t.legendCorrect}</span>
                <span aria-hidden="true">·</span>
                <span>{t.legendWrong}</span>
                <span aria-hidden="true">·</span>
                <span>{t.legendFinish(TOTAL_BLOCKS)}</span>
              </div>
            </section>
          </>
        )}
      </main>

      {/* Math Pop-Up Modal when a Diamond is Discovered */}
      {status === 'QUESTION' && activeQuestion && (
        <MathModal
          question={activeQuestion}
          playerName={displayPlayerName}
          t={t}
          onAnswerSubmitted={handleAnswerSubmitted}
          onContinue={handleContinueDigging}
        />
      )}

      {/* End-of-Game Summary Modal */}
      {status === 'GAME_OVER' && (
        <GameSummaryModal
          playerName={displayPlayerName}
          level={level}
          score={score}
          diamondsFound={diamondsFound}
          totalDiamonds={TOTAL_DIAMONDS}
          correctCount={correctCount}
          incorrectCount={incorrectCount}
          totalBlocks={TOTAL_BLOCKS}
          t={t}
          onRestart={handleRestart}
          onExit={handleExit}
        />
      )}
    </div>
  );
}
