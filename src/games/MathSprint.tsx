import {CheckCircle2, XCircle} from 'lucide-react';
import {useCallback, useEffect, useRef, useState} from 'react';
import {GameShell} from '../components/GameShell';
import {getGameBySlug} from '../data/games';
import {usePlayerStats} from '../hooks/usePlayerStats';
import {soundEngine} from '../utils/sound';

type Difficulty = 'easy' | 'medium' | 'hard';
type Phase = 'IDLE' | 'PLAYING' | 'FINISHED';

interface Question {
  prompt: string;
  answer: number;
}

function generateQuestion(diff: Difficulty): Question {
  const ops = ['+', '-', '×', '÷'] as const;
  const op = ops[Math.floor(Math.random() * ops.length)];
  const maxAdd = diff === 'easy' ? 20 : diff === 'medium' ? 60 : 150;
  const maxMul = diff === 'easy' ? 9 : diff === 'medium' ? 14 : 22;

  if (op === '+') {
    const a = 2 + Math.floor(Math.random() * maxAdd);
    const b = 2 + Math.floor(Math.random() * maxAdd);
    return {prompt: `${a} + ${b}`, answer: a + b};
  }
  if (op === '-') {
    const a = 5 + Math.floor(Math.random() * maxAdd);
    const b = 1 + Math.floor(Math.random() * a);
    return {prompt: `${a} − ${b}`, answer: a - b};
  }
  if (op === '×') {
    const a = 2 + Math.floor(Math.random() * maxMul);
    const b = 2 + Math.floor(Math.random() * maxMul);
    return {prompt: `${a} × ${b}`, answer: a * b};
  }
  // Clean integer division
  const divisor = 2 + Math.floor(Math.random() * (diff === 'easy' ? 8 : 12));
  const quotient = 2 + Math.floor(Math.random() * (diff === 'easy' ? 10 : 15));
  return {prompt: `${divisor * quotient} ÷ ${divisor}`, answer: quotient};
}

