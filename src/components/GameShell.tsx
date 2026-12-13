import {Heart, RotateCcw, Volume2, VolumeX} from 'lucide-react';
import React from 'react';
import {getRelatedGames} from '../data/games';
import {usePlayerStats} from '../hooks/usePlayerStats';
import {GameDefinition} from '../types/game';
import {AdSlot} from './AdSlot';
import {Breadcrumbs} from './Breadcrumbs';
import {GameArt} from './GameArt';
import {GameCard} from './GameCard';
import {ShareButton} from './ShareButton';

interface GameShellProps {
  game: GameDefinition;
  currentScore: number;
  scoreDisplay?: string;
  bestOverride?: string;
  shareMessage?: string;
  onRestart?: () => void;
  showSoundToggle?: boolean;
  children: React.ReactNode;
}

export function GameShell({
  game,
  currentScore,
  scoreDisplay,
  bestOverride,
  shareMessage,
  onRestart,
  showSoundToggle = false,
  children,
}: GameShellProps) {
  const {state, toggleFavorite, toggleSoundMuted} = usePlayerStats();
  const gameStats = state.stats[game.slug];
  const isFav = state.favorites.includes(game.slug);
  const related = getRelatedGames(game.slug);

  const displayedBest =
    bestOverride ?? `${gameStats?.bestScore ?? 0} ${game.scoreUnit}`;

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 py-6 sm:py-8">
      <Breadcrumbs
        items={[
          {label: 'Home', to: '/'},
          {label: 'All Games', to: '/games'},
          {label: game.name},
        ]}
      />

      {/* Safe Ad Placement Above Game Area */}
      <AdSlot placement="game-top" className="mt-2 mb-6" />

      {/* Game Header & Score HUD */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#181826] p-5 sm:p-6 shadow-xs mb-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="flex items-start gap-4">
            <GameArt slug={game.slug} className="w-14 h-14 shrink-0" />
            <div>
              <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {game.category} · {gameStats?.gamesPlayed ?? 0} played locally
              </div>
              <h1 className="mt-0.5 text-2xl sm:text-3xl font-extrabold text-[#202033] dark:text-white tracking-tight">
                {game.name}
              </h1>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300 max-w-xl">
                {game.shortDescription}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <div className="rounded-xl bg-slate-100 dark:bg-[#212134] px-4 py-2 text-center min-w-[92px]">
              <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                Current
              </div>
              <div className="text-lg font-bold font-mono-nums text-[#202033] dark:text-white">
                {scoreDisplay ?? `${currentScore} ${game.scoreUnit}`}
              </div>
            </div>

            <div className="rounded-xl bg-[#7657F6]/10 dark:bg-[#7657F6]/20 px-4 py-2 text-center min-w-[92px]">
              <div className="text-[11px] font-medium text-[#7657F6] dark:text-[#A18CFF]">
                Personal Best
              </div>
              <div className="text-lg font-bold font-mono-nums text-[#7657F6] dark:text-[#A18CFF]">
                {displayedBest}
              </div>
            </div>
          </div>
        </div>

        {/* Action Toolbar */}
        <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            {onRestart && (
              <button
                type="button"
                onClick={onRestart}
                className="inline-flex items-center gap-2 rounded-xl bg-[#7657F6] hover:bg-[#6444E8] px-4 py-2.5 text-sm font-semibold text-white transition-colors cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Restart</span>
              </button>
            )}

            <ShareButton
              gameName={game.name}
              score={Math.max(currentScore, gameStats?.bestScore ?? 0)}
              scoreUnit={game.scoreUnit}
              urlPath={`/games/${game.slug}`}
              customMessage={shareMessage}
            />
          </div>

          <div className="flex items-center gap-2">
            {showSoundToggle && (
              <button
                type="button"
                onClick={toggleSoundMuted}
                aria-label={state.soundMuted ? 'Unmute game audio' : 'Mute game audio'}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#212134] px-3 py-2 text-sm font-medium text-slate-700 dark:text-slate-200 hover:border-[#7657F6]/50 cursor-pointer"
              >
                {state.soundMuted ? (
                  <>
                    <VolumeX className="w-4 h-4 text-slate-400" />
                    <span>Muted</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="w-4 h-4 text-[#20C9A6]" />
                    <span>Sound On</span>
                  </>
                )}
              </button>
            )}

            <button
              type="button"
              onClick={() => toggleFavorite(game.slug)}
              aria-pressed={isFav}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-sm font-medium transition-colors cursor-pointer ${
                isFav
                  ? 'border-[#FFB84D]/70 bg-[#FFB84D]/12 text-[#D97706] dark:text-[#FFB84D]'
                  : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-[#212134] text-slate-700 dark:text-slate-200 hover:border-[#7657F6]/50'
              }`}
            >
              <Heart className={`w-4 h-4 ${isFav ? 'fill-current' : ''}`} />
              <span>{isFav ? 'Saved' : 'Favorite'}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Playable Game Stage — strictly isolated from ads */}
      <section
        aria-label={`${game.name} game board`}
        className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#181826] p-4 sm:p-6 shadow-xs"
      >
        {children}
      </section>

      {/* Safe Ad Placement Below Game Area */}
      <AdSlot placement="game-bottom" className="my-8" />

      {/* Game Overview & Instructions */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#181826] p-5 sm:p-7 mb-10">
        <h2 className="text-xl font-bold text-[#202033] dark:text-white">
          How to Play {game.name}
        </h2>
        <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
          {game.intro}
        </p>
        <ol className="mt-4 space-y-2.5 text-sm sm:text-base text-slate-700 dark:text-slate-200 list-decimal list-inside">
          {game.instructions.map((step, index) => (
            <li key={index} className="leading-relaxed">
              {step}
            </li>
          ))}
        </ol>
      </section>

      {/* Related Games */}
      <section aria-labelledby="related-games-heading">
        <h2
          id="related-games-heading"
          className="text-xl font-bold text-[#202033] dark:text-white mb-4"
        >
          More Games You Might Like
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {related.map((rel) => (
            <GameCard key={rel.slug} game={rel} />
          ))}
        </div>
      </section>
    </div>
  );
}
