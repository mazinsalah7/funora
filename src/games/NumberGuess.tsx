import {ArrowDown, ArrowUp, CheckCircle2} from 'lucide-react';
import {useState} from 'react';
import {GameShell} from '../components/GameShell';
import {getGameBySlug} from '../data/games';
import {usePlayerStats} from '../hooks/usePlayerStats';
import {soundEngine} from '../utils/sound';

type Difficulty = 'easy' | 'medium' | 'hard';

const RANGES: Record<Difficulty, {max: number; basePts: number}> = {
  easy: {max: 50, basePts: 140},
  medium: {max: 100, basePts: 220},
  hard: {max: 500, basePts: 360},
};

function randomSecret(max: number): number {
  return 1 + Math.floor(Math.random() * max);
}

export function NumberGuess() {
  const game = getGameBySlug('number-guess')!;
  const {state, recordGameResult} = usePlayerStats();

  const [difficulty, setDifficulty] = useState<Difficulty>('medium');
  const [secret, setSecret] = useState<number>(() => randomSecret(100));
  const [input, setInput] = useState('');
  const [lowBound, setLowBound] = useState(1);
  const [highBound, setHighBound] = useState(100);
  const [history, setHistory] = useState<{guess: number; hint: 'high' | 'low' | 'exact'}[]>([]);
  const [won, setWon] = useState(false);
  const [score, setScore] = useState(0);
  const [error, setError] = useState('');

  const maxVal = RANGES[difficulty].max;

  const resetGame = (nextDiff: Difficulty = difficulty) => {
    const nextMax = RANGES[nextDiff].max;
    setDifficulty(nextDiff);
    setSecret(randomSecret(nextMax));
    setInput('');
    setLowBound(1);
    setHighBound(nextMax);
    setHistory([]);
    setWon(false);
    setScore(0);
    setError('');
  };

  const handleGuess = (e: React.FormEvent) => {
    e.preventDefault();
    if (won) return;

    const num = Number(input);
    if (!Number.isInteger(num) || num < 1 || num > maxVal) {
      setError(`Enter a whole number between 1 and ${maxVal}.`);
      return;
    }

    setError('');
    setInput('');

    if (num === secret) {
      const attempts = history.length + 1;
      const earned = Math.max(50, RANGES[difficulty].basePts - (attempts - 1) * 18);
      setHistory([{guess: num, hint: 'exact'}, ...history]);
      setWon(true);
      setScore(earned);
      soundEngine.playSuccess(state.soundMuted);
      recordGameResult({
        slug: 'number-guess',
        score: earned,
        won: true,
        detail: `Found ${secret} in ${attempts} tries (${difficulty})`,
      });
    } else if (num > secret) {
      setHistory([{guess: num, hint: 'high'}, ...history]);
      setHighBound((prev) => Math.min(prev, num - 1));
      soundEngine.playTone(300, 80, 'sine', 0.07, state.soundMuted);
    } else {
      setHistory([{guess: num, hint: 'low'}, ...history]);
      setLowBound((prev) => Math.max(prev, num + 1));
      soundEngine.playTone(420, 80, 'sine', 0.07, state.soundMuted);
    }
  };

  const lastEntry = history[0];

  return (
    <GameShell
      game={game}
      currentScore={score}
      onRestart={() => resetGame(difficulty)}
      showSoundToggle
    >
      <div className="max-w-md mx-auto">
        {/* Difficulty Selector */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div className="inline-flex rounded-xl bg-slate-100 dark:bg-[#212134] p-1">
            {(
              [
                {id: 'easy', label: '1–50'},
                {id: 'medium', label: '1–100'},
                {id: 'hard', label: '1–500'},
              ] as {id: Difficulty; label: string}[]
            ).map((d) => (
              <button
                key={d.id}
                type="button"
                onClick={() => resetGame(d.id)}
                className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  difficulty === d.id
                    ? 'bg-[#7657F6] text-white'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                {d.label}
              </button>
            ))}
          </div>

          <span className="text-sm font-mono-nums text-slate-600 dark:text-slate-300">
            Attempts: <strong>{history.length}</strong>
          </span>
        </div>

        {/* Active Range Card */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#141422] p-5 text-center mb-5">
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Active Possible Range
          </div>
          <div className="mt-1 text-3xl font-extrabold font-mono-nums text-[#7657F6] dark:text-[#A18CFF]">
            {lowBound} – {highBound}
          </div>

          <div className="mt-3 min-h-[26px]" aria-live="polite">
            {lastEntry?.hint === 'high' && (
              <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#D97706] dark:text-[#FFB84D]">
                <ArrowDown className="w-4 h-4" />
                {lastEntry.guess} is Too High!
              </span>
            )}
            {lastEntry?.hint === 'low' && (
              <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#7657F6] dark:text-[#A18CFF]">
                <ArrowUp className="w-4 h-4" />
                {lastEntry.guess} is Too Low!
              </span>
            )}
            {lastEntry?.hint === 'exact' && (
              <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0E9378] dark:text-[#20C9A6]">
                <CheckCircle2 className="w-4 h-4" />
                Exact match! You found {secret} in {history.length} attempts.
              </span>
            )}
            {!lastEntry && (
              <span className="text-sm text-slate-500 dark:text-slate-400">
                Enter your first guess below.
              </span>
            )}
          </div>
        </div>

        {!won ? (
          <form onSubmit={handleGuess} className="space-y-2 mb-5">
            <div className="flex gap-2.5">
              <input
                type="number"
                inputMode="numeric"
                min={1}
                max={maxVal}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={`Guess 1–${maxVal}`}
                aria-label={`Guess a number between 1 and ${maxVal}`}
                className="flex-1 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#212134] px-4 py-3 text-base font-bold font-mono-nums text-[#202033] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#7657F6]/50"
              />
              <button
                type="submit"
                className="rounded-xl bg-[#7657F6] hover:bg-[#6444E8] px-5 py-3 text-sm font-semibold text-white cursor-pointer"
              >
                Guess
              </button>
            </div>
            {error && <p className="text-xs text-rose-500">{error}</p>}
          </form>
        ) : (
          <div className="mb-5 text-center">
            <button
              type="button"
              onClick={() => resetGame(difficulty)}
              className="rounded-xl bg-[#20C9A6] hover:bg-[#19B594] px-6 py-2.5 text-sm font-bold text-[#11111B] cursor-pointer"
            >
              Play Again
            </button>
          </div>
        )}

        {/* Guess History */}
        {history.length > 0 && (
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-800 max-h-48 overflow-y-auto">
            {history.map((item, idx) => (
              <div
                key={`${item.guess}-${idx}`}
                className="px-4 py-2 flex items-center justify-between text-sm font-mono-nums"
              >
                <span className="font-bold text-[#202033] dark:text-white">
                  #{history.length - idx}: {item.guess}
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  {item.hint === 'high'
                    ? 'Too high'
                    : item.hint === 'low'
                      ? 'Too low'
                      : 'Correct'}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </GameShell>
  );
}
