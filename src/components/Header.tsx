import {Menu, Search, X} from 'lucide-react';
import {useEffect, useState} from 'react';
import {GAMES} from '../data/games';
import {Link, useRouter} from '../hooks/useRouter';
import {GameArt} from './GameArt';
import {SearchBar} from './SearchBar';
import {ThemeToggle} from './ThemeToggle';

const NAV_LINKS = [
  {label: 'Home', to: '/'},
  {label: 'All Games', to: '/games'},
  {label: 'Categories', to: '/categories'},
  {label: 'Daily Challenge', to: '/daily-challenge'},
  {label: 'Leaderboard', to: '/leaderboard'},
];

export function Header() {
  const {pathname, navigate} = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');

  useEffect(() => {
    setMobileOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!searchOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSearchOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [searchOpen]);

  const searchResults = query.trim()
    ? GAMES.filter(
        (g) =>
          g.name.toLowerCase().includes(query.toLowerCase()) ||
          g.category.toLowerCase().includes(query.toLowerCase()) ||
          g.shortDescription.toLowerCase().includes(query.toLowerCase())
      )
    : GAMES.slice(0, 6);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-slate-200/80 dark:border-slate-800/90 bg-[#F7F7FC]/92 dark:bg-[#11111B]/92 backdrop-blur-md">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 h-16 flex items-center justify-between gap-4 lg:gap-8">
          {/* Zone 1: Brand Mark */}
          <Link
            to="/"
            className="inline-flex items-center gap-2.5 text-xl font-extrabold tracking-tight text-[#202033] dark:text-white whitespace-nowrap shrink-0"
          >
            <svg
              viewBox="0 0 32 32"
              className="w-8 h-8 shrink-0"
              aria-hidden="true"
            >
              <rect width="32" height="32" rx="8" fill="#7657F6" />
              <rect x="7" y="7" width="8" height="8" rx="2" fill="#FFFFFF" />
              <rect x="17" y="7" width="8" height="8" rx="2" fill="#20C9A6" />
              <rect x="7" y="17" width="8" height="8" rx="2" fill="#FFB84D" />
              <circle cx="21" cy="21" r="4" fill="#FFFFFF" />
            </svg>
            <span>FUNORA</span>
          </Link>

          {/* Zone 2: Navigation Links */}
          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-600 dark:text-slate-300"
          >
            {NAV_LINKS.map((item) => {
              const isActive =
                item.to === '/'
                  ? pathname === '/'
                  : pathname.startsWith(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`whitespace-nowrap shrink-0 transition-colors py-1 border-b-2 ${
                    isActive
                      ? 'border-[#7657F6] text-[#202033] dark:text-white font-semibold'
                      : 'border-transparent hover:text-[#7657F6] dark:hover:text-[#A18CFF]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Zone 3: Actions */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search games"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-[#1A1A28] text-slate-700 dark:text-slate-200 hover:border-[#7657F6]/50 hover:text-[#7657F6] dark:hover:text-[#A18CFF] transition-colors cursor-pointer"
            >
              <Search className="w-4 h-4" />
            </button>

            <ThemeToggle />

            <button
              type="button"
              onClick={() => setMobileOpen((o) => !o)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-[#1A1A28] text-slate-700 dark:text-slate-200 cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <nav
            aria-label="Mobile navigation"
            className="lg:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#161622] px-4 py-3 space-y-1"
          >
            {NAV_LINKS.map((item) => {
              const isActive =
                item.to === '/'
                  ? pathname === '/'
                  : pathname.startsWith(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`block rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#7657F6] text-white'
                      : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#212134]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        )}
      </header>

      {/* Quick Search Modal */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/55 backdrop-blur-xs px-4 pt-20"
          role="dialog"
          aria-modal="true"
          aria-label="Quick search games"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="w-full max-w-xl rounded-2xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-[#181826] p-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="text-sm font-semibold text-[#202033] dark:text-white">
                Find a Game
              </span>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <SearchBar
              value={query}
              onChange={setQuery}
              placeholder="Type game title or category (e.g. Snake, Puzzle, Word)..."
              autoFocus
            />

            <div className="mt-3 max-h-80 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800">
              {searchResults.length === 0 ? (
                <p className="py-6 text-center text-sm text-slate-500 dark:text-slate-400">
                  No matching games found.
                </p>
              ) : (
                searchResults.map((game) => (
                  <button
                    key={game.slug}
                    type="button"
                    onClick={() => {
                      setSearchOpen(false);
                      setQuery('');
                      navigate(`/games/${game.slug}`);
                    }}
                    className="w-full flex items-center gap-3.5 px-2.5 py-2.5 text-left rounded-xl hover:bg-slate-50 dark:hover:bg-[#212134] transition-colors cursor-pointer"
                  >
                    <GameArt slug={game.slug} className="w-10 h-10 shrink-0" />
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-semibold text-[#202033] dark:text-white truncate">
                        {game.name}
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 truncate">
                        {game.category} · {game.shortDescription}
                      </div>
                    </div>
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