export function MathSprint() {
  const game = getGameBySlug('math-sprint')!;
  const {state, recordGameResult} = usePlayerStats();

  const [difficulty, setDifficulty] = useState<Difficulty>('medium');
  const [phase, setPhase] = useState<Phase>('IDLE');
  const [question, setQuestion] = useState<Question>(() => generateQuestion('medium'));
  const [input, setInput] = useState('');
  const [timeLeft, setTimeLeft] = useState(60);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [solvedCount, setSolvedCount] = useState(0);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);

  const inputRef = useRef<HTMLInputElement | null>(null);
  const scoreRef = useRef(0);
  const solvedRef = useRef(0);

  const startSprint = useCallback(
    (nextDiff: Difficulty = difficulty) => {
      setDifficulty(nextDiff);
      setPhase('PLAYING');
      setQuestion(generateQuestion(nextDiff));
      setInput('');
      setTimeLeft(60);
      setScore(0);
      scoreRef.current = 0;
      setStreak(0);
      setSolvedCount(0);
      solvedRef.current = 0;
      setFeedback(null);
      setTimeout(() => inputRef.current?.focus(), 40);
    },
    [difficulty]
  );

  useEffect(() => {
    if (phase !== 'PLAYING') return;
    const t = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setPhase('FINISHED');
          soundEngine.playSuccess(state.soundMuted);
          recordGameResult({
            slug: 'math-sprint',
            score: scoreRef.current,
            won: scoreRef.current >= 100,
            detail: `${solvedRef.current} solved on ${difficulty}`,
          });
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [difficulty, phase, recordGameResult, state.soundMuted]);

  const submitAnswer = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (phase !== 'PLAYING' || input.trim() === '') return;

    const val = Number(input.trim());
    if (val === question.answer) {
      const nextStreak = streak + 1;
      const diffMult = difficulty === 'hard' ? 20 : difficulty === 'medium' ? 15 : 10;
      const pts = diffMult + Math.min(25, (nextStreak - 1) * 3);
      const nextScore = score + pts;
      setScore(nextScore);
      scoreRef.current = nextScore;
      setStreak(nextStreak);
      setSolvedCount((c) => {
        solvedRef.current = c + 1;
        return c + 1;
      });
      setFeedback('correct');
      soundEngine.playTone(640, 80, 'triangle', 0.09, state.soundMuted);
    } else {
      setStreak(0);
      setFeedback('wrong');
      soundEngine.playError(state.soundMuted);
    }

    setInput('');
    setQuestion(generateQuestion(difficulty));
    setTimeout(() => setFeedback(null), 550);
  };

  return (
    <GameShell
      game={game}
      currentScore={score}
      onRestart={() => startSprint(difficulty)}
      showSoundToggle
    >
      <div className="max-w-md mx-auto text-center">
        {/* Difficulty Tabs */}
        <div className="flex items-center justify-between gap-3 mb-5">
          <div className="inline-flex rounded-xl bg-slate-100 dark:bg-[#212134] p-1">
            {(['easy', 'medium', 'hard'] as Difficulty[]).map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => startSprint(d)}
                className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold capitalize transition-colors cursor-pointer ${
                  difficulty === d
                    ? 'bg-[#7657F6] text-white'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                {d}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3 text-sm font-mono-nums text-slate-600 dark:text-slate-300">
            <span>Streak: <strong>{streak}</strong></span>
            <span>Time: <strong className={timeLeft <= 10 && phase === 'PLAYING' ? 'text-rose-500' : ''}>{timeLeft}s</strong></span>
          </div>
        </div>

        {phase === 'IDLE' && (
          <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#212134] p-8">
            <h2 className="text-xl font-bold text-[#202033] dark:text-white">
              60-Second Arithmetic Challenge
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              Solve addition, subtraction, multiplication, and division problems as quickly as you can.
            </p>
            <button
              type="button"
              onClick={() => startSprint(difficulty)}
              className="mt-5 rounded-xl bg-[#7657F6] hover:bg-[#6444E8] px-6 py-2.5 text-sm font-semibold text-white cursor-pointer"
            >
              Start Sprint
            </button>
          </div>
        )}

        {phase === 'PLAYING' && (
          <div className="space-y-4">
            <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#141422] py-8 px-4">
              <div className="text-4xl sm:text-5xl font-extrabold font-mono-nums text-[#202033] dark:text-white">
                {question.prompt} = ?
              </div>

              <div className="mt-3 min-h-[24px] flex items-center justify-center">
                {feedback === 'correct' && (
                  <span className="inline-flex items-center gap-1 text-sm font-semibold text-[#0E9378] dark:text-[#20C9A6]">
                    <CheckCircle2 className="w-4 h-4" /> Correct!
                  </span>
                )}
                {feedback === 'wrong' && (
                  <span className="inline-flex items-center gap-1 text-sm font-semibold text-rose-600 dark:text-rose-400">
                    <XCircle className="w-4 h-4" /> Incorrect
                  </span>
                )}
              </div>
            </div>

            <form onSubmit={submitAnswer} className="flex gap-2.5">
              <input
                ref={inputRef}
                type="number"
                inputMode="numeric"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type answer..."
                aria-label="Math answer"
                className="flex-1 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#212134] px-4 py-3 text-lg font-bold font-mono-nums text-center text-[#202033] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#7657F6]/50"
              />
              <button
                type="submit"
                className="rounded-xl bg-[#7657F6] hover:bg-[#6444E8] px-5 py-3 text-sm font-semibold text-white cursor-pointer"
              >
                Submit
              </button>
            </form>

            {/* Quick Mobile Keypad */}
            <div className="grid grid-cols-3 gap-2 pt-1 sm:hidden">
              {['1', '2', '3', '4', '5', '6', '7', '8', '9', 'Clear', '0', 'Go'].map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => {
                    if (k === 'Clear') setInput('');
                    else if (k === 'Go') submitAnswer();
                    else setInput((prev) => prev + k);
                  }}
                  className={`h-11 rounded-xl font-bold text-base cursor-pointer ${
                    k === 'Go'
                      ? 'bg-[#20C9A6] text-[#11111B]'
                      : 'border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#212134] text-[#202033] dark:text-white'
                  }`}
                >
                  {k}
                </button>
              ))}
            </div>
          </div>
        )}

        {phase === 'FINISHED' && (
          <div className="rounded-2xl border border-[#20C9A6]/50 bg-[#20C9A6]/12 dark:bg-[#20C9A6]/18 p-7">
            <h2 className="text-2xl font-extrabold text-[#202033] dark:text-white">
              Sprint Complete!
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-700 dark:text-slate-200 font-mono-nums">
              Solved <strong>{solvedCount}</strong> equations · Score: <strong>{score} pts</strong>
            </p>
            <button
              type="button"
              onClick={() => startSprint(difficulty)}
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
