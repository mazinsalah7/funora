import {GAMES} from '../data/games';
import {GameCategory, GameDefinition} from '../types/game';
import {CategoryFilter} from './CategoryFilter';
import {GameCard} from './GameCard';
import {SearchBar} from './SearchBar';

export type SortMode = 'popularity' | 'alphabetical';

interface GameGridProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  selectedCategory: GameCategory | 'All';
  onCategoryChange: (cat: GameCategory | 'All') => void;
  sortBy: SortMode;
  onSortChange: (sort: SortMode) => void;
  onlyFeatured: boolean;
  onFeaturedToggle: (val: boolean) => void;
  games?: GameDefinition[];
}

export function GameGrid({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  sortBy,
  onSortChange,
  onlyFeatured,
  onFeaturedToggle,
  games = GAMES,
}: GameGridProps) {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filtered = games
    .filter((game) => {
      if (onlyFeatured && !game.featured) return false;
      if (selectedCategory !== 'All' && game.category !== selectedCategory) return false;
      if (normalizedQuery) {
        return (
          game.name.toLowerCase().includes(normalizedQuery) ||
          game.shortDescription.toLowerCase().includes(normalizedQuery) ||
          game.category.toLowerCase().includes(normalizedQuery)
        );
      }
      return true;
    })
    .sort((a, b) => {
      if (sortBy === 'alphabetical') return a.name.localeCompare(b.name);
      return b.popularity - a.popularity;
    });

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="w-full lg:max-w-sm">
          <SearchBar value={searchQuery} onChange={onSearchChange} />
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => onFeaturedToggle(!onlyFeatured)}
            aria-pressed={onlyFeatured}
            className={`px-3.5 py-2 rounded-xl text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              onlyFeatured
                ? 'bg-[#20C9A6] text-[#11111B] font-semibold'
                : 'bg-white dark:bg-[#1A1A28] text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700/80 hover:border-[#20C9A6]/60'
            }`}
          >
            Featured Only
          </button>

          <label className="sr-only" htmlFor="sort-games-select">
            Sort games
          </label>
          <select
            id="sort-games-select"
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value as SortMode)}
            className="rounded-xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-[#1A1A28] px-3.5 py-2 text-sm font-medium text-[#202033] dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#7657F6]/40 cursor-pointer"
          >
            <option value="popularity">Sort: Popularity</option>
            <option value="alphabetical">Sort: Alphabetical (A–Z)</option>
          </select>
        </div>
      </div>

      <CategoryFilter selected={selectedCategory} onSelect={onCategoryChange} />

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#181826] p-10 text-center">
          <p className="text-base font-semibold text-[#202033] dark:text-white">
            No games matched your current filters.
          </p>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Try clearing your search or switching back to all categories.
          </p>
          <button
            type="button"
            onClick={() => {
              onSearchChange('');
              onCategoryChange('All');
              onFeaturedToggle(false);
            }}
            className="mt-4 inline-flex items-center justify-center rounded-xl bg-[#7657F6] hover:bg-[#6444E8] px-4 py-2 text-sm font-semibold text-white cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((game) => (
            <GameCard key={game.slug} game={game} />
          ))}
        </div>
      )}
    </div>
  );
}
