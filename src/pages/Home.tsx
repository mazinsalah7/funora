import {Calendar, CheckCircle2, Play} from 'lucide-react';
import {useMemo, useState} from 'react';
import {AdSlot} from '../components/AdSlot';
import {GameCard} from '../components/GameCard';
import {GameGrid, SortMode} from '../components/GameGrid';
import {ShareButton} from '../components/ShareButton';
import {SITE_CONFIG} from '../config/site';
import {GAMES} from '../data/games';
import {usePlayerStats} from '../hooks/usePlayerStats';
import {Link} from '../hooks/useRouter';
import {useSEO} from '../hooks/useSEO';
import {GameCategory} from '../types/game';
import {getDailyChallenge} from '../utils/dailyChallenge';

export function Home() {
  const {state} = usePlayerStats();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<GameCategory | 'All'>('All');
  const [sortBy, setSortBy] = useState<SortMode>('popularity');
  const [onlyFeatured, setOnlyFeatured] = useState(false);
  const [heroImgErr, setHeroImgErr] = useState(false);
  const [dailyImgErr, setDailyImgErr] = useState(false);

  const daily = useMemo(() => getDailyChallenge(), []);
  const featuredGames = useMemo(() => GAMES.filter((g) => g.featured).slice(0, 6), []);
  const dailyBest = state.dailyCompleted[daily.dateKey] ?? 0;
  const gameBest = state.stats[daily.game.slug]?.bestScore ?? 0;

  useSEO({
    title: SITE_CONFIG.defaultTitle,
    description: SITE_CONFIG.defaultDescription,
    path: '/',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: 'FUNORA Games',
      alternateName: 'FUNORA',
      url: `${SITE_CONFIG.siteUrl}/`,
      description: SITE_CONFIG.defaultDescription,
    },
  });

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 pt-8 sm:pt-12 pb-6">
      {/* Hero Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-center">
          <p className="text-sm font-semibold text-[#6242E8] dark:text-[#A18CFF] mb-3">
            FUNORA · {SITE_CONFIG.tagline}
          </p>
          <h1
            className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[#202033] dark:text-white leading-[1.1]"
            style={{textWrap: 'balance'}}
          >
            FUNORA Games - Free Online Mini Games
          </h1>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300 max-w-xl">
            Play free online games, challenge your brain, beat your best scores, and share the fun with friends.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <Link
              to={`/games/${featuredGames[0].slug}`}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#7657F6] hover:bg-[#6444E8] px-6 py-3.5 text-sm sm:text-base font-semibold text-white shadow-sm transition-colors whitespace-nowrap"
            >
              <Play className="w-4 h-4 fill-current" aria-hidden="true" />
              <span>Play Now</span>
            </Link>

            <a
              href="#all-games"
              className="inline-flex items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#1A1A28] hover:border-[#7657F6]/60 px-6 py-3.5 text-sm sm:text-base font-semibold text-[#202033] dark:text-white transition-colors whitespace-nowrap"
            >
              Explore Games
            </a>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
            <span>15 Instant Browser Games</span>
            <span aria-hidden="true">·</span>
            <span>No Sign-Up Required</span>
            <span aria-hidden="true">·</span>
            <span>Mobile & Desktop Ready</span>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="h-full min-h-[260px] rounded-2xl overflow-hidden border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#181826] shadow-sm">
            {!heroImgErr ? (
              <img
                src={SITE_CONFIG.heroImage}
                srcSet={SITE_CONFIG.heroSrcSet}
                sizes="(max-width: 1023px) calc(100vw - 2rem), 560px"
                width={1200}
                height={896}
                fetchPriority="high"
                decoding="async"
                alt="Tactile tabletop puzzle blocks, polyhedral dice, dominoes, and strategy board pieces representing FUNORA mini-games"
                referrerPolicy="no-referrer"
                onError={() => setHeroImgErr(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full min-h-[260px] bg-gradient-to-br from-[#7657F6]/15 via-[#20C9A6]/15 to-[#FFB84D]/20 flex flex-col items-center justify-center p-8 text-center">
                <span className="text-2xl font-extrabold text-[#202033] dark:text-white">
                  FUNORA Arcade
                </span>
                <span className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                  15 Classic Strategy, Word, Puzzle & Reflex Games
                </span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Homepage Banner Advertisement */}
      <AdSlot placement="home-banner" className="my-10" />

      {/* Featured Games Section (6 Cards) */}
      <section aria-labelledby="featured-heading" className="my-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
          <div>
            <h2
              id="featured-heading"
              className="text-2xl sm:text-3xl font-extrabold text-[#202033] dark:text-white tracking-tight"
            >
              Featured Games
            </h2>
            <p className="mt-1 text-sm sm:text-base text-slate-600 dark:text-slate-300">
              Six player favorites ready to launch with zero loading screens.
            </p>
          </div>
          <Link
            to="/games"
            className="text-sm font-semibold text-[#6242E8] dark:text-[#A18CFF] hover:underline whitespace-nowrap"
          >
            View all 15 games →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {featuredGames.map((game) => (
            <GameCard key={game.slug} game={game} />
          ))}
        </div>
      </section>

      {/* Homepage Middle-Content Advertisement */}
      <AdSlot placement="home-middle" className="my-10" />

      {/* Daily Challenge Section */}
      <section
        aria-labelledby="daily-challenge-heading"
        className="my-10 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#181826] p-6 sm:p-8 shadow-xs"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#0B7A63] dark:text-[#20C9A6] mb-2">
                <Calendar className="w-4 h-4" aria-hidden="true" />
                <span>Daily Challenge · {daily.formattedDate}</span>
              </div>

              <h2
                id="daily-challenge-heading"
                className="text-2xl sm:text-3xl font-extrabold text-[#202033] dark:text-white tracking-tight"
              >
                Today’s Game: {daily.game.name}
              </h2>

              <p className="mt-2 text-base font-semibold text-[#6242E8] dark:text-[#A18CFF]">
                Goal: {daily.goalLabel}
              </p>

              <p className="mt-2 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
                {daily.instructions}
              </p>
            </div>

            <div className="mt-6 pt-5 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-4 text-sm font-mono-nums">
                <div>
                  <span className="text-slate-600 dark:text-slate-300">Personal Best: </span>
                  <strong className="text-[#202033] dark:text-white">
                    {gameBest} {daily.game.scoreUnit}
                  </strong>
                </div>
                {dailyBest > 0 && (
                  <span className="inline-flex items-center gap-1.5 text-[#0B7A63] dark:text-[#20C9A6] font-semibold">
                    <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                    Completed Today ({dailyBest} {daily.game.scoreUnit})
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <Link
                  to={`/games/${daily.game.slug}`}
                  className="inline-flex items-center justify-center rounded-xl bg-[#7657F6] hover:bg-[#6444E8] px-5 py-2.5 text-sm font-semibold text-white transition-colors whitespace-nowrap"
                >
                  Play Challenge
                </Link>
                <ShareButton
                  gameName={`Daily Challenge (${daily.game.name})`}
                  score={dailyBest || gameBest}
                  scoreUnit={daily.game.scoreUnit}
                  urlPath="/daily-challenge"
                  label="Share Challenge"
                  customMessage={`Today's FUNORA Daily Challenge is ${daily.game.name}: ${daily.goalLabel}. Can you beat it?`}
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="h-full min-h-[200px] rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800">
              {!dailyImgErr ? (
                <img
                  src={SITE_CONFIG.dailyImage}
                  srcSet={SITE_CONFIG.dailySrcSet}
                  sizes="(max-width: 1023px) calc(100vw - 2rem), 460px"
                  width={800}
                  height={597}
                  loading="lazy"
                  decoding="async"
                  alt="Sculpted geometric puzzle trophy for FUNORA Daily Challenge"
                  referrerPolicy="no-referrer"
                  onError={() => setDailyImgErr(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full min-h-[200px] bg-gradient-to-br from-[#FFB84D]/25 to-[#7657F6]/20 flex items-center justify-center p-6 text-center font-bold text-[#202033] dark:text-white">
                  Daily Challenge · {daily.game.name}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* All 15 Games Section */}
      <section id="all-games" aria-labelledby="all-games-heading" className="my-12 scroll-mt-20">
        <div className="mb-6">
          <h2
            id="all-games-heading"
            className="text-2xl sm:text-3xl font-extrabold text-[#202033] dark:text-white tracking-tight"
          >
            All 15 Mini-Games
          </h2>
          <p className="mt-1 text-sm sm:text-base text-slate-600 dark:text-slate-300">
            Search, filter by category, or sort by popularity to jump straight into a match.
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
      </section>

      {/* Bottom SEO Summary */}
      <section aria-label="About FUNORA Games" className="mt-12 pt-8 border-t border-slate-200/80 dark:border-slate-800">
        <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300 max-w-4xl">
          FUNORA Games is a free browser games site featuring 15 instant-play mini games built for fast sessions on mobile phones, tablets, and desktops. Whether you want to challenge your logic in 2048 and Minesweeper, test your recall in Memory Match and Simon Says, check your reflexes in Reaction Time and Color Match, or relax with Snake, Word Guess, and Connect Four, every game loads directly in your browser with local personal-best tracking and no sign-up required.
        </p>
      </section>
    </div>
  );
}
