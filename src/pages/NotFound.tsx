import {Link} from '../hooks/useRouter';
import {useSEO} from '../hooks/useSEO';

export function NotFound() {
  useSEO({
    title: 'Page Not Found | FUNORA',
    description: 'The requested page on FUNORA could not be found.',
    path: '/404',
  });

  return (
    <div className="mx-auto max-w-xl px-4 sm:px-6 py-20 text-center">
      <h1 className="text-4xl font-extrabold text-[#202033] dark:text-white">
        Page Not Found
      </h1>
      <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
        We couldn’t find the page or game you were looking for.
      </p>
      <div className="mt-6 flex items-center justify-center gap-3">
        <Link
          to="/"
          className="rounded-xl bg-[#7657F6] hover:bg-[#6444E8] px-5 py-2.5 text-sm font-semibold text-white"
        >
          Back to Home
        </Link>
        <Link
          to="/games"
          className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#181826] px-5 py-2.5 text-sm font-semibold text-[#202033] dark:text-white"
        >
          Browse All Games
        </Link>
      </div>
    </div>
  );
}
