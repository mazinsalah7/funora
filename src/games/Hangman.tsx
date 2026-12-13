import {Lightbulb} from 'lucide-react';
import {useCallback, useEffect, useState} from 'react';
import {GameShell} from '../components/GameShell';
import {getGameBySlug} from '../data/games';
import {usePlayerStats} from '../hooks/usePlayerStats';
import {soundEngine} from '../utils/sound';

type WordCategory = 'All' | 'Animals' | 'Countries' | 'Technology';

const WORD_CATEGORIES: Record<Exclude<WordCategory, 'All'>, {word: string; clue: string}[]> = {
  Animals: [
    {word: 'ELEPHANT', clue: 'Largest land mammal with a trunk'},
    {word: 'DOLPHIN', clue: 'Intelligent marine mammal'},
    {word: 'PENGUIN', clue: 'Flightless bird suited for icy waters'},
    {word: 'CHEETAH', clue: 'Fastest land sprinter'},
    {word: 'OCTOPUS', clue: 'Sea creature with eight arms'},
    {word: 'KANGAROO', clue: 'Australian marsupial that hops'},
    {word: 'FLAMINGO', clue: 'Tall pink wading bird'},
    {word: 'CHAMELEON', clue: 'Reptile known for shifting colors'},
  ],
  Countries: [
    {word: 'PORTUGAL', clue: 'Iberian nation on the Atlantic coast'},
    {word: 'JAPAN', clue: 'Island nation known as the Land of the Rising Sun'},
    {word: 'BRAZIL', clue: 'Largest country in South America'},
    {word: 'CANADA', clue: 'North American country with a maple leaf flag'},
    {word: 'MOROCCO', clue: 'North African nation famed for Marrakech'},
    {word: 'NORWAY', clue: 'Scandinavian country famous for deep fjords'},
    {word: 'THAILAND', clue: 'Southeast Asian nation with Bangkok as capital'},
    {word: 'ICELAND', clue: 'Nordic island of volcanoes and glaciers'},
  ],
  Technology: [
    {word: 'ALGORITHM', clue: 'Step-by-step problem-solving procedure'},
    {word: 'KEYBOARD', clue: 'Primary text input device'},
    {word: 'BROWSER', clue: 'Software used to explore websites'},
    {word: 'DATABASE', clue: 'Organized collection of structured data'},
    {word: 'SATELLITE', clue: 'Object orbiting a planet for communications'},
    {word: 'COMPILER', clue: 'Translates source code into machine instructions'},
    {word: 'QUANTUM', clue: 'Next-generation computing using qubits'},
    {word: 'FIREWALL', clue: 'Network security barrier filtering traffic'},
  ],
};

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
const MAX_WRONG = 6;

function pickWord(cat: WordCategory): {word: string; clue: string; category: string} {
  if (cat !== 'All') {
    const list = WORD_CATEGORIES[cat];
    const item = list[Math.floor(Math.random() * list.length)];
    return {...item, category: cat};
  }
  const keys = Object.keys(WORD_CATEGORIES) as Exclude<WordCategory, 'All'>[];
  const randomCat = keys[Math.floor(Math.random() * keys.length)];
  const list = WORD_CATEGORIES[randomCat];
  const item = list[Math.floor(Math.random() * list.length)];
  return {...item, category: randomCat};
}

