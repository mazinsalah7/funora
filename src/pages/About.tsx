import {Breadcrumbs} from '../components/Breadcrumbs';
import {SITE_CONFIG} from '../config/site';
import {Link} from '../hooks/useRouter';
import {useSEO} from '../hooks/useSEO';

export function About() {
  useSEO({
    title: 'About FUNORA – Free Browser Mini-Games Platform',
    description:
      'Learn about FUNORA, our mission to build fast, accessible, privacy-friendly browser games for players around the world.',
    path: '/about',
  });

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 py-8">
      <Breadcrumbs items={[{label: 'Home', to: '/'}, {label: 'About Us'}]} />

      <article className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#181826] p-6 sm:p-10 space-y-6">
        <header>
          <p className="text-sm font-semibold text-[#7657F6] dark:text-[#A18CFF]">
            {SITE_CONFIG.tagline}
          </p>
          <h1 className="mt-1 text-3xl sm:text-4xl font-extrabold text-[#202033] dark:text-white tracking-tight">
            About FUNORA
          </h1>
        </header>

        <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300">
          FUNORA is a lightweight, mobile-first browser entertainment platform built for people who want instant, rewarding mini-games without downloads, accounts, or cluttered interfaces. Every title in our 15-game collection runs directly on your device so you can jump in for thirty seconds or thirty minutes from anywhere in the world.
        </p>

        <section className="space-y-2">
          <h2 className="text-xl font-bold text-[#202033] dark:text-white">
            Designed for Speed and Clarity
          </h2>
          <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300">
            Whether you are playing on an Android phone, an iPhone, a tablet, or a desktop browser, FUNORA focuses on crisp typography, touch-friendly controls, and both light and dark visual themes. Personal bests, favorite games, and daily challenge progress stay safely inside your browser’s local storage.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-bold text-[#202033] dark:text-white">
            Explore Our Genres
          </h2>
          <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300">
            Our catalog spans five core categories: Puzzle, Strategy, Arcade, Word, and Reflex. From classic 2048 and Minesweeper to Word Guess, Connect Four, and Reaction Time, every game includes clear rules, instant restart controls, and easy score sharing with friends.
          </p>
        </section>

        <div className="pt-4">
          <Link
            to="/games"
            className="inline-flex items-center justify-center rounded-xl bg-[#7657F6] hover:bg-[#6444E8] px-5 py-2.5 text-sm font-semibold text-white transition-colors"
          >
            Browse All 15 Games
          </Link>
        </div>
      </article>
    </div>
  );
}
