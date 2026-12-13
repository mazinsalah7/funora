import {Zap} from 'lucide-react';
import {useCallback, useEffect, useRef, useState} from 'react';
import {GameShell} from '../components/GameShell';
import {ShareButton} from '../components/ShareButton';
import {getGameBySlug} from '../data/games';
import {usePlayerStats} from '../hooks/usePlayerStats';
import {soundEngine} from '../utils/sound';

type Phase = 'IDLE' | 'WAITING' | 'GO' | 'TOO_EARLY' | 'ROUND_DONE' | 'FINISHED';

const TOTAL_ROUNDS = 5;

export function ReactionTime() {
  const game = getGameBySlug('reaction-time')!;
  const {state, recordGameResult} = usePlayerStats();

  const [phase, setPhase] = useState<Phase>('IDLE');
  const [times, setTimes] = useState<number[]>([]);
  const [lastMs, setLastMs] = useState<number | null>(null);
  const [score, setScore] = useState(0);

  const goTimestampRef = useRef<number>(0);
  const timerRef = useRef<number | null>(null);

  const clearWaitTimer = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => clearWaitTimer();
  }, [clearWaitTimer]);

  const beginRound = useCallback(() => {
    clearWaitTimer();
    setPhase('WAITING');
    const delayMs = 1300 + Math.floor(Math.random() * 2400);
    timerRef.current = window.setTimeout(() => {
      goTimestampRef.current = performance.now();
      setPhase('GO');
    }, delayMs);
  }, [clearWaitTimer]);

  const restartChallenge = useCallback(() => {
    clearWaitTimer();
    setTimes([]);
    setLastMs(null);
    setScore(0);
    setPhase('IDLE');
  }, [clearWaitTimer]);

  const handlePanelClick = () => {
    if (phase === 'IDLE' || phase === 'TOO_EARLY' || phase === 'ROUND_DONE') {
      beginRound();
      return;
    }

    if (phase === 'WAITING') {
      clearWaitTimer();
      setPhase('TOO_EARLY');
      soundEngine.playError(state.soundMuted);
      return;
    }

    if (phase === 'GO') {
      const elapsed = Math.max(1, Math.round(performance.now() - goTimestampRef.current));
      const nextTimes = [...times, elapsed];
      setTimes(nextTimes);
      setLastMs(elapsed);
      soundEngine.playTone(620, 90, 'triangle', 0.1, state.soundMuted);

      if (nextTimes.length >= TOTAL_ROUNDS) {
        const avg = Math.round(
          nextTimes.reduce((acc, v) => acc + v, 0) / nextTimes.length
        );
        const computedScore = Math.max(100, 1000 - avg);
        setScore(computedScore);
        setPhase('FINISHED');
        soundEngine.playSuccess(state.soundMuted);
        recordGameResult({
          slug: 'reaction-time',
          score: computedScore,
          metric: avg,
          lowerMetricBetter: true,
          won: avg < 350,
          detail: `Average ${avg} ms over 5 rounds`,
        });
      } else {
        setPhase('ROUND_DONE');
      }
    }
  };

  const avgMs =
    times.length > 0
      ? Math.round(times.reduce((a, b) => a + b, 0) / times.length)
      : 0;
  const bestMs = state.stats['reaction-time']?.bestMetric;

  let panelClasses =
    'bg-[#7657F6] hover:bg-[#6546E8] text-white';
  if (phase === 'WAITING') {
    panelClasses = 'bg-rose-600 text-white';
  } else if (phase === 'GO') {
    panelClasses = 'bg-[#20C9A6] text-[#11111B]';
  } else if (phase === 'TOO_EARLY') {
    panelClasses = 'bg-[#FFB84D] text-[#11111B]';
  } else if (phase === 'ROUND_DONE' || phase === 'FINISHED') {
    panelClasses = 'bg-slate-900 dark:bg-[#212134] text-white';
  }

  return (
    <GameShell
      game={game}
      currentScore={score}
      scoreDisplay={avgMs > 0 ? `${avgMs} ms` : '0 ms'}
      bestOverride={bestMs ? `${bestMs} ms` : '—'}
      shareMessage={
        avgMs > 0
          ? `I averaged ${avgMs} ms (${score} pts) in FUNORA Reaction Time! Can you react faster?`
          : undefined
      }
      onRestart={restartChallenge}
      showSoundToggle
    >
      <div className="max-w-xl mx-auto">
        {/* Round Progress */}
        <div className="flex items-center justify-between text-xs sm:text-sm text-slate-600 dark:text-slate-300 mb-3 font-mono-nums">
          <span>
            Round: <strong>{Math.min(times.length + (phase === 'FINISHED' ? 0 : 1), TOTAL_ROUNDS)}/{TOTAL_ROUNDS}</strong>
          </span>
          <div className="flex items-center gap-2">
            {times.map((t, i) => (
              <span key={i} className="px-2 py-0.5 rounded bg-slate-100 dark:bg-[#212134]">
                {t}ms
              </span>
            ))}
          </div>
        </div>

        {/* Interactive Reaction Target */}
        <button
          type="button"
          onPointerDown={phase === 'FINISHED' ? undefined : handlePanelClick}
          onClick={phase === 'FINISHED' ? restartChallenge : undefined}
          className={`w-full min-h-[260px] sm:min-h-[300px] rounded-2xl p-6 flex flex-col items-center justify-center text-center transition-colors select-none cursor-pointer ${panelClasses}`}
        >
          <Zap className="w-10 h-10 mb-3 opacity-90" aria-hidden="true" />
          {phase === 'IDLE' && (
            <>
              <h2 className="text-2xl font-extrabold">Tap to Begin 5-Round Test</h2>
              <p className="mt-2 text-sm opacity-90 max-w-sm">
                Wait for the screen to turn green, then tap as fast as you can.
              </p>
            </>
          )}
          {phase === 'WAITING' && (
            <>
              <h2 className="text-2xl sm:text-3xl font-extrabold">Wait for Green...</h2>
              <p className="mt-2 text-sm opacity-90">Do not tap yet!</p>
            </>
          )}
          {phase === 'GO' && (
            <>
              <h2 className="text-3xl sm:text-4xl font-extrabold">CLICK NOW!</h2>
              <p className="mt-2 text-sm font-semibold">Tap immediately</p>
            </>
          )}
          {phase === 'TOO_EARLY' && (
            <>
              <h2 className="text-2xl font-extrabold">Too Early!</h2>
              <p className="mt-2 text-sm font-medium">
                You clicked before green. Tap anywhere here to retry this round.
              </p>
            </>
          )}
          {phase === 'ROUND_DONE' && (
            <>
              <h2 className="text-3xl sm:text-4xl font-extrabold font-mono-nums">
                {lastMs} ms
              </h2>
              <p className="mt-2 text-sm text-slate-300">
                Tap here to start Round {times.length + 1} of {TOTAL_ROUNDS}
              </p>
            </>
          )}
          {phase === 'FINISHED' && (
            <>
              <div className="text-xs font-semibold uppercase tracking-wider text-[#20C9A6]">
                5-Round Average
              </div>
              <h2 className="mt-1 text-4xl font-extrabold font-mono-nums">
                {avgMs} ms
              </h2>
              <p className="mt-1.5 text-sm text-slate-300 font-mono-nums">
                Score: {score} pts · Tap to try again
              </p>
            </>
          )}
        </button>

        {phase === 'FINISHED' && (
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={restartChallenge}
              className="rounded-xl bg-[#7657F6] hover:bg-[#6444E8] px-5 py-2.5 text-sm font-semibold text-white cursor-pointer"
            >
              Run Again
            </button>
            <ShareButton
              gameName={game.name}
              score={`${avgMs} ms`}
              scoreUnit="avg"
              urlPath="/games/reaction-time"
              customMessage={`I averaged ${avgMs} ms (${score} pts) in FUNORA Reaction Time! Can you react faster?`}
              variant="primary"
            />
          </div>
        )}
      </div>
    </GameShell>
  );
}
