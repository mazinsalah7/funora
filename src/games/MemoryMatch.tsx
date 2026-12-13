import {useEffect, useState} from 'react';
import {GameShell} from '../components/GameShell';
import {getGameBySlug} from '../data/games';
import {usePlayerStats} from '../hooks/usePlayerStats';
import {soundEngine} from '../utils/sound';

type Difficulty = 'easy' | 'medium' | 'hard';

interface CardItem {
  id: number;
  symbol: string;
  matched: boolean;
}

const EMOJI_POOL = ['🦊', '🚀', '🎨', '⚡', '🌵', '🎲', '🧭', '🎹', '🍉', '🦉'];

const GRID_CONFIG: Record<Difficulty, {pairs: number; colsClass: string; baseScore: number}> = {
  easy: {pairs: 6, colsClass: 'grid-cols-3 sm:grid-cols-4', baseScore: 450},
  medium: {pairs: 8, colsClass: 'grid-cols-4', baseScore: 650},
  hard: {pairs: 10, colsClass: 'grid-cols-4 sm:grid-cols-5', baseScore: 900},
};

function createDeck(pairs: number): CardItem[] {
  const chosen = EMOJI_POOL.slice(0, pairs);
  const doubled = [...chosen, ...chosen];
  for (let i = doubled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [doubled[i], doubled[j]] = [doubled[j], doubled[i]];
  }
  return doubled.map((symbol, index) => ({
    id: index,
    symbol,
    matched: false,
  }));
}

