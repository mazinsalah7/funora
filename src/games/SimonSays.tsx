import {useCallback, useEffect, useRef, useState} from 'react';
import {GameShell} from '../components/GameShell';
import {getGameBySlug} from '../data/games';
import {usePlayerStats} from '../hooks/usePlayerStats';
import {soundEngine} from '../utils/sound';

type PadId = 0 | 1 | 2 | 3;
type Phase = 'IDLE' | 'SHOWING' | 'INPUT' | 'GAME_OVER';

const PADS: {id: PadId; name: string; freq: number; baseClass: string; activeClass: string}[] = [
  {
    id: 0,
    name: 'Teal',
    freq: 329.63,
    baseClass: 'bg-[#20C9A6]/80 hover:bg-[#20C9A6] text-[#11111B]',
    activeClass: 'bg-[#20C9A6] ring-4 ring-[#20C9A6]/50 scale-[0.97] brightness-110 text-[#11111B]',
  },
  {
    id: 1,
    name: 'Rose',
    freq: 440,
    baseClass: 'bg-rose-500/85 hover:bg-rose-500 text-white',
    activeClass: 'bg-rose-400 ring-4 ring-rose-400/50 scale-[0.97] brightness-110 text-white',
  },
  {
    id: 2,
    name: 'Amber',
    freq: 554.37,
    baseClass: 'bg-[#FFB84D]/85 hover:bg-[#FFB84D] text-[#11111B]',
    activeClass: 'bg-[#FFB84D] ring-4 ring-[#FFB84D]/50 scale-[0.97] brightness-110 text-[#11111B]',
  },
  {
    id: 3,
    name: 'Violet',
    freq: 659.25,
    baseClass: 'bg-[#7657F6]/85 hover:bg-[#7657F6] text-white',
    activeClass: 'bg-[#8E73FF] ring-4 ring-[#7657F6]/50 scale-[0.97] brightness-110 text-white',
  },
];

export function SimonSays() {
  const game = getGameBySlug('simon-says')!;
  const {state, recordGameResult} = usePlayerStats();

  const [phase, setPhase] = useState<Phase>('IDLE');
  const [sequence, setSequence] = useState<PadId[]>([]);
  const [playerIndex, setPlayerIndex] = useState(0);
  const [activePad, setActivePad] = useState<PadId | null>(null);
  const [level, setLevel] = useState(0);
  const [score, setScore] = useState(0);

  const timersRef = useRef<number[]>([]);

  const clearAllTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  useEffect(() => {
    return () => clearAllTimers();
  }, [clearAllTimers]);

  const flashPad = useCallback(
    (pad: PadId, duration = 320) => {
      setActivePad(pad);
      soundEngine.playTone(PADS[pad].freq, duration, 'sine', 0.14, state.soundMuted);
      const t = window.setTimeout(() => {
        setActivePad((curr) => (curr === pad ? null : curr));
      }, duration);
      timersRef.current.push(t);
    },
    [state.soundMuted]
  );

  const playSequence = useCallback(
    (seq: PadId[]) => {
      clearAllTimers();
      setPhase('SHOWING');
      setPlayerIndex(0);
      const stepDelay = Math.max(330, 620 - seq.length * 22);

      seq.forEach((pad, idx) => {
        const t = window.setTimeout(() => {
          flashPad(pad, Math.min(320, stepDelay - 90));
        }, idx * stepDelay + 350);
        timersRef.current.push(t);
      });

      const doneTimer = window.setTimeout(() => {
        setPhase('INPUT');
      }, seq.length * stepDelay + 420);
      timersRef.current.push(doneTimer);
    },
    [clearAllTimers, flashPad]
  );

  const startGame = useCallback(() => {
    clearAllTimers();
    const firstPad = Math.floor(Math.random() * 4) as PadId;
    const initialSeq: PadId[] = [firstPad];
    setSequence(initialSeq);
    setLevel(1);
    setScore(0);
    playSequence(initialSeq);
  }, [clearAllTimers, playSequence]);

  const handlePadPress = (pad: PadId) => {
    if (phase !== 'INPUT') return;
    flashPad(pad, 200);

    if (sequence[playerIndex] !== pad) {
      clearAllTimers();
      setPhase('GAME_OVER');
      soundEngine.playError(state.soundMuted);
      const reachedLevel = Math.max(0, level - 1);
      recordGameResult({
        slug: 'simon-says',
        score,
        metric: reachedLevel,
        won: reachedLevel >= 5,
        detail: `Reached Level ${level}`,
      });
      return;
    }

    const nextIdx = playerIndex + 1;
    if (nextIdx >= sequence.length) {
      const nextScore = level * 10;
      setScore(nextScore);
      const nextPad = Math.floor(Math.random() * 4) as PadId;
      const nextSeq = [...sequence, nextPad];
      setSequence(nextSeq);
      setLevel(nextSeq.length);
      setPhase('SHOWING');
      const t = window.setTimeout(() => {
        playSequence(nextSeq);
      }, 600);
      timersRef.current.push(t);
    } else {
      setPlayerIndex(nextIdx);
    }
  };

  const bestLevel = state.stats['simon-says']?.bestMetric ?? 0;

  return (
    <GameShell
      game={game}
      currentScore={score}
      scoreDisplay={`Lvl ${level}`}
      bestOverride={`Lvl ${bestLevel}`}
      onRestart={startGame}
      showSoundToggle
    >
      <div className="max-w-md mx-auto text-center">
        <div className="mb-5 min-h-[28px]" aria-live="polite">
          {phase === 'IDLE' && (
            <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
              Press Start Game and watch the sequence carefully.
            </p>
          )}
          {phase === 'SHOWING' && (
            <p className="text-sm font-semibold text-[#7657F6] dark:text-[#A18CFF]">
              Watch the pattern (Level {level})...
            </p>
          )}
          {phase === 'INPUT' && (
            <p className="text-sm font-semibold text-[#0E9378] dark:text-[#20C9A6]">
              Your turn! ({playerIndex}/{sequence.length})
            </p>
          )}
          {phase === 'GAME_OVER' && (
            <p className="text-base font-bold text-rose-600 dark:text-rose-400">
              Wrong pad! You reached Level {level} ({score} pts).
            </p>
          )}
        </div>

        {/* 4 Colored Pads */}
        <div className="grid grid-cols-2 gap-3.5 max-w-[330px] mx-auto aspect-square mb-6">
          {PADS.map((pad) => {
            const isLit = activePad === pad.id;
            return (
              <button
                key={pad.id}
                type="button"
                disabled={phase !== 'INPUT'}
                onClick={() => handlePadPress(pad.id)}
                aria-label={`${pad.name} pad ${pad.id + 1}`}
                className={`rounded-2xl font-display font-bold text-lg flex flex-col items-center justify-center transition-all duration-100 select-none cursor-pointer disabled:cursor-default ${
                  isLit ? pad.activeClass : pad.baseClass
                }`}
              >
                <span className="text-xs opacity-80 font-mono-nums mb-1">{pad.id + 1}</span>
                <span>{pad.name}</span>
              </button>
            );
          })}
        </div>

        {(phase === 'IDLE' || phase === 'GAME_OVER') && (
          <button
            type="button"
            onClick={startGame}
            className="inline-flex items-center justify-center rounded-xl bg-[#7657F6] hover:bg-[#6444E8] px-6 py-3 text-sm font-semibold text-white cursor-pointer transition-colors"
          >
            {phase === 'IDLE' ? 'Start Game' : 'Play Again'}
          </button>
        )}
      </div>
    </GameShell>
  );
}
