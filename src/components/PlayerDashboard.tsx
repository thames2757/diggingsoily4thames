import React from 'react';
import { Award, Trophy, User, X } from 'lucide-react';
import { Translations } from '../i18n/translations';

interface PlayerDashboardProps {
  playerName: string;
  bestScore: number;
  gamesPlayed: number;
  t: Translations;
  onPlayerNameChange: (name: string) => void;
}

export const PlayerDashboard: React.FC<PlayerDashboardProps> = ({
  playerName,
  bestScore,
  gamesPlayed,
  t,
  onPlayerNameChange,
}) => {
  const displayPlayerName = playerName.trim() || t.defaultPlayerName;

  return (
    <section
      aria-label={t.playerDashboard}
      className="rounded-2xl bg-[#2E1D12] border-2 border-[#5C3A23] px-4 py-3.5 shadow-md"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3.5">
        {/* Player Identity & Name Input */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 flex-1 min-w-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-11 h-11 rounded-xl bg-sky-500/20 border border-sky-400/40 flex items-center justify-center shrink-0">
              <User className="w-5 h-5 text-sky-300" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-bold text-amber-200/80">{t.playerDashboard}</p>
              <p
                className="text-base sm:text-lg font-bold text-amber-50 truncate"
                style={{ fontFamily: 'var(--font-display)' }}
                data-testid="player-greeting"
              >
                {t.playerGreeting(displayPlayerName)}
              </p>
            </div>
          </div>

          <div className="flex-1 max-w-xs">
            <label htmlFor="player-name-input" className="sr-only">
              {t.playerNameLabel}
            </label>
            <div className="relative flex items-center">
              <input
                id="player-name-input"
                type="text"
                maxLength={24}
                value={playerName}
                onChange={(e) => onPlayerNameChange(e.target.value)}
                placeholder={t.playerNamePlaceholder}
                data-testid="player-name-input"
                className="w-full min-h-[44px] rounded-xl bg-[#1D120B] border-2 border-[#4A2E1B] focus:border-sky-400 px-3.5 pr-11 py-2 text-sm sm:text-base font-bold text-amber-50 placeholder:text-amber-200/45 focus:outline-none focus-visible:ring-3 focus-visible:ring-sky-400/60 transition-colors"
              />
              {playerName.length > 0 && (
                <button
                  type="button"
                  onClick={() => onPlayerNameChange('')}
                  aria-label={t.clearNameAria}
                  data-testid="clear-player-name"
                  className="absolute right-0.5 w-10 h-10 rounded-lg flex items-center justify-center text-amber-200/70 hover:text-amber-50 hover:bg-white/10 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Lifetime Player Records */}
        <div className="flex items-center gap-5 sm:gap-6 border-t md:border-t-0 md:border-l border-white/10 pt-2.5 md:pt-0 md:pl-5 shrink-0">
          <div className="flex items-center gap-2.5">
            <Trophy className="w-5 h-5 text-amber-300 shrink-0" aria-hidden="true" />
            <div>
              <p className="text-xs font-bold text-amber-200/75 whitespace-nowrap">{t.bestScore}</p>
              <p
                className="text-lg sm:text-xl font-bold font-mono tabular-nums text-amber-300 leading-tight"
                data-testid="best-score-value"
              >
                {bestScore}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <Award className="w-5 h-5 text-emerald-400 shrink-0" aria-hidden="true" />
            <div>
              <p className="text-xs font-bold text-emerald-200/75 whitespace-nowrap">
                {t.gamesPlayed}
              </p>
              <p
                className="text-lg sm:text-xl font-bold font-mono tabular-nums text-emerald-300 leading-tight"
                data-testid="games-played-value"
              >
                {gamesPlayed}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
