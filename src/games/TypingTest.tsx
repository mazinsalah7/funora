import {useCallback, useEffect, useRef, useState} from 'react';
import {GameShell} from '../components/GameShell';
import {getGameBySlug} from '../data/games';
import {usePlayerStats} from '../hooks/usePlayerStats';
import {soundEngine} from '../utils/sound';

const SENTENCES = [
  'Quick thinking and steady hands help every player solve tricky puzzles faster.',
  'Sunlight filtered through the tall pines as the morning train rolled across the valley.',
  'Great design blends clarity, speed, and thoughtful details that feel effortless to use.',
  'Practice builds rhythm at the keyboard until words flow smoothly without looking down.',
  'Explorers packed maps, compasses, and warm coats before crossing the mountain pass.',
  'Small daily habits compound into remarkable progress when you stay curious and focused.',
  'Bright stars shimmered above the quiet harbor while waves lapped against the wooden pier.',
  'Clean code is easy to read, simple to test, and resilient under unexpected conditions.',
];

type DurationOption = 30 | 60 | 120;

function generatePassage(): string {
  const shuffled = [...SENTENCES].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, 4).join(' ');
}

export function TypingTest() {
  const game = getGameBySlug('typing-test')!;
  const {state, recordGameResult} = usePlayerStats();

  const [duration, setDuration] = useState<DurationOption>(60);
  const [passage, setPassage] = useState<string>(() => generatePassage());
  const [typed, setTyped] = useState('');
  const [timeLeft, setTimeLeft] = useState<number>(60);
  const [running, setRunning] = useState(false);
  const [finished, setFinished] = useState(false);

  const inputRef = useRef<HTMLTextAreaElement | null>(null);
  const hasRecordedRef = useRef(false);

  const resetTest = useCallback((nextDuration: DurationOption = duration) => {
    setDuration(nextDuration);
    setPassage(generatePassage());
    setTyped('');
    setTimeLeft(nextDuration);
    setRunning(false);
    setFinished(false);
    hasRecordedRef.current = false;
    setTimeout(() => inputRef.current?.focus(), 40);
  }, [duration]);

  // Calculate live metrics
  let correctChars = 0;
  for (let i = 0; i < typed.length; i++) {
    if (typed[i] === passage[i]) correctChars++;
  }
  const elapsedSec = duration - timeLeft;
  const elapsedMinutes = Math.max(elapsedSec, 1) / 60;
  const wpm = typed.length > 0 ? Math.round(correctChars / 5 / elapsedMinutes) : 0;
  const accuracy =
    typed.length > 0 ? Math.round((correctChars / typed.length) * 100) : 100;

  useEffect(() => {
    if (!running || finished) return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          setFinished(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [running, finished]);

  useEffect(() => {
    if (finished && !hasRecordedRef.current) {
      hasRecordedRef.current = true;
      soundEngine.playSuccess(state.soundMuted);
      recordGameResult({
        slug: 'typing-test',
        score: wpm,
        metric: wpm,
        won: wpm >= 40,
        detail: `${wpm} WPM · ${accuracy}% accuracy (${duration}s)`,
      });
    }
  }, [accuracy, duration, finished, recordGameResult, state.soundMuted, wpm]);

  const handleChange = (val: string) => {
    if (finished) return;
    if (!running && val.length > 0) {
      setRunning(true);
    }
    // Extend passage automatically if user nears the end
    if (val.length > passage.length - 30) {
      setPassage((p) => `${p} ${generatePassage()}`);
    }
    setTyped(val);
  };

  return (
    <GameShell
      game={game}
      currentScore={wpm}
      scoreDisplay={`${wpm} WPM`}
      shareMessage={`I typed ${wpm} WPM with ${accuracy}% accuracy in FUNORA Typing Speed Test! Can you beat my speed?`}
      onRestart={() => resetTest(duration)}
      showSoundToggle
    >
      <div className="max-w-2xl mx-auto">
        {/* Mode & Live Metrics */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div className="inline-flex rounded-xl bg-slate-100 dark:bg-[#212134] p-1">
            {([30, 60, 120] as DurationOption[]).map((sec) => (
              <button
                key={sec}
                type="button"
                onClick={() => resetTest(sec)}
                className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  duration === sec
                    ? 'bg-[#7657F6] text-white'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                {sec}s
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4 text-sm font-mono-nums text-slate-700 dark:text-slate-200">
            <span>
              Time: <strong className={timeLeft <= 5 && running ? 'text-rose-500' : ''}>{timeLeft}s</strong>
            </span>
            <span>
              WPM: <strong>{wpm}</strong>
            </span>
            <span>
              Accuracy: <strong>{accuracy}%</strong>
            </span>
          </div>
        </div>

        {/* Highlighted Passage */}
        <div
          onClick={() => inputRef.current?.focus()}
          className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#141422] p-5 text-base sm:text-lg leading-relaxed font-mono-nums select-none cursor-text mb-4 max-h-56 overflow-y-auto"
        >
          {passage.split('').map((ch, idx) => {
            let cls = 'text-slate-400 dark:text-slate-500';
            if (idx < typed.length) {
              cls =
                typed[idx] === ch
                  ? 'text-[#0E9378] dark:text-[#20C9A6]'
                  : 'text-rose-600 dark:text-rose-400 bg-rose-500/15 rounded-xs';
            } else if (idx === typed.length && !finished) {
              cls =
                'text-[#202033] dark:text-white border-b-2 border-[#7657F6] bg-[#7657F6]/12';
            }
            return (
              <span key={idx} className={cls}>
                {ch}
              </span>
            );
          })}
        </div>

        {/* Input Box */}
        <label htmlFor="typing-input" className="sr-only">
          Type the passage above
        </label>
        <textarea
          id="typing-input"
          ref={inputRef}
          value={typed}
          onChange={(e) => handleChange(e.target.value)}
          disabled={finished}
          rows={3}
          spellCheck={false}
          autoComplete="off"
          autoCapitalize="off"
          placeholder={running ? '' : 'Click here and start typing to begin the countdown...'}
          className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#212134] px-4 py-3 text-sm sm:text-base font-mono-nums text-[#202033] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#7657F6]/50 disabled:opacity-60"
        />

        {finished && (
          <div className="mt-5 rounded-2xl border border-[#20C9A6]/50 bg-[#20C9A6]/12 dark:bg-[#20C9A6]/18 p-5 text-center">
            <h2 className="text-xl font-extrabold text-[#202033] dark:text-white">
              Time’s Up!
            </h2>
            <div className="mt-2 flex items-center justify-center gap-6 text-sm sm:text-base font-mono-nums">
              <span>
                Speed: <strong className="text-[#7657F6] dark:text-[#A18CFF]">{wpm} WPM</strong>
              </span>
              <span>
                Accuracy: <strong className="text-[#0E9378] dark:text-[#20C9A6]">{accuracy}%</strong>
              </span>
            </div>
            <button
              type="button"
              onClick={() => resetTest(duration)}
              className="mt-4 rounded-xl bg-[#7657F6] hover:bg-[#6444E8] px-5 py-2.5 text-sm font-semibold text-white cursor-pointer"
            >
              Restart Test
            </button>
          </div>
        )}
      </div>
    </GameShell>
  );
}