export function MemoryMatch() {
  const game = getGameBySlug('memory-match')!;
  const {state, recordGameResult} = usePlayerStats();

  const [difficulty, setDifficulty] = useState<Difficulty>('medium');
  const [cards, setCards] = useState<CardItem[]>(() => createDeck(GRID_CONFIG.medium.pairs));
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [started, setStarted] = useState(false);
  const [won, setWon] = useState(false);
  const [locked, setLocked] = useState(false);
  const [finalScore, setFinalScore] = useState(0);

  useEffect(() => {
    if (!started || won) return;
    const timer = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(timer);
  }, [started, won]);

  const startNewGame = (nextDiff: Difficulty = difficulty) => {
    setDifficulty(nextDiff);
    setCards(createDeck(GRID_CONFIG[nextDiff].pairs));
    setFlippedIndices([]);
    setMoves(0);
    setSeconds(0);
    setStarted(false);
    setWon(false);
    setLocked(false);
    setFinalScore(0);
  };

  const handleCardClick = (index: number) => {
    if (locked || won) return;
    if (flippedIndices.includes(index) || cards[index].matched) return;

    if (!started) setStarted(true);

    const nextFlipped = [...flippedIndices, index];
    setFlippedIndices(nextFlipped);
    soundEngine.playTone(460, 70, 'sine', 0.06, state.soundMuted);

    if (nextFlipped.length === 2) {
      const [firstIdx, secondIdx] = nextFlipped;
      const nextMoves = moves + 1;
      setMoves(nextMoves);
      setLocked(true);

      if (cards[firstIdx].symbol === cards[secondIdx].symbol) {
        const nextCards = cards.map((c, i) =>
          i === firstIdx || i === secondIdx ? {...c, matched: true} : c
        );
        setTimeout(() => {
          setCards(nextCards);
          setFlippedIndices([]);
          setLocked(false);
          soundEngine.playTone(660, 120, 'triangle', 0.1, state.soundMuted);

          if (nextCards.every((c) => c.matched)) {
            const cfg = GRID_CONFIG[difficulty];
            const computed = Math.max(100, cfg.baseScore - nextMoves * 12 - seconds * 2);
            setWon(true);
            setFinalScore(computed);
            soundEngine.playSuccess(state.soundMuted);
            recordGameResult({
              slug: 'memory-match',
              score: computed,
              won: true,
              detail: `${difficulty} (${nextMoves} moves, ${seconds}s)`,
            });
          }
        }, 280);
      } else {
        setTimeout(() => {
          setFlippedIndices([]);
          setLocked(false);
        }, 720);
      }
    }
  };

  const matchedCount = cards.filter((c) => c.matched).length / 2;
  const totalPairs = GRID_CONFIG[difficulty].pairs;

  return (
    <GameShell
      game={game}
      currentScore={finalScore}
      onRestart={() => startNewGame(difficulty)}
      showSoundToggle
    >
      <div className="max-w-xl mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div className="inline-flex rounded-xl bg-slate-100 dark:bg-[#212134] p-1">
            {(
              [
                {id: 'easy', label: 'Easy (4×3)'},
                {id: 'medium', label: 'Medium (4×4)'},
                {id: 'hard', label: 'Hard (5×4)'},
              ] as {id: Difficulty; label: string}[]
            ).map((d) => (
              <button
                key={d.id}
                type="button"
                onClick={() => startNewGame(d.id)}
                className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  difficulty === d.id
                    ? 'bg-[#7657F6] text-white'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                {d.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4 text-sm font-mono-nums text-slate-600 dark:text-slate-300">
            <span>
              Pairs: <strong>{matchedCount}/{totalPairs}</strong>
            </span>
            <span>
              Moves: <strong>{moves}</strong>
            </span>
            <span>
              Time: <strong>{seconds}s</strong>
            </span>
          </div>
        </div>

        {won && (
          <div className="mb-5 rounded-2xl border border-[#20C9A6]/50 bg-[#20C9A6]/12 dark:bg-[#20C9A6]/18 p-5 text-center">
            <h2 className="text-lg font-bold text-[#0E9378] dark:text-[#20C9A6]">
              Board Cleared!
            </h2>
            <p className="mt-1 text-sm text-slate-700 dark:text-slate-200 font-mono-nums">
              {moves} moves · {seconds}s · Score: {finalScore} pts
            </p>
            <button
              type="button"
              onClick={() => startNewGame(difficulty)}
              className="mt-3 inline-flex items-center justify-center rounded-xl bg-[#7657F6] hover:bg-[#6444E8] px-5 py-2 text-sm font-semibold text-white cursor-pointer"
            >
              Play Again
            </button>
          </div>
        )}

        <div className={`grid ${GRID_CONFIG[difficulty].colsClass} gap-3`}>
          {cards.map((card, index) => {
            const isRevealed = card.matched || flippedIndices.includes(index);
            return (
              <button
                key={card.id}
                type="button"
                onClick={() => handleCardClick(index)}
                disabled={isRevealed || locked}
                aria-label={isRevealed ? `Card ${card.symbol}` : `Face-down card ${index + 1}`}
                className="perspective-1000 aspect-square w-full cursor-pointer focus-visible:outline-2 focus-visible:outline-[#7657F6] rounded-2xl"
              >
                <div
                  className={`relative w-full h-full transition-transform duration-300 preserve-3d ${
                    isRevealed ? 'rotate-y-180' : ''
                  }`}
                >
                  {/* Card Back */}
                  <div className="absolute inset-0 backface-hidden rounded-2xl border border-slate-200 dark:border-slate-700 bg-gradient-to-br from-[#7657F6] to-[#5E40DB] flex items-center justify-center shadow-xs">
                    <div className="w-4 h-4 rounded-sm bg-white/30 rotate-45" />
                  </div>

                  {/* Card Front */}
                  <div
                    className={`absolute inset-0 backface-hidden rotate-y-180 rounded-2xl border-2 flex items-center justify-center text-3xl sm:text-4xl select-none ${
                      card.matched
                        ? 'border-[#20C9A6] bg-[#20C9A6]/12 dark:bg-[#20C9A6]/20'
                        : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-[#212134]'
                    }`}
                  >
                    {card.symbol}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </GameShell>
  );
}
