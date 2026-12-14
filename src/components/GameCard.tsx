import {Heart} from 'lucide-react';
import {usePlayerStats} from '../hooks/usePlayerStats';
import {Link} from '../hooks/useRouter';
import {GameDefinition} from '../types/game';
import {GameArt} from './GameArt';

interface GameCardProps {
  game: GameDefinition;
}

export function GameCard({game}: GameCardProps) {
  const {state, toggleFavorite} = usePlayerStats();
  const isFav = state.favorites.includes(game.slug);
  const stats = state.stats[game.slug];
  const bestScore = stats?.bestScore ?? 0;

  return (
    <article className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#181826] p-5 shadow-xs hover:shadow-md hover:border-[#7657F6]/45 dark:hover:border-[#7657F6]/50 transition-all duration-150">
      <div>
        <div className="flex items-start justify-between gap-3 mb-4">
          <Link
            to={`/games/${game.slug}`}
            className="inline-flex rounded-xl focus-visible:outline-2 focus-visible:outline-[#7657F6]"
            aria-label={`Open ${game.name}`}
          >
            <GameArt slug={game.slug} className="w-13 h-13 transition-transform duration-150 group-hover:scale-105" />
          </Link>
          <button
            type="button"
            onClick={() => toggleFavorite(game.slug)}
            aria-label={isFav ? `Remove ${game.name} from favorites` : `Save ${game.name} to favorites`}
            aria-pressed={isFav}
            className={`inline-flex h-9 w-9 items-center justify-center rounded-xl border transition-colors cursor-pointer shrink-0 ${
              isFav
                ? 'border-[#FFB84D]/60 bg-[#FFB84D]/12 text-[#B45309] dark:text-[#FFB84D]'
                : 'border-slate-200 dark:border-slate-700/80 text-slate-600 dark:text-slate-400 hover:text-[#6242E8] dark:hover:text-[#A18CFF]'
            }`}
          >
            <Heart className={`w-4 h-4 ${isFav ? 'fill-current' : ''}`} aria-hidden="true" />
          </button>
        </div>

        <div className="flex items-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5">
          <span>{game.category}</span>
          {bestScore > 0 && (
            <>
              <span aria-hidden="true">·</span>
              <span className="font-mono-nums text-[#6242E8] dark:text-[#A18CFF]">
                Best: {bestScore} {game.scoreUnit}
              </span>
            </>
          )}
        </div>

        <h3 className="text-lg font-bold text-[#202033] dark:text-white tracking-tight">
          <Link
            to={`/games/${game.slug}`}
            className="hover:text-[#6242E8] dark:hover:text-[#A18CFF] transition-colors"
          >
            {game.name}
          </Link>
        </h3>

        <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {game.shortDescription}
        </p>
      </div>

      <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between gap-3">
        <span className="text-xs text-slate-600 dark:text-slate-300 font-mono-nums">
          {stats?.gamesPlayed ? `${stats.gamesPlayed} played` : 'Ready to play'}
        </span>
        <Link
          to={`/games/${game.slug}`}
          aria-label={`Play ${game.name} now`}
          className="inline-flex items-center justify-center rounded-xl bg-[#7657F6] hover:bg-[#6444E8] px-4 py-2 text-sm font-semibold text-white transition-colors whitespace-nowrap shrink-0"
        >
          Play Now
        </Link>
      </div>
    </article>
  );
}
