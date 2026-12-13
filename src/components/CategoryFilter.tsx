import {GAME_CATEGORIES} from '../data/games';
import {GameCategory} from '../types/game';

interface CategoryFilterProps {
  selected: GameCategory | 'All';
  onSelect: (category: GameCategory | 'All') => void;
}

export function CategoryFilter({selected, onSelect}: CategoryFilterProps) {
  const options: Array<GameCategory | 'All'> = ['All', ...GAME_CATEGORIES];

  return (
    <div
      className="flex items-center gap-1.5 overflow-x-auto pb-1"
      role="tablist"
      aria-label="Filter games by category"
    >
      {options.map((cat) => {
        const isActive = selected === cat;
        return (
          <button
            key={cat}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onSelect(cat)}
            className={`px-3.5 py-2 rounded-xl text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              isActive
                ? 'bg-[#7657F6] text-white shadow-xs'
                : 'bg-white dark:bg-[#1A1A28] text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700/80 hover:border-[#7657F6]/50 hover:text-[#202033] dark:hover:text-white'
            }`}
          >
            {cat}
          </button>
        );
      })}
    </div>
  );
}
