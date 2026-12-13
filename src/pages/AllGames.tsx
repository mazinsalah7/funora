import {useState} from 'react';
import {Breadcrumbs} from '../components/Breadcrumbs';
import {GameGrid, SortMode} from '../components/GameGrid';
import {useSEO} from '../hooks/useSEO';
import {GameCategory} from '../types/game';

export function AllGames() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<GameCategory | 'All'>('All');
  const [sortBy, setSortBy] = useState<SortMode>('popularity');
  const [onlyFeatured, setOnlyFeatured] = useState(false);

  useSEO({
    title: 'All 15 Free Browser Mini-Games | FUNORA',
    description:
      'Browse and play all 15 free browser mini-games on FUNORA across Puzzle, Strategy, Arcade, Word, and Reflex categories.',
    path: '/games',
  });

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8">
      <Breadcrumbs items={[{label: 'Home', to: '/'}, {label: 'All Games'}]} />

      <div className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#202033] dark:text-white tracking-tight">
          All Games Library
        </h1>
        <p className="mt-2 text-base text-slate-600 dark:text-slate-300 max-w-2xl">
          Every game runs directly in your browser with instant restart, responsive mobile controls, and local personal-best tracking.
        </p>
      </div>

      <GameGrid
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        sortBy={sortBy}
        onSortChange={setSortBy}
        onlyFeatured={onlyFeatured}
        onFeaturedToggle={setOnlyFeatured}
      />
    </div>
  );
}
