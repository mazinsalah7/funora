import {useState} from 'react';
import {Breadcrumbs} from '../components/Breadcrumbs';
import {GameCard} from '../components/GameCard';
import {CATEGORY_DESCRIPTIONS, GAME_CATEGORIES, GAMES} from '../data/games';
import {useSEO} from '../hooks/useSEO';
import {GameCategory} from '../types/game';

export function Categories() {
  const [activeCategory, setActiveCategory] = useState<GameCategory | 'All'>('All');

  useSEO({
    title: 'Game Categories – Puzzle, Strategy, Arcade, Word & Reflex | FUNORA',
    description:
      'Explore FUNORA mini-games organized by category: Puzzle, Strategy, Arcade, Word, and Reflex challenges.',
    path: '/categories',
  });

  const categoriesToDisplay =
    activeCategory === 'All' ? GAME_CATEGORIES : [activeCategory];

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8">
      <Breadcrumbs items={[{label: 'Home', to: '/'}, {label: 'Categories'}]} />

      <div className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#202033] dark:text-white tracking-tight">
          Game Categories
        </h1>
        <p className="mt-2 text-base text-slate-600 dark:text-slate-300 max-w-2xl">
          Pick a genre that matches your mood—from thoughtful board tactics to 45-second reflex sprints.
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {(['All', ...GAME_CATEGORIES] as const).map((cat) => {
            const count =
              cat === 'All'
                ? GAMES.length
                : GAMES.filter((g) => g.category === cat).length;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-[#7657F6] text-white'
                    : 'border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#181826] text-slate-700 dark:text-slate-200 hover:border-[#7657F6]/60'
                }`}
              >
                {cat} ({count})
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-12">
        {categoriesToDisplay.map((cat) => {
          const catGames = GAMES.filter((g) => g.category === cat);
          return (
            <section key={cat} aria-labelledby={`cat-${cat}`}>
              <div className="mb-4 pb-3 border-b border-slate-200/80 dark:border-slate-800">
                <h2
                  id={`cat-${cat}`}
                  className="text-2xl font-bold text-[#202033] dark:text-white"
                >
                  {cat}
                </h2>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  {CATEGORY_DESCRIPTIONS[cat]}
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {catGames.map((game) => (
                  <GameCard key={game.slug} game={game} />
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
