import {Calendar, CheckCircle2, Trophy} from 'lucide-react';
import {useMemo, useState} from 'react';
import {Breadcrumbs} from '../components/Breadcrumbs';
import {GameArt} from '../components/GameArt';
import {ShareButton} from '../components/ShareButton';
import {SITE_CONFIG} from '../config/site';
import {usePlayerStats} from '../hooks/usePlayerStats';
import {Link} from '../hooks/useRouter';
import {useSEO} from '../hooks/useSEO';
import {getDailyChallenge} from '../utils/dailyChallenge';

export function DailyChallenge() {
  const {state} = usePlayerStats();
  const daily = useMemo(() => getDailyChallenge(), []);
  const [imgErr, setImgErr] = useState(false);

  const completedScore = state.dailyCompleted[daily.dateKey] ?? 0;
  const gameBest = state.stats[daily.game.slug]?.bestScore ?? 0;
  const completedDaysCount = Object.keys(state.dailyCompleted).length;

  useSEO({
    title: `Daily Challenge: ${daily.game.name} | FUNORA`,
    description: `Today's FUNORA Daily Challenge features ${daily.game.name}. ${daily.goalLabel} directly in your browser.`,
    path: '/daily-challenge',
  });

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 py-8">
      <Breadcrumbs items={[{label: 'Home', to: '/'}, {label: 'Daily Challenge'}]} />

      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#181826] p-6 sm:p-8 shadow-xs">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
          <div className="md:col-span-7 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#0E9378] dark:text-[#20C9A6] mb-2">
                <Calendar className="w-4 h-4" />
                <span>{daily.formattedDate}</span>
              </div>

              <h1 className="text-3xl sm:text-4xl font-extrabold text-[#202033] dark:text-white tracking-tight">
                Daily Challenge
              </h1>

              <div className="mt-5 flex items-center gap-4">
                <GameArt slug={daily.game.slug} className="w-14 h-14 shrink-0" />
                <div>
                  <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Featured Game · {daily.game.category}
                  </div>
                  <h2 className="text-xl font-bold text-[#202033] dark:text-white">
                    {daily.game.name}
                  </h2>
                </div>
              </div>

              <div className="mt-5 rounded-xl bg-slate-50 dark:bg-[#212134] p-4 border border-slate-200/80 dark:border-slate-700/70">
                <div className="text-xs font-semibold text-[#7657F6] dark:text-[#A18CFF] uppercase tracking-wide">
                  Today’s Objective
                </div>
                <p className="mt-1 text-base font-bold text-[#202033] dark:text-white">
                  {daily.goalLabel}
                </p>
                <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
                  {daily.instructions}
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                to={`/games/${daily.game.slug}`}
                className="inline-flex items-center justify-center rounded-xl bg-[#7657F6] hover:bg-[#6444E8] px-6 py-3 text-sm font-semibold text-white transition-colors"
              >
                Play Today’s Challenge
              </Link>
              <ShareButton
                gameName={`Daily Challenge (${daily.game.name})`}
                score={completedScore || gameBest}
                scoreUnit={daily.game.scoreUnit}
                urlPath="/daily-challenge"
                label="Share Challenge"
                customMessage={`Today's FUNORA Daily Challenge is ${daily.game.name}: ${daily.goalLabel}. Can you complete it?`}
              />
            </div>
          </div>

          <div className="md:col-span-5">
            <div className="h-full min-h-[220px] rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800">
              {!imgErr ? (
                <img
                  src={SITE_CONFIG.dailyImage}
                  srcSet={SITE_CONFIG.dailySrcSet}
                  sizes="(max-width: 767px) calc(100vw - 2rem), 360px"
                  width={800}
                  height={597}
                  loading="lazy"
                  decoding="async"
                  alt="FUNORA Daily Challenge geometric trophy"
                  referrerPolicy="no-referrer"
                  onError={() => setImgErr(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-[#7657F6]/20 to-[#20C9A6]/20 flex items-center justify-center p-6 font-bold">
                  {daily.game.name}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Status Summary */}
        <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="rounded-xl bg-slate-50 dark:bg-[#212134] p-4">
            <div className="text-xs text-slate-500 dark:text-slate-400">Today’s Status</div>
            <div className="mt-1 flex items-center gap-2 text-base font-bold text-[#202033] dark:text-white">
              {completedScore > 0 ? (
                <>
                  <CheckCircle2 className="w-5 h-5 text-[#20C9A6]" />
                  <span>Completed ({completedScore} {daily.game.scoreUnit})</span>
                </>
              ) : (
                <span>Not completed yet</span>
              )}
            </div>
          </div>

          <div className="rounded-xl bg-slate-50 dark:bg-[#212134] p-4">
            <div className="text-xs text-slate-500 dark:text-slate-400">
              Personal Best in {daily.game.name}
            </div>
            <div className="mt-1 text-base font-bold font-mono-nums text-[#7657F6] dark:text-[#A18CFF]">
              {gameBest} {daily.game.scoreUnit}
            </div>
          </div>

          <div className="rounded-xl bg-slate-50 dark:bg-[#212134] p-4">
            <div className="text-xs text-slate-500 dark:text-slate-400">
              Total Daily Challenges Cleared
            </div>
            <div className="mt-1 flex items-center gap-2 text-base font-bold font-mono-nums text-[#202033] dark:text-white">
              <Trophy className="w-4 h-4 text-[#FFB84D]" />
              <span>{completedDaysCount}</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