export function Hangman() {
  const game = getGameBySlug('hangman')!;
  const {state, recordGameResult} = usePlayerStats();

  const [category, setCategory] = useState<WordCategory>('All');
  const [puzzle, setPuzzle] = useState(() => pickWord('All'));
  const [guessed, setGuessed] = useState<string[]>([]);
  const [hintUsed, setHintUsed] = useState(false);
  const [score, setScore] = useState(0);

  const wrongGuesses = guessed.filter((ch) => !puzzle.word.includes(ch));
  const wrongCount = wrongGuesses.length;
  const isWon = puzzle.word.split('').every((ch) => guessed.includes(ch));
  const isLost = wrongCount >= MAX_WRONG;

  const startNewWord = useCallback(
    (nextCat: WordCategory = category) => {
      setCategory(nextCat);
      setPuzzle(pickWord(nextCat));
      setGuessed([]);
      setHintUsed(false);
    },
    [category]
  );

  const guessLetter = useCallback(
    (letter: string) => {
      if (isWon || isLost || guessed.includes(letter)) return;
      const nextGuessed = [...guessed, letter];
      setGuessed(nextGuessed);

      const isCorrect = puzzle.word.includes(letter);
      if (isCorrect) {
        soundEngine.playTone(540, 80, 'triangle', 0.08, state.soundMuted);
      } else {
        soundEngine.playTone(220, 110, 'sine', 0.07, state.soundMuted);
      }

      const nextWrong = nextGuessed.filter((ch) => !puzzle.word.includes(ch)).length;
      const nextWon = puzzle.word.split('').every((ch) => nextGuessed.includes(ch));

      if (nextWon) {
        const earned = Math.max(40, 140 - nextWrong * 15 - (hintUsed ? 25 : 0));
        const nextTotal = score + earned;
        setScore(nextTotal);
        soundEngine.playSuccess(state.soundMuted);
        recordGameResult({
          slug: 'hangman',
          score: nextTotal,
          won: true,
          detail: `Solved "${puzzle.word}"`,
        });
      } else if (nextWrong >= MAX_WRONG) {
        soundEngine.playError(state.soundMuted);
        recordGameResult({
          slug: 'hangman',
          score,
          won: false,
          detail: `Missed "${puzzle.word}"`,
        });
      }
    },
    [guessed, hintUsed, isLost, isWon, puzzle.word, recordGameResult, score, state.soundMuted]
  );

  const handleUseHint = () => {
    if (isWon || isLost || hintUsed) return;
    const unguessed = puzzle.word.split('').filter((ch) => !guessed.includes(ch));
    if (unguessed.length === 0) return;
    setHintUsed(true);
    const reveal = unguessed[Math.floor(Math.random() * unguessed.length)];
    guessLetter(reveal);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const k = e.key.toUpperCase();
      if (/^[A-Z]$/.test(k)) guessLetter(k);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [guessLetter]);

  return (
    <GameShell
      game={game}
      currentScore={score}
      onRestart={() => startNewWord(category)}
      showSoundToggle
    >
      <div className="max-w-xl mx-auto">
        {/* Category Selector & Hint */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div className="inline-flex flex-wrap rounded-xl bg-slate-100 dark:bg-[#212134] p-1 gap-1">
            {(['All', 'Animals', 'Countries', 'Technology'] as WordCategory[]).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => startNewWord(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  category === cat
                    ? 'bg-[#7657F6] text-white'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={handleUseHint}
            disabled={hintUsed || isWon || isLost}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#FFB84D]/70 bg-[#FFB84D]/15 px-3 py-1.5 text-xs sm:text-sm font-semibold text-[#B45309] dark:text-[#FFB84D] disabled:opacity-45 cursor-pointer disabled:cursor-not-allowed"
          >
            <Lightbulb className="w-4 h-4" />
            <span>{hintUsed ? 'Hint Used' : 'Reveal Letter'}</span>
          </button>
        </div>

        {/* SVG Figure & Word Area */}
        <div className="grid grid-cols-1 sm:grid-cols-[160px_1fr] gap-6 items-center mb-6">
          <div className="mx-auto rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#212134] p-4">
            <svg viewBox="0 0 140 150" className="w-32 h-32" aria-label={`Hangman figure: ${wrongCount} of ${MAX_WRONG} wrong guesses`}>
              {/* Gallows */}
              <path
                d="M16 140H116M36 140V16H90V32"
                stroke="currentColor"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
                className="text-slate-400 dark:text-slate-500"
              />
              {/* 1: Head */}
              {wrongCount >= 1 && (
                <circle cx="90" cy="45" r="13" stroke="#7657F6" strokeWidth="4" fill="none" />
              )}
              {/* 2: Body */}
              {wrongCount >= 2 && (
                <line x1="90" y1="58" x2="90" y2="98" stroke="#7657F6" strokeWidth="4" strokeLinecap="round" />
              )}
              {/* 3: Left Arm */}
              {wrongCount >= 3 && (
                <line x1="90" y1="68" x2="70" y2="85" stroke="#20C9A6" strokeWidth="4" strokeLinecap="round" />
              )}
              {/* 4: Right Arm */}
              {wrongCount >= 4 && (
                <line x1="90" y1="68" x2="110" y2="85" stroke="#20C9A6" strokeWidth="4" strokeLinecap="round" />
              )}
              {/* 5: Left Leg */}
              {wrongCount >= 5 && (
                <line x1="90" y1="98" x2="73" y2="124" stroke="#FFB84D" strokeWidth="4" strokeLinecap="round" />
              )}
              {/* 6: Right Leg */}
              {wrongCount >= 6 && (
                <line x1="90" y1="98" x2="107" y2="124" stroke="#FFB84D" strokeWidth="4" strokeLinecap="round" />
              )}
            </svg>
          </div>

          <div className="text-center sm:text-left">
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
              Category: {puzzle.category} · Wrong guesses: {wrongCount}/{MAX_WRONG}
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-300 mb-4">
              Clue: {puzzle.clue}
            </p>

            {/* Word Slots */}
            <div className="flex flex-wrap justify-center sm:justify-start gap-2">
              {puzzle.word.split('').map((ch, idx) => {
                const show = guessed.includes(ch) || isLost;
                return (
                  <div
                    key={idx}
                    className={`w-9 h-11 sm:w-10 sm:h-12 rounded-xl border-b-4 flex items-center justify-center text-xl font-extrabold font-display ${
                      guessed.includes(ch)
                        ? 'border-[#20C9A6] bg-[#20C9A6]/12 text-[#202033] dark:text-white'
                        : isLost
                          ? 'border-rose-500 bg-rose-500/12 text-rose-600 dark:text-rose-400'
                          : 'border-slate-300 dark:border-slate-600 bg-slate-100 dark:bg-[#212134]'
                    }`}
                  >
                    {show ? ch : ''}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {(isWon || isLost) && (
          <div className="mb-5 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#212134] p-4 text-center">
            <p className="text-base font-bold text-[#202033] dark:text-white">
              {isWon
                ? `Nicely solved! "${puzzle.word}" uncovered.`
                : `Game over! The word was "${puzzle.word}".`}
            </p>
            <button
              type="button"
              onClick={() => startNewWord(category)}
              className="mt-3 rounded-xl bg-[#7657F6] hover:bg-[#6444E8] px-5 py-2 text-sm font-semibold text-white cursor-pointer"
            >
              New Word
            </button>
          </div>
        )}

        {/* A-Z On-Screen Keyboard */}
        <div className="flex flex-wrap justify-center gap-1.5">
          {ALPHABET.map((letter) => {
            const used = guessed.includes(letter);
            const hit = used && puzzle.word.includes(letter);
            const miss = used && !puzzle.word.includes(letter);
            return (
              <button
                key={letter}
                type="button"
                disabled={used || isWon || isLost}
                onClick={() => guessLetter(letter)}
                className={`w-9 h-10 sm:w-10 sm:h-11 rounded-xl text-sm font-bold transition-colors cursor-pointer disabled:cursor-default ${
                  hit
                    ? 'bg-[#20C9A6] text-[#11111B]'
                    : miss
                      ? 'bg-slate-400/50 dark:bg-slate-700 text-slate-500 dark:text-slate-400'
                      : 'bg-slate-100 dark:bg-[#212134] hover:bg-[#7657F6] hover:text-white text-[#202033] dark:text-white border border-slate-200 dark:border-slate-700'
                }`}
              >
                {letter}
              </button>
            );
          })}
        </div>
      </div>
    </GameShell>
  );
}
