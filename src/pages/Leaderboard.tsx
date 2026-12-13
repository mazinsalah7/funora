import {Trash2} from 'lucide-react';
import {useState} from 'react';
import {Breadcrumbs} from '../components/Breadcrumbs';
import {GameArt} from '../components/GameArt';
import {GAMES, getGameBySlug} from '../data/games';
import {usePlayerStats} from '../hooks/usePlayerStats';
import {Link} from '../hooks/useRouter';
import {useSEO} from '../hooks/useSEO';

export function Leaderboard() {
  const {state, clearLocalScores} = usePlayerStats();
  const [confirmClear, setConfirmClear] = useState(false);

  useSEO({
    title: 'Local Leaderboard & Personal Bests | FUNORA',
    description:
      'View your personal best scores, games played, and recent match history stored locally on this device on FUNORA.',
    path: '/leaderboard',
  });

  const totalPlayed = Object.values(state.stats).reduce(
    (sum, item) => sum + (item?.gamesPlayed ?? 0),
    0
  );
  const totalWins = Object.values(state.stats).reduce(
    (sum, item) => sum + (item?.wins ?? 0),
    0
  );
  const gamesWithScores = GAMES.map((g) => ({
    game: g,
    stats: state.stats[g.slug],
  })).sort((a, b) => (b.stats?.bestScore ?? 0) - (a.stats?.bestScore ?? 0));

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 py-8">
      <Breadcrumbs items={[{label: 'Home', to: '/'}, {label: 'Leaderboard'}]} />

      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#202033] dark:text-white tracking-tight">
            Device Leaderboard
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-2xl">
            All scores and records shown here are stored privately in your browser’s local storage on this device—no account or server required.
          </p>
        </div>

        <div>
          {!confirmClear ? (
            <button
              type="button"
              onClick={() => setConfirmClear(true)}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#181826] px-4 py-2 text-sm font-medium text-rose-600 dark:text-rose-400 hover:border-rose-400 cursor-pointer"
            >
              <Trash2 className="w-4 h-4" />
              <span>Reset Local Scores</span>
            </button>
          ) : (
            <div className="inline-flex items-center gap-2 rounded-xl border border-rose-300 dark:border-rose-700 bg-rose-50 dark:bg-rose-950/40 px-3 py-2 text-sm">
              <span className="font-medium text-rose-700 dark:text-rose-300">Clear all scores?</span>
              <button
                type="button"
                onClick={() => {
                  clearLocalScores();
                  setConfirmClear(false);
                }}
                className="rounded-lg bg-rose-600 px-3 py-1 text-xs font-semibold text-white cursor-pointer"
              >
                Confirm
              </button>
              <button
                type="button"
                onClick={() => setConfirmClear(false)}
                className="rounded-lg px-2 py-1 text-xs font-medium text-slate-600 dark:text-slate-300 cursor-pointer"
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#181826] p-5">
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Total Games Played (This Device)
          </div>
          <div className="mt-1 text-3xl font-extrabold font-mono-nums text-[#202033] dark:text-white">
            {totalPlayed}
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#181826] p-5">
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Total Wins & Cleared Rounds
          </div>
          <div className="mt-1 text-3xl font-extrabold font-mono-nums text-[#20C9A6]">
            {totalWins}
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#181826] p-5">
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Favorite Games Saved
          </div>
          <div className="mt-1 text-3xl font-extrabold font-mono-nums text-[#7657F6] dark:text-[#A18CFF]">
            {state.favorites.length}
          </div>
        </div>
      </div>

      {/* Personal Bests Table */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#181826] overflow-hidden mb-8">
        <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-800">
          <h2 className="text-lg font-bold text-[#202033] dark:text-white">
            Personal Best Scores by Game
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-800 text-xs font-semibold text-slate-500 dark:text-slate-400">
                <th className="py-3 px-5">Game</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4 text-right">Best Score</th>
                <th className="py-3 px-4 text-right">Played</th>
                <th className="py-3 px-5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80 text-sm">
              {gamesWithScores.map(({game, stats}) => (
                <tr key={game.slug} className="hover:bg-slate-50/70 dark:hover:bg-[#212134]/50">
                  <td className="py-3 px-5">
                    <div className="flex items-center gap-3">
                      <GameArt slug={game.slug} className="w-9 h-9 shrink-0" />
                      <span className="font-semibold text-[#202033] dark:text-white">
                        {game.name}
                      </span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-slate-500 dark:text-slate-400">
                    {game.category}
                  </td>
                  <td className="py-3 px-4 text-right font-mono-nums font-bold text-[#7657F6] dark:text-[#A18CFF]">
                    {stats?.bestScore ? `${stats.bestScore} ${game.scoreUnit}` : '—'}
                  </td>
                  <td className="py-3 px-4 text-right font-mono-nums text-slate-600 dark:text-slate-300">
                    {stats?.gamesPlayed ?? 0}
                  </td>
                  <td className="py-3 px-5 text-right">
                    <Link
                      to={`/games/${game.slug}`}
                      className="text-xs font-semibold text-[#7657F6] dark:text-[#A18CFF] hover:underline whitespace-nowrap"
                    >
                      Play →
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Recent Local Match History */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#181826] p-5">
        <h2 className="text-lg font-bold text-[#202033] dark:text-white mb-4">
          Recent Session History (Current Device)
        </h2>

        {state.history.length === 0 ? (
          <p className="text-sm text-slate-500 dark:text-slate-400 py-4">
            No completed games recorded yet on this device. Play any game to log your first score!
          </p>
        ) : (
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {state.history.slice(0, 15).map((entry) => {
              const g = getGameBySlug(entry.slug);
              if (!g) return null;
              return (
                <div
                  key={entry.id}
                  className="py-3 flex flex-wrap items-center justify-between gap-2 text-sm"
                >
                  <div>
                    <Link
                      to={`/games/${g.slug}`}
                      className="font-semibold text-[#202033] dark:text-white hover:text-[#7657F6]"
                    >
                      {g.name}
                    </Link>
                    <span className="ml-2 text-xs text-slate-500 dark:text-slate-400">
                      · {entry.detail}
                    </span>
                  </div>
                  <div className="flex items-center gap-4 font-mono-nums">
                    <span className="font-bold text-[#20C9A6]">
                      {entry.score} {g.scoreUnit}
                    </span>
                    <span className="text-xs text-slate-400">
                      {new Date(entry.timestamp).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
