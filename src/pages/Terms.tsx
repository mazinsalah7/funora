import {Breadcrumbs} from '../components/Breadcrumbs';
import {SITE_CONFIG} from '../config/site';
import {useSEO} from '../hooks/useSEO';

export function Terms() {
  useSEO({
    title: 'Terms of Use | FUNORA',
    description:
      'Review the Terms of Use for playing free browser mini-games on FUNORA.',
    path: '/terms',
  });

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 py-8">
      <Breadcrumbs items={[{label: 'Home', to: '/'}, {label: 'Terms of Use'}]} />

      <article className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#181826] p-6 sm:p-10 space-y-6">
        <header>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#202033] dark:text-white tracking-tight">
            Terms of Use
          </h1>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Last updated: December 2026
          </p>
        </header>

        <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300">
          By accessing and playing games on FUNORA, you agree to the following Terms of Use.
        </p>

        <section className="space-y-2">
          <h2 className="text-xl font-bold text-[#202033] dark:text-white">
            1. Personal Entertainment Use
          </h2>
          <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300">
            FUNORA provides browser-based mini-games for personal, non-commercial entertainment. You may play freely without creating an account and share your scores with friends using the built-in sharing tools.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-bold text-[#202033] dark:text-white">
            2. Local Data Responsibility
          </h2>
          <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300">
            Game progress, high scores, and preferences are stored locally in your web browser. Clearing browser data, switching devices, or using private browsing windows may reset locally stored scores.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-bold text-[#202033] dark:text-white">
            3. Acceptable Use
          </h2>
          <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300">
            You agree not to disrupt the availability of the website, attempt unauthorized scraping, or redistribute FUNORA’s source assets as your own without permission.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-bold text-[#202033] dark:text-white">
            4. Disclaimer of Warranties
          </h2>
          <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300">
            All games and features on FUNORA are provided on an “as-is” and “as-available” basis without warranties of any kind. Questions regarding these terms may be directed to{' '}
            <a
              href={`mailto:${SITE_CONFIG.contactEmail}`}
              className="font-semibold text-[#7657F6] dark:text-[#A18CFF] hover:underline"
            >
              {SITE_CONFIG.contactEmail}
            </a>
            .
          </p>
        </section>
      </article>
    </div>
  );
}
