import {Delete} from 'lucide-react';
import {useCallback, useEffect, useState} from 'react';
import {GameShell} from '../components/GameShell';
import {getGameBySlug} from '../data/games';
import {usePlayerStats} from '../hooks/usePlayerStats';
import {soundEngine} from '../utils/sound';

const WORD_BANK = [
  'ABOUT', 'ABOVE', 'ACTOR', 'ACUTE', 'ADMIT', 'ADOPT', 'ADULT', 'AFTER', 'AGAIN', 'AGENT',
  'AGREE', 'AHEAD', 'ALARM', 'ALBUM', 'ALERT', 'ALIKE', 'ALIVE', 'ALLOW', 'ALONE', 'ALONG',
  'ALTER', 'AMONG', 'ANGER', 'ANGLE', 'ANGRY', 'APART', 'APPLE', 'APPLY', 'ARENA', 'ARGUE',
  'ARISE', 'ARRAY', 'ASIDE', 'ASSET', 'AUDIO', 'AUDIT', 'AVOID', 'AWARD', 'AWARE', 'BADLY',
  'BAKER', 'BASES', 'BASIC', 'BASIS', 'BEACH', 'BEGAN', 'BEGIN', 'BEGUN', 'BEING', 'BELOW',
  'BENCH', 'BILLY', 'BIRTH', 'BLACK', 'BLAME', 'BLIND', 'BLOCK', 'BLOOD', 'BOARD', 'BOOST',
  'BOOTH', 'BOUND', 'BRAIN', 'BRAND', 'BREAD', 'BREAK', 'BREED', 'BRIEF', 'BRING', 'BROAD',
  'BROKE', 'BROWN', 'BUILD', 'BUILT', 'BUYER', 'CABLE', 'CALIF', 'CARRY', 'CATCH', 'CAUSE',
  'CHAIN', 'CHAIR', 'CHART', 'CHASE', 'CHEAP', 'CHECK', 'CHEST', 'CHIEF', 'CHILD', 'CHINA',
  'CHOSE', 'CIVIL', 'CLAIM', 'CLASS', 'CLEAN', 'CLEAR', 'CLICK', 'CLOCK', 'CLOSE', 'COACH',
  'COAST', 'COULD', 'COUNT', 'COURT', 'COVER', 'CRAFT', 'CRASH', 'CREAM', 'CRIME', 'CROSS',
  'CROWD', 'CROWN', 'CURVE', 'CYCLE', 'DAILY', 'DANCE', 'DATED', 'DEALT', 'DEATH', 'DEBUT',
  'DELAY', 'DEPTH', 'DOING', 'DOUBT', 'DOZEN', 'DRAFT', 'DRAMA', 'DRAWN', 'DREAM', 'DRESS',
  'DRINK', 'DRIVE', 'DROVE', 'DYING', 'EAGER', 'EARLY', 'EARTH', 'EIGHT', 'ELITE', 'EMPTY',
  'ENEMY', 'ENJOY', 'ENTER', 'ENTRY', 'EQUAL', 'ERROR', 'EVENT', 'EVERY', 'EXACT', 'EXIST',
  'EXTRA', 'FAITH', 'FALSE', 'FAULT', 'FIBER', 'FIELD', 'FIFTH', 'FIFTY', 'FIGHT', 'FINAL',
  'FIRST', 'FIXED', 'FLASH', 'FLEET', 'FLOOR', 'FLUID', 'FOCUS', 'FORCE', 'FORTH', 'FORTY',
  'FORUM', 'FOUND', 'FRAME', 'FRANK', 'FRAUD', 'FRESH', 'FRONT', 'FRUIT', 'FULLY', 'FUNNY',
  'GIANT', 'GIVEN', 'GLASS', 'GLOBE', 'GOING', 'GRACE', 'GRADE', 'GRAND', 'GRANT', 'GRASS',
  'GREAT', 'GREEN', 'GROSS', 'GROUP', 'GROWN', 'GUARD', 'GUESS', 'GUEST', 'GUIDE', 'HAPPY',
  'HEART', 'HEAVY', 'HENCE', 'HORSE', 'HOTEL', 'HOUSE', 'HUMAN', 'IDEAL', 'IMAGE', 'INDEX',
  'INNER', 'INPUT', 'ISSUE', 'JOINT', 'JUDGE', 'KNOWN', 'LABEL', 'LARGE', 'LASER', 'LATER',
  'LAUGH', 'LAYER', 'LEARN', 'LEASE', 'LEAST', 'LEAVE', 'LEGAL', 'LEVEL', 'LIGHT', 'LIMIT',
  'LOCAL', 'LOGIC', 'LOOSE', 'LOWER', 'LUCKY', 'LUNCH', 'MAGIC', 'MAJOR', 'MAKER', 'MARCH',
  'MATCH', 'MAYBE', 'MAYOR', 'MEANT', 'MEDIA', 'METAL', 'MIGHT', 'MINOR', 'MINUS', 'MIXED',
  'MODEL', 'MONEY', 'MONTH', 'MORAL', 'MOTOR', 'MOUNT', 'MOUSE', 'MOUTH', 'MOVIE', 'MUSIC',
  'NEEDS', 'NEVER', 'NEWLY', 'NIGHT', 'NOISE', 'NORTH', 'NOTED', 'NOVEL', 'NURSE', 'OCCUR',
  'OCEAN', 'OFFER', 'OFTEN', 'ORDER', 'OTHER', 'OUGHT', 'PAINT', 'PANEL', 'PAPER', 'PARTY',
  'PEACE', 'PHASE', 'PHONE', 'PHOTO', 'PIECE', 'PILOT', 'PITCH', 'PLACE', 'PLAIN', 'PLANE',
  'PLANT', 'PLATE', 'POINT', 'POUND', 'POWER', 'PRESS', 'PRICE', 'PRIDE', 'PRIME', 'PRINT',
  'PRIOR', 'PRIZE', 'PROOF', 'PROUD', 'PROVE', 'QUEEN', 'QUICK', 'QUIET', 'QUITE', 'RADIO',
  'RAISE', 'RANGE', 'RAPID', 'RATIO', 'REACH', 'REACT', 'READY', 'REFER', 'RIGHT', 'RIVAL',
  'RIVER', 'ROBOT', 'ROGER', 'ROMAN', 'ROUGH', 'ROUND', 'ROUTE', 'ROYAL', 'RURAL', 'SCALE',
  'SCENE', 'SCOPE', 'SCORE', 'SENSE', 'SERVE', 'SEVEN', 'SHALL', 'SHAPE', 'SHARE', 'SHARP',
  'SHEET', 'SHELF', 'SHELL', 'SHIFT', 'SHIRT', 'SHOCK', 'SHOOT', 'SHORT', 'SHOWN', 'SIGHT',
  'SINCE', 'SIXTH', 'SIXTY', 'SIZED', 'SKILL', 'SLEEP', 'SLIDE', 'SMALL', 'SMART', 'SMILE',
  'SMITH', 'SMOKE', 'SOLID', 'SOLVE', 'SORRY', 'SOUND', 'SOUTH', 'SPACE', 'SPARE', 'SPEAK',
  'SPEED', 'SPEND', 'SPENT', 'SPLIT', 'SPOKE', 'SPORT', 'STAFF', 'STAGE', 'STAKE', 'STAND',
  'START', 'STATE', 'STEAM', 'STEEL', 'STICK', 'STILL', 'STOCK', 'STONE', 'STOOD', 'STORE',
  'STORM', 'STORY', 'STRIP', 'STUCK', 'STUDY', 'STUFF', 'STYLE', 'SUGAR', 'SUITE', 'SUPER',
  'SWEET', 'TABLE', 'TAKEN', 'TASTE', 'TAXES', 'TEACH', 'TEETH', 'THANK', 'THEFT', 'THEIR',
  'THEME', 'THERE', 'THESE', 'THICK', 'THING', 'THINK', 'THIRD', 'THOSE', 'THREE', 'THREW',
  'THROW', 'TIGHT', 'TIMES', 'TIRED', 'TITLE', 'TODAY', 'TOPIC', 'TOTAL', 'TOUCH', 'TOUGH',
  'TOWER', 'TRACK', 'TRADE', 'TRAIN', 'TREAT', 'TREND', 'TRIAL', 'TRIED', 'TRIES', 'TRUCK',
  'TRULY', 'TRUST', 'TRUTH', 'TWICE', 'UNDER', 'UNION', 'UNITY', 'UNTIL', 'UPPER', 'UPSET',
  'URBAN', 'USAGE', 'USUAL', 'VALID', 'VALUE', 'VIDEO', 'VIRUS', 'VISIT', 'VITAL', 'VOICE',
  'WASTE', 'WATCH', 'WATER', 'WHEEL', 'WHERE', 'WHICH', 'WHILE', 'WHITE', 'WHOLE', 'WHOSE',
  'WOMAN', 'WORLD', 'WORRY', 'WORSE', 'WORST', 'WORTH', 'WOULD', 'WOUND', 'WRITE', 'WRONG',
  'WROTE', 'YIELD', 'YOUNG', 'YOUTH',
];

