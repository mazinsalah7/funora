import {Breadcrumbs} from '../components/Breadcrumbs';
import {SITE_CONFIG} from '../config/site';
import {useSEO} from '../hooks/useSEO';

export function Privacy() {
  useSEO({
    title: 'Privacy Policy | FUNORA',
    description:
      'Read FUNORA’s Privacy Policy covering browser LocalStorage usage, local game statistics, and potential future advertising integrations.',
    path: '/privacy',
  });

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 py-8">
      <Breadcrumbs items={[{label: 'Home', to: '/'}, {label: 'Privacy Policy'}]} />

      <article className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#181826] p-6 sm:p-10 space-y-6">
        <header>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#202033] dark:text-white tracking-tight">
            Privacy Policy
          </h1>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Last updated: December 2026
          </p>
        </header>

        <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300">
          FUNORA is designed as a lightweight, browser-based entertainment platform that respects player privacy. We do not require user registration, logins, or personal profiles to play any of our games.
        </p>

        <section className="space-y-2">
          <h2 className="text-xl font-bold text-[#202033] dark:text-white">
            1. Browser LocalStorage Usage
          </h2>
          <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300">
            FUNORA uses your web browser’s LocalStorage feature exclusively on your own device to remember user preferences—such as light or dark theme selection, audio mute preferences, and favorite games. This information remains on your device and is not transmitted to any FUNORA server.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-bold text-[#202033] dark:text-white">
            2. Local Game Statistics
          </h2>
          <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300">
            Personal best scores, win counts, total games played, daily challenge completion records, and recent session logs shown on the Device Leaderboard are stored locally inside your browser. You may clear all locally saved game statistics at any time from the Leaderboard page or through your browser settings.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-bold text-[#202033] dark:text-white">
            3. Future Advertising Integrations
          </h2>
          <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300">
            Currently, FUNORA does not have any third-party advertising network installed or active; reserved advertisement containers on the site display non-tracking development placeholders only. In the future, FUNORA may integrate reputable third-party advertising providers (such as Google AdSense or similar networks) to help keep all games free to access.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-bold text-[#202033] dark:text-white">
            4. Potential Third-Party Advertising Cookies
          </h2>
          <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300">
            If third-party advertising services are enabled in a future update, those advertising partners may use cookies or similar web technologies to serve relevant advertisements and measure ad performance in accordance with their own privacy policies and applicable consent laws. Prior to activating any third-party ad network, this Privacy Policy will be updated with specific partner details and available opt-out controls.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-bold text-[#202033] dark:text-white">
            5. Contact Information
          </h2>
          <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300">
            If you have questions about this Privacy Policy or how local browser storage works on FUNORA, please contact us at{' '}
            <a
              href={`mailto:${SITE_CONFIG.contactEmail}`}
              className="font-semibold text-[#7657F6] dark:text-[#A18CFF] hover:underline"
            >
              {SITE_CONFIG.contactEmail}
            </a>{' '}
            (contact placeholder — update with your live support email upon deployment).
          </p>
        </section>
      </article>
    </div>
  );
}
