import React from 'react';
import { LogOut, RotateCcw, Trophy } from 'lucide-react';
import { Translations } from '../i18n/translations';
import { DifficultyLevel } from '../types/game';
import { DiamondIcon } from './DiamondIcon';

interface GameSummaryModalProps {
  playerName: string;
  level: DifficultyLevel;
  score: number;
  diamondsFound: number;
  totalDiamonds: number;
  correctCount: number;
  incorrectCount: number;
  totalBlocks: number;
  t: Translations;
  onRestart: (nextLevel?: DifficultyLevel) => void;
  onExit: () => void;
}

export const GameSummaryModal: React.FC<GameSummaryModalProps> = ({
  playerName,
  level,
  score,
  diamondsFound,
  totalDiamonds,
  correctCount,
  incorrectCount,
  totalBlocks,
  t,
  onRestart,
  onExit,
}) => {
  const totalAnswered = correctCount + incorrectCount;
  const accuracy = totalAnswered > 0 ? Math.round((correctCount / totalAnswered) * 100) : 0;

  let encouragement = t.encouragements.default;
  if (accuracy === 100 && totalAnswered > 0) {
    encouragement = t.encouragements.perfect;
  } else if (accuracy >= 75) {
    encouragement = t.encouragements.great;
  } else if (accuracy >= 50) {
    encouragement = t.encouragements.good;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/80 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="summary-modal-title"
    >
      <div className="animate-modal-in w-full max-w-md rounded-3xl bg-[#FFFDF7] text-stone-900 shadow-2xl border-4 border-amber-400 overflow-hidden">
        {/* Celebration Header */}
        <div className="bg-gradient-to-b from-amber-400 to-amber-500 px-6 py-6 text-stone-950 text-center relative">
          <div className="mx-auto w-16 h-16 rounded-2xl bg-white/85 shadow-md flex items-center justify-center mb-3">
            <Trophy className="w-9 h-9 text-amber-600" />
          </div>
          <h2
            id="summary-modal-title"
            className="text-3xl font-bold leading-tight"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {t.allSoilDug}
          </h2>
          <p
            className="text-base sm:text-lg font-bold text-amber-950 mt-1"
            data-testid="summary-player-name"
          >
            {t.wellDonePlayer(playerName)}
          </p>
          <p className="text-sm font-semibold text-amber-950/85 mt-0.5">{encouragement}</p>
        </div>

        {/* Summary Metrics */}
        <div className="p-6">
          <div className="rounded-2xl bg-sky-50 border-2 border-sky-200 p-4 text-center mb-4">
            <p className="text-xs font-bold text-sky-700 mb-0.5">
              {t.levels[level].summaryName}
            </p>
            <p className="text-sm font-bold text-sky-800">{t.finalScore}</p>
            <p
              className="text-5xl font-bold text-sky-600 tabular-nums mt-1"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {score}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 mb-5">
            <div className="rounded-2xl bg-stone-100 border border-stone-200 p-3.5 flex items-center gap-3">
              <DiamondIcon className="w-9 h-9 shrink-0" animateSparkles={false} />
              <div>
                <p className="text-xs font-semibold text-stone-600">{t.diamonds}</p>
                <p className="text-xl font-bold font-mono tabular-nums text-stone-900">
                  {diamondsFound}/{totalDiamonds}
                </p>
              </div>
            </div>

            <div className="rounded-2xl bg-stone-100 border border-stone-200 p-3.5">
              <p className="text-xs font-semibold text-stone-600">{t.accuracy}</p>
              <p className="text-xl font-bold font-mono tabular-nums text-stone-900 mt-0.5">
                {accuracy}%
              </p>
            </div>

            <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-3.5">
              <p className="text-xs font-semibold text-emerald-800">{t.correctPointsLabel}</p>
              <p className="text-xl font-bold font-mono tabular-nums text-emerald-700 mt-0.5">
                {correctCount}
              </p>
            </div>

            <div className="rounded-2xl bg-rose-50 border border-rose-200 p-3.5">
              <p className="text-xs font-semibold text-rose-800">{t.incorrectPointsLabel}</p>
              <p className="text-xl font-bold font-mono tabular-nums text-rose-700 mt-0.5">
                {incorrectCount}
              </p>
            </div>
          </div>

          <p className="text-center text-sm text-stone-600 font-medium mb-4">
            {t.excavatedSummary(totalBlocks)}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => onRestart()}
              className="w-full min-h-[54px] rounded-2xl bg-emerald-500 hover:bg-emerald-600 active:translate-y-0.5 text-white font-bold text-lg shadow-[0_4px_0_#047857] transition-all flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              <RotateCcw className="w-5 h-5 shrink-0" />
              <span>{t.playAgain}</span>
            </button>

            <button
              type="button"
              onClick={onExit}
              className="w-full min-h-[54px] rounded-2xl bg-stone-200 hover:bg-stone-300 active:translate-y-0.5 text-stone-800 font-bold text-lg shadow-[0_4px_0_#a8a29e] transition-all flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              <LogOut className="w-5 h-5 shrink-0" />
              <span>{t.exit}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