const KEYBOARD_ROWS = [
  ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
  ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
  ['ENTER', 'Z', 'X', 'C', 'V', 'B', 'N', 'M', 'BACK'],
];

type LetterState = 'correct' | 'present' | 'absent';

function evaluateGuess(guess: string, target: string): LetterState[] {
  const result: LetterState[] = Array(5).fill('absent');
  const targetChars = target.split('');
  const guessChars = guess.split('');

  for (let i = 0; i < 5; i++) {
    if (guessChars[i] === targetChars[i]) {
      result[i] = 'correct';
      targetChars[i] = '#';
    }
  }
  for (let i = 0; i < 5; i++) {
    if (result[i] === 'correct') continue;
    const foundIdx = targetChars.indexOf(guessChars[i]);
    if (foundIdx !== -1) {
      result[i] = 'present';
      targetChars[foundIdx] = '#';
    }
  }
  return result;
}

function pickRandomWord(): string {
  return WORD_BANK[Math.floor(Math.random() * WORD_BANK.length)];
}

export function WordGuess() {
  const game = getGameBySlug('word-guess')!;
  const {state, recordGameResult} = usePlayerStats();

  const [target, setTarget] = useState<string>(() => pickRandomWord());
  const [guesses, setGuesses] = useState<string[]>([]);
  const [currentGuess, setCurrentGuess] = useState('');
  const [status, setStatus] = useState<'PLAYING' | 'WON' | 'LOST'>('PLAYING');
  const [notice, setNotice] = useState('');
  const [score, setScore] = useState(0);

  const startNewPuzzle = useCallback(() => {
    setTarget(pickRandomWord());
    setGuesses([]);
    setCurrentGuess('');
    setStatus('PLAYING');
    setNotice('');
  }, []);

  const submitGuess = useCallback(() => {
    if (status !== 'PLAYING') return;
    if (currentGuess.length !== 5) {
      setNotice('Enter a 5-letter word first.');
      return;
    }

    const nextGuesses = [...guesses, currentGuess];
    setGuesses(nextGuesses);
    setCurrentGuess('');
    setNotice('');

    if (currentGuess === target) {
      const earned = Math.max(100, (7 - nextGuesses.length) * 100);
      setScore(earned);
      setStatus('WON');
      soundEngine.playSuccess(state.soundMuted);
      recordGameResult({
        slug: 'word-guess',
        score: earned,
        won: true,
        detail: `Solved "${target}" in ${nextGuesses.length}/6 tries`,
      });
    } else if (nextGuesses.length >= 6) {
      setScore(0);
      setStatus('LOST');
      soundEngine.playError(state.soundMuted);
      recordGameResult({
        slug: 'word-guess',
        score: 0,
        won: false,
        detail: `Missed "${target}"`,
      });
    } else {
      soundEngine.playTone(420, 70, 'sine', 0.06, state.soundMuted);
    }
  }, [currentGuess, guesses, recordGameResult, state.soundMuted, status, target]);

  const handleKeyInput = useCallback(
    (key: string) => {
      if (status !== 'PLAYING') return;
      if (key === 'ENTER') {
        submitGuess();
        return;
      }
      if (key === 'BACK' || key === 'BACKSPACE') {
        setNotice('');
        setCurrentGuess((prev) => prev.slice(0, -1));
        return;
      }
      if (/^[A-Z]$/.test(key) && currentGuess.length < 5) {
        setNotice('');
        setCurrentGuess((prev) => prev + key);
      }
    },
    [currentGuess.length, status, submitGuess]
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const k = e.key.toUpperCase();
      if (k === 'ENTER' || k === 'BACKSPACE' || /^[A-Z]$/.test(k)) {
        handleKeyInput(k);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleKeyInput]);

  // Compute best keyboard state per letter
  const keyStates: Record<string, LetterState> = {};
  for (const g of guesses) {
    const evals = evaluateGuess(g, target);
    for (let i = 0; i < 5; i++) {
      const ch = g[i];
      const st = evals[i];
      const existing = keyStates[ch];
      if (st === 'correct') keyStates[ch] = 'correct';
      else if (st === 'present' && existing !== 'correct') keyStates[ch] = 'present';
      else if (!existing) keyStates[ch] = 'absent';
    }
  }

  return (
    <GameShell
      game={game}
      currentScore={score}
      onRestart={startNewPuzzle}
      showSoundToggle
    >
      <div className="max-w-md mx-auto">
        {notice && (
          <p className="text-center text-sm font-medium text-[#D97706] dark:text-[#FFB84D] mb-3">
            {notice}
          </p>
        )}

        {/* 6x5 Word Grid */}
        <div className="grid grid-rows-6 gap-2 max-w-[310px] mx-auto mb-6">
          {Array.from({length: 6}).map((_, rowIdx) => {
            const committed = guesses[rowIdx];
            const isCurrent = rowIdx === guesses.length && status === 'PLAYING';
            const evals = committed ? evaluateGuess(committed, target) : null;

            return (
              <div key={rowIdx} className="grid grid-cols-5 gap-2">
                {Array.from({length: 5}).map((__, colIdx) => {
                  const char = committed
                    ? committed[colIdx]
                    : isCurrent
                      ? currentGuess[colIdx] ?? ''
                      : '';
                  const cellState = evals ? evals[colIdx] : null;

                  let style =
                    'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#212134] text-[#202033] dark:text-white';
                  if (cellState === 'correct') {
                    style = 'border-[#20C9A6] bg-[#20C9A6] text-[#11111B]';
                  } else if (cellState === 'present') {
                    style = 'border-[#FFB84D] bg-[#FFB84D] text-[#11111B]';
                  } else if (cellState === 'absent') {
                    style = 'border-slate-400 dark:border-slate-600 bg-slate-500 dark:bg-slate-700 text-white';
                  } else if (char) {
                    style =
                      'border-[#7657F6] bg-white dark:bg-[#25253A] text-[#202033] dark:text-white';
                  }

                  return (
                    <div
                      key={colIdx}
                      className={`aspect-square rounded-xl border-2 flex items-center justify-center text-xl font-extrabold font-display select-none transition-colors ${style}`}
                    >
                      {char}
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>

        {(status === 'WON' || status === 'LOST') && (
          <div className="mb-6 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#212134] p-4 text-center">
            <p className="text-base font-bold text-[#202033] dark:text-white">
              {status === 'WON'
                ? `Brilliant! You solved "${target}" (+${score} pts)`
                : `Out of guesses! The word was "${target}".`}
            </p>
            <button
              type="button"
              onClick={startNewPuzzle}
              className="mt-3 rounded-xl bg-[#7657F6] hover:bg-[#6444E8] px-5 py-2 text-sm font-semibold text-white cursor-pointer"
            >
              New Puzzle
            </button>
          </div>
        )}

        {/* On-Screen QWERTY Keyboard */}
        <div className="space-y-1.5 select-none">
          {KEYBOARD_ROWS.map((row, rIdx) => (
            <div key={rIdx} className="flex justify-center gap-1 sm:gap-1.5">
              {row.map((key) => {
                const st = keyStates[key];
                let keyStyle =
                  'bg-slate-200/80 dark:bg-[#2A2A40] text-[#202033] dark:text-white hover:bg-slate-300 dark:hover:bg-slate-700';
                if (st === 'correct') keyStyle = 'bg-[#20C9A6] text-[#11111B]';
                else if (st === 'present') keyStyle = 'bg-[#FFB84D] text-[#11111B]';
                else if (st === 'absent') keyStyle = 'bg-slate-500 dark:bg-slate-700 text-white opacity-75';

                const isWide = key === 'ENTER' || key === 'BACK';

                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => handleKeyInput(key)}
                    aria-label={key === 'BACK' ? 'Backspace' : key}
                    className={`h-11 rounded-lg font-bold text-xs sm:text-sm flex items-center justify-center transition-colors cursor-pointer ${
                      isWide ? 'px-2.5 sm:px-3.5' : 'flex-1 max-w-[38px]'
                    } ${keyStyle}`}
                  >
                    {key === 'BACK' ? <Delete className="w-4 h-4" /> : key}
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </GameShell>
  );
}
