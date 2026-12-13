import {Check, X} from 'lucide-react';
import {useCallback, useEffect, useRef, useState} from 'react';
import {GameShell} from '../components/GameShell';
import {getGameBySlug} from '../data/games';
import {usePlayerStats} from '../hooks/usePlayerStats';
import {soundEngine} from '../utils/sound';

interface ColorOption {
  name: string;
  hex: string;
}

const COLORS: ColorOption[] = [
  {name: 'VIOLET', hex: '#7657F6'},
  {name: 'TEAL', hex: '#20C9A6'},
  {name: 'AMBER', hex: '#FFB84D'},
  {name: 'CRIMSON', hex: '#EF4444'},
  {name: 'BLUE', hex: '#3B82F6'},
];

interface PromptCard {
  word: string;
  inkHex: string;
  isMatch: boolean;
}

function generatePrompt(): PromptCard {
  const wordColor = COLORS[Math.floor(Math.random() * COLORS.length)];
  const shouldMatch = Math.random() < 0.5;
  let inkColor = wordColor;
  if (!shouldMatch) {
    const others = COLORS.filter((c) => c.name !== wordColor.name);
    inkColor = others[Math.floor(Math.random() * others.length)];
  }
  return {
    word: wordColor.name,
    inkHex: inkColor.hex,
    isMatch: shouldMatch,
  };
}

export function ColorMatch() {
  const game = getGameBySlug('color-match')!;
  const {state, recordGameResult} = usePlayerStats();

  const [phase, setPhase] = useState<'IDLE' | 'PLAYING' | 'FINISHED'>('IDLE');
  const [prompt, setPrompt] = useState<PromptCard>(() => generatePrompt());
  const [timeLeft, setTimeLeft] = useState(45);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);

  const scoreRef = useRef(0);

  const startGame = useCallback(() => {
    setPhase('PLAYING');
    setPrompt(generatePrompt());
    setTimeLeft(45);
    setScore(0);
    scoreRef.current = 0;
    setStreak(0);
    setFeedback(null);
  }, []);

  useEffect(() => {
    if (phase !== 'PLAYING') return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setPhase('FINISHED');
          soundEngine.playSuccess(state.soundMuted);
          recordGameResult({
            slug: 'color-match',
            score: scoreRef.current,
            won: scoreRef.current >= 100,
            detail: `Scored ${scoreRef.current} pts in 45s`,
          });
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [phase, recordGameResult, state.soundMuted]);

  const handleAnswer = useCallback(
    (playerSaysMatch: boolean) => {
      if (phase !== 'PLAYING') return;
      const isCorrect = playerSaysMatch === prompt.isMatch;
      if (isCorrect) {
        const nextStreak = streak + 1;
        const pts = 10 + Math.min(20, (nextStreak - 1) * 2);
        const nextScore = score + pts;
        setScore(nextScore);
        scoreRef.current = nextScore;
        setStreak(nextStreak);
        setFeedback('correct');
        soundEngine.playTone(600, 75, 'triangle', 0.08, state.soundMuted);
      } else {
        setStreak(0);
        const nextScore = Math.max(0, score - 5);
        setScore(nextScore);
        scoreRef.current = nextScore;
        setFeedback('wrong');
        soundEngine.playError(state.soundMuted);
      }
      setPrompt(generatePrompt());
      setTimeout(() => setFeedback(null), 320);
    },
    [phase, prompt.isMatch, score, state.soundMuted, streak]
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (phase !== 'PLAYING') return;
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handleAnswer(false);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleAnswer(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleAnswer, phase]);

  return (
    <GameShell
      game={game}
      currentScore={score}
      onRestart={startGame}
      showSoundToggle
    >
      <div className="max-w-md mx-auto text-center">
        <div className="flex items-center justify-between text-sm font-mono-nums text-slate-600 dark:text-slate-300 mb-5">
          <span>Streak: <strong>{streak}</strong></span>
          <span>Time: <strong className={timeLeft <= 7 && phase === 'PLAYING' ? 'text-rose-500' : ''}>{timeLeft}s</strong></span>
        </div>

        {phase === 'IDLE' && (
          <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#212134] p-8">
            <h2 className="text-xl font-bold text-[#202033] dark:text-white">
              Does the Color Match the Word?
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              Decide whether the displayed word meaning matches its ink color. You have 45 seconds!
            </p>
            <button
              type="button"
              onClick={startGame}
              className="mt-5 rounded-xl bg-[#7657F6] hover:bg-[#6444E8] px-6 py-2.5 text-sm font-semibold text-white cursor-pointer"
            >
              Start Challenge
            </button>
          </div>
        )}

        {phase === 'PLAYING' && (
          <>
            <div
              className={`rounded-2xl border-2 bg-slate-50 dark:bg-[#141422] py-12 px-4 mb-5 transition-colors ${
                feedback === 'correct'
                  ? 'border-[#20C9A6]'
                  : feedback === 'wrong'
                    ? 'border-rose-500'
                    : 'border-slate-200 dark:border-slate-700'
              }`}
            >
              <div className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-2">
                Does the ink color match the word?
              </div>
              <div
                className="text-4xl sm:text-5xl font-extrabold font-display tracking-wide select-none"
                style={{color: prompt.inkHex}}
              >
                {prompt.word}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3.5">
              <button
                type="button"
                onClick={() => handleAnswer(false)}
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#212134] hover:border-rose-500 py-4 text-base font-bold text-rose-600 dark:text-rose-400 cursor-pointer"
              >
                <X className="w-5 h-5" />
                <span>False (Mismatch)</span>
              </button>
              <button
                type="button"
                onClick={() => handleAnswer(true)}
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#20C9A6] hover:bg-[#19B594] py-4 text-base font-bold text-[#11111B] cursor-pointer"
              >
                <Check className="w-5 h-5" />
                <span>True (Match)</span>
              </button>
            </div>
            <p className="mt-3 text-xs text-slate-500 dark:text-slate-400 hidden sm:block">
              Tip: Press Left Arrow for False or Right Arrow for True
            </p>
          </>
        )}

        {phase === 'FINISHED' && (
          <div className="rounded-2xl border border-[#20C9A6]/50 bg-[#20C9A6]/12 dark:bg-[#20C9A6]/18 p-7">
            <h2 className="text-2xl font-extrabold text-[#202033] dark:text-white">
              Time’s Up!
            </h2>
            <p className="mt-2 text-base font-mono-nums text-slate-700 dark:text-slate-200">
              Final Score: <strong>{score} pts</strong>
            </p>
            <button
              type="button"
              onClick={startGame}
              className="mt-4 rounded-xl bg-[#7657F6] hover:bg-[#6444E8] px-6 py-2.5 text-sm font-semibold text-white cursor-pointer"
            >
              Play Again
            </button>
          </div>
        )}
      </div>
    </GameShell>
  );
}
