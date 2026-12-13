import {Hand, Scissors, Square} from 'lucide-react';
import {useState} from 'react';
import {GameShell} from '../components/GameShell';
import {getGameBySlug} from '../data/games';
import {usePlayerStats} from '../hooks/usePlayerStats';
import {soundEngine} from '../utils/sound';

type Choice = 'rock' | 'paper' | 'scissors';
type SeriesMode = 'endless' | 'bo5' | 'bo10';
type Outcome = 'win' | 'lose' | 'draw' | null;

const CHOICES: {id: Choice; label: string; emoji: string}[] = [
  {id: 'rock', label: 'Rock', emoji: '✊'},
  {id: 'paper', label: 'Paper', emoji: '✋'},
  {id: 'scissors', label: 'Scissors', emoji: '✌️'},
];

function getOutcome(player: Choice, cpu: Choice): Exclude<Outcome, null> {
  if (player === cpu) return 'draw';
  if (
    (player === 'rock' && cpu === 'scissors') ||
    (player === 'paper' && cpu === 'rock') ||
    (player === 'scissors' && cpu === 'paper')
  ) {
    return 'win';
  }
  return 'lose';
}

export function RockPaperScissors() {
  const game = getGameBySlug('rock-paper-scissors')!;
  const {state, recordGameResult} = usePlayerStats();

  const [seriesMode, setSeriesMode] = useState<SeriesMode>('bo5');
  const [playerChoice, setPlayerChoice] = useState<Choice | null>(null);
  const [cpuChoice, setCpuChoice] = useState<Choice | null>(null);
  const [outcome, setOutcome] = useState<Outcome>(null);
  const [animating, setAnimating] = useState(false);

  const [wins, setWins] = useState(0);
  const [losses, setLosses] = useState(0);
  const [draws, setDraws] = useState(0);
  const [score, setScore] = useState(0);

  const targetWins = seriesMode === 'bo5' ? 3 : seriesMode === 'bo10' ? 6 : Infinity;
  const seriesOver = wins >= targetWins || losses >= targetWins;

  const resetMatch = (nextMode: SeriesMode = seriesMode) => {
    setSeriesMode(nextMode);
    setPlayerChoice(null);
    setCpuChoice(null);
    setOutcome(null);
    setWins(0);
    setLosses(0);
    setDraws(0);
    setScore(0);
    setAnimating(false);
  };

  const playRound = (choice: Choice) => {
    if (animating || seriesOver) return;
    setAnimating(true);
    setPlayerChoice(choice);
    setCpuChoice(null);
    setOutcome(null);

    setTimeout(() => {
      const cpu = CHOICES[Math.floor(Math.random() * CHOICES.length)].id;
      const result = getOutcome(choice, cpu);
      setCpuChoice(cpu);
      setOutcome(result);
      setAnimating(false);

      let nextWins = wins;
      let nextLosses = losses;
      let nextScore = score;

      if (result === 'win') {
        nextWins += 1;
        nextScore += 30;
        setWins(nextWins);
        setScore(nextScore);
        soundEngine.playSuccess(state.soundMuted);
      } else if (result === 'lose') {
        nextLosses += 1;
        setLosses(nextLosses);
        soundEngine.playError(state.soundMuted);
      } else {
        nextScore += 10;
        setDraws((d) => d + 1);
        setScore(nextScore);
        soundEngine.playTone(400, 100, 'sine', 0.08, state.soundMuted);
      }

      if (seriesMode === 'endless') {
        recordGameResult({
          slug: 'rock-paper-scissors',
          score: nextScore,
          won: result === 'win',
          detail: `Endless round (${result})`,
        });
      } else if (nextWins >= targetWins || nextLosses >= targetWins) {
        const wonSeries = nextWins >= targetWins;
        const bonus = wonSeries ? (seriesMode === 'bo10' ? 120 : 60) : 0;
        const finalScore = nextScore + bonus;
        setScore(finalScore);
        recordGameResult({
          slug: 'rock-paper-scissors',
          score: finalScore,
          won: wonSeries,
          detail: `${seriesMode.toUpperCase()} ${wonSeries ? 'Victory' : 'Defeat'}`,
        });
      }
    }, 240);
  };

  const renderIcon = (choice: Choice | null) => {
    if (!choice) return <span className="text-3xl opacity-40">?</span>;
    const found = CHOICES.find((c) => c.id === choice);
    return (
      <span className="text-5xl select-none" role="img" aria-label={found?.label}>
        {found?.emoji}
      </span>
    );
  };

  return (
    <GameShell
      game={game}
      currentScore={score}
      onRestart={() => resetMatch(seriesMode)}
      showSoundToggle
    >
      <div className="max-w-lg mx-auto">
        {/* Series Mode Selector */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
          {(
            [
              {id: 'bo5', label: 'Best of 5 (First to 3)'},
              {id: 'bo10', label: 'Best of 10 (First to 6)'},
              {id: 'endless', label: 'Endless'},
            ] as {id: SeriesMode; label: string}[]
          ).map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => resetMatch(m.id)}
              className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                seriesMode === m.id
                  ? 'bg-[#7657F6] text-white'
                  : 'bg-slate-100 dark:bg-[#212134] text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>

        {/* Match Scoreboard */}
        <div className="grid grid-cols-3 gap-3 mb-6 text-center">
          <div className="rounded-xl bg-[#20C9A6]/12 dark:bg-[#20C9A6]/20 py-2.5">
            <div className="text-xs font-medium text-[#0E9378] dark:text-[#20C9A6]">You</div>
            <div className="text-2xl font-extrabold font-mono-nums text-[#202033] dark:text-white">
              {wins}
            </div>
          </div>
          <div className="rounded-xl bg-slate-100 dark:bg-[#212134] py-2.5">
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">Draws</div>
            <div className="text-2xl font-extrabold font-mono-nums text-[#202033] dark:text-white">
              {draws}
            </div>
          </div>
          <div className="rounded-xl bg-[#7657F6]/10 dark:bg-[#7657F6]/20 py-2.5">
            <div className="text-xs font-medium text-[#7657F6] dark:text-[#A18CFF]">Computer</div>
            <div className="text-2xl font-extrabold font-mono-nums text-[#202033] dark:text-white">
              {losses}
            </div>
          </div>
        </div>

        {/* Battle Arena */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#212134] p-6 flex flex-col items-center justify-center min-h-[140px]">
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-2">
              Your Choice
            </span>
            <div className={animating ? 'animate-bounce' : ''}>{renderIcon(playerChoice)}</div>
          </div>
          <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#212134] p-6 flex flex-col items-center justify-center min-h-[140px]">
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-2">
              Computer
            </span>
            <div className={animating ? 'animate-bounce' : ''}>{renderIcon(cpuChoice)}</div>
          </div>
        </div>

        {/* Round / Series Outcome */}
        <div className="text-center min-h-[32px] mb-6" aria-live="polite">
          {seriesOver ? (
            <div className="space-y-2">
              <p
                className={`text-lg font-bold ${
                  wins >= targetWins
                    ? 'text-[#0E9378] dark:text-[#20C9A6]'
                    : 'text-rose-600 dark:text-rose-400'
                }`}
              >
                {wins >= targetWins
                  ? 'Series Victory! You beat the computer.'
                  : 'Computer won the series. Try again!'}
              </p>
              <button
                type="button"
                onClick={() => resetMatch(seriesMode)}
                className="inline-flex items-center justify-center rounded-xl bg-[#7657F6] hover:bg-[#6444E8] px-5 py-2 text-sm font-semibold text-white cursor-pointer"
              >
                Play New Series
              </button>
            </div>
          ) : outcome ? (
            <p
              className={`text-base font-bold ${
                outcome === 'win'
                  ? 'text-[#0E9378] dark:text-[#20C9A6]'
                  : outcome === 'lose'
                    ? 'text-rose-600 dark:text-rose-400'
                    : 'text-[#D97706] dark:text-[#FFB84D]'
              }`}
            >
              {outcome === 'win'
                ? 'You win this round!'
                : outcome === 'lose'
                  ? 'Computer wins this round.'
                  : 'Tie round!'}
            </p>
          ) : (
            <p className="text-sm text-slate-500 dark:text-slate-400">
              {animating ? 'Revealing choices...' : 'Pick Rock, Paper, or Scissors below'}
            </p>
          )}
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-3 gap-3">
          {CHOICES.map((c) => {
            const Icon = c.id === 'rock' ? Square : c.id === 'paper' ? Hand : Scissors;
            return (
              <button
                key={c.id}
                type="button"
                disabled={animating || seriesOver}
                onClick={() => playRound(c.id)}
                className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#212134] hover:border-[#7657F6] hover:bg-[#7657F6]/5 py-4 px-3 transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <span className="text-3xl" aria-hidden="true">
                  {c.emoji}
                </span>
                <span className="inline-flex items-center gap-1 text-sm font-semibold text-[#202033] dark:text-white">
                  <Icon className="w-3.5 h-3.5 opacity-60" aria-hidden="true" />
                  {c.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </GameShell>
  );
}
