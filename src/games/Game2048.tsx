import {ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Undo2} from 'lucide-react';
import {useCallback, useEffect, useRef, useState} from 'react';
import {GameShell} from '../components/GameShell';
import {getGameBySlug} from '../data/games';
import {usePlayerStats} from '../hooks/usePlayerStats';
import {soundEngine} from '../utils/sound';

type Board = number[][];
type Direction = 'up' | 'down' | 'left' | 'right';

function createEmptyBoard(): Board {
  return Array.from({length: 4}, () => [0, 0, 0, 0]);
}

function addRandomTile(board: Board): Board {
  const empty: [number, number][] = [];
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      if (board[r][c] === 0) empty.push([r, c]);
    }
  }
  if (empty.length === 0) return board;
  const [r, c] = empty[Math.floor(Math.random() * empty.length)];
  const copy = board.map((row) => [...row]);
  copy[r][c] = Math.random() < 0.9 ? 2 : 4;
  return copy;
}

function initBoard(): Board {
  return addRandomTile(addRandomTile(createEmptyBoard()));
}

function slideRowLeft(row: number[]): {newRow: number[]; gained: number} {
  const filtered = row.filter((v) => v !== 0);
  const merged: number[] = [];
  let gained = 0;
  for (let i = 0; i < filtered.length; i++) {
    if (i + 1 < filtered.length && filtered[i] === filtered[i + 1]) {
      const val = filtered[i] * 2;
      merged.push(val);
      gained += val;
      i++;
    } else {
      merged.push(filtered[i]);
    }
  }
  while (merged.length < 4) merged.push(0);
  return {newRow: merged, gained};
}

function rotateClockwise(board: Board): Board {
  const next = createEmptyBoard();
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      next[c][3 - r] = board[r][c];
    }
  }
  return next;
}

function moveBoard(board: Board, dir: Direction): {next: Board; moved: boolean; gained: number} {
  let rotated = board.map((r) => [...r]);
  const rotations = dir === 'left' ? 0 : dir === 'down' ? 1 : dir === 'right' ? 2 : 3;
  for (let i = 0; i < rotations; i++) rotated = rotateClockwise(rotated);

  let gained = 0;
  const slid = rotated.map((row) => {
    const res = slideRowLeft(row);
    gained += res.gained;
    return res.newRow;
  });

  let restored = slid;
  for (let i = 0; i < (4 - rotations) % 4; i++) restored = rotateClockwise(restored);

  const moved = JSON.stringify(board) !== JSON.stringify(restored);
  return {next: restored, moved, gained};
}

function hasMovesLeft(board: Board): boolean {
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      if (board[r][c] === 0) return true;
      if (r < 3 && board[r][c] === board[r + 1][c]) return true;
      if (c < 3 && board[r][c] === board[r][c + 1]) return true;
    }
  }
  return false;
}

function getTileStyle(val: number): string {
  switch (val) {
    case 0:
      return 'bg-slate-200/70 dark:bg-[#242438] text-transparent';
    case 2:
      return 'bg-white dark:bg-[#2F2F49] text-[#202033] dark:text-white';
    case 4:
      return 'bg-[#EFEAFF] dark:bg-[#3A3561] text-[#202033] dark:text-white';
    case 8:
      return 'bg-[#FFB84D] text-[#202033]';
    case 16:
      return 'bg-[#FA983A] text-white';
    case 32:
      return 'bg-[#F06543] text-white';
    case 64:
      return 'bg-[#E53E3E] text-white';
    case 128:
      return 'bg-[#20C9A6] text-[#11111B]';
    case 256:
      return 'bg-[#17A88A] text-white';
    case 512:
      return 'bg-[#7657F6] text-white';
    case 1024:
      return 'bg-[#5B3CE0] text-white';
    default:
      return 'bg-[#202033] dark:bg-[#FFB84D] text-white dark:text-[#11111B]';
  }
}

export function Game2048() {
  const game = getGameBySlug('2048')!;
  const {state, recordGameResult} = usePlayerStats();

  const [board, setBoard] = useState<Board>(() => initBoard());
  const [prevSnapshot, setPrevSnapshot] = useState<{board: Board; score: number} | null>(null);
  const [score, setScore] = useState(0);
  const [won2048, setWon2048] = useState(false);
  const [keepPlaying, setKeepPlaying] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const touchStart = useRef<{x: number; y: number} | null>(null);
  const recordedGameOver = useRef(false);

  const startNewGame = useCallback(() => {
    setBoard(initBoard());
    setPrevSnapshot(null);
    setScore(0);
    setWon2048(false);
    setKeepPlaying(false);
    setGameOver(false);
    recordedGameOver.current = false;
  }, []);

  const handleMove = useCallback(
    (dir: Direction) => {
      if (gameOver || (won2048 && !keepPlaying)) return;

      const {next, moved, gained} = moveBoard(board, dir);
      if (!moved) return;

      setPrevSnapshot({board: board.map((r) => [...r]), score});
      const spawned = addRandomTile(next);
      const nextScore = score + gained;
      setBoard(spawned);
      setScore(nextScore);

      if (gained > 0) {
        soundEngine.playTone(500, 70, 'triangle', 0.08, state.soundMuted);
      }

      const reached2048 = spawned.some((row) => row.some((v) => v >= 2048));
      if (reached2048 && !won2048) {
        setWon2048(true);
        soundEngine.playSuccess(state.soundMuted);
        recordGameResult({
          slug: '2048',
          score: nextScore,
          won: true,
          detail: 'Reached 2048 tile',
        });
      }

      if (!hasMovesLeft(spawned)) {
        setGameOver(true);
        if (!recordedGameOver.current) {
          recordedGameOver.current = true;
          soundEngine.playError(state.soundMuted);
          recordGameResult({
            slug: '2048',
            score: nextScore,
            won: reached2048,
            detail: `Finished with ${nextScore} pts`,
          });
        }
      }
    },
    [board, gameOver, keepPlaying, recordGameResult, score, state.soundMuted, won2048]
  );

  const handleUndo = () => {
    if (!prevSnapshot) return;
    setBoard(prevSnapshot.board);
    setScore(prevSnapshot.score);
    setGameOver(false);
    setPrevSnapshot(null);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const map: Record<string, Direction> = {
        ArrowUp: 'up',
        ArrowDown: 'down',
        ArrowLeft: 'left',
        ArrowRight: 'right',
        w: 'up',
        W: 'up',
        s: 'down',
        S: 'down',
        a: 'left',
        A: 'left',
        d: 'right',
        D: 'right',
      };
      const dir = map[e.key];
      if (dir) {
        e.preventDefault();
        handleMove(dir);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleMove]);

  return (
    <GameShell
      game={game}
      currentScore={score}
      onRestart={startNewGame}
      showSoundToggle
    >
      <div className="max-w-md mx-auto">
        <div className="flex items-center justify-between gap-3 mb-4">
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Swipe or use arrow keys to merge tiles
          </p>
          <button
            type="button"
            onClick={handleUndo}
            disabled={!prevSnapshot}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#212134] px-3 py-1.5 text-xs sm:text-sm font-semibold text-[#202033] dark:text-slate-100 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
          >
            <Undo2 className="w-3.5 h-3.5" />
            <span>Undo</span>
          </button>
        </div>

        {/* 4x4 Grid */}
        <div
          className="relative rounded-2xl bg-slate-300/80 dark:bg-[#141422] p-3 touch-none select-none"
          onTouchStart={(e) => {
            const t = e.touches[0];
            touchStart.current = {x: t.clientX, y: t.clientY};
          }}
          onTouchEnd={(e) => {
            if (!touchStart.current) return;
            const t = e.changedTouches[0];
            const dx = t.clientX - touchStart.current.x;
            const dy = t.clientY - touchStart.current.y;
            touchStart.current = null;
            if (Math.max(Math.abs(dx), Math.abs(dy)) < 24) return;
            if (Math.abs(dx) > Math.abs(dy)) {
              handleMove(dx > 0 ? 'right' : 'left');
            } else {
              handleMove(dy > 0 ? 'down' : 'up');
            }
          }}
        >
          <div className="grid grid-cols-4 gap-2.5 sm:gap-3 aspect-square">
            {board.flatMap((row, r) =>
              row.map((val, c) => (
                <div
                  key={`${r}-${c}`}
                  className={`rounded-xl flex items-center justify-center font-display font-extrabold font-mono-nums transition-colors duration-100 ${
                    val >= 1000
                      ? 'text-xl sm:text-2xl'
                      : val >= 100
                        ? 'text-2xl sm:text-3xl'
                        : 'text-3xl'
                  } ${getTileStyle(val)}`}
                >
                  {val > 0 ? val : ''}
                </div>
              ))
            )}
          </div>

          {(gameOver || (won2048 && !keepPlaying)) && (
            <div className="absolute inset-0 rounded-2xl bg-[#11111B]/80 backdrop-blur-xs flex flex-col items-center justify-center p-6 text-center text-white">
              <h2 className="text-2xl font-extrabold">
                {won2048 && !keepPlaying ? 'You Reached 2048!' : 'Game Over'}
              </h2>
              <p className="mt-1 text-sm text-slate-200 font-mono-nums">
                Final Score: {score} pts
              </p>
              <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
                {won2048 && !keepPlaying && !gameOver && (
                  <button
                    type="button"
                    onClick={() => setKeepPlaying(true)}
                    className="rounded-xl bg-[#20C9A6] hover:bg-[#19B594] px-4 py-2 text-sm font-semibold text-[#11111B] cursor-pointer"
                  >
                    Keep Playing
                  </button>
                )}
                <button
                  type="button"
                  onClick={startNewGame}
                  className="rounded-xl bg-[#7657F6] hover:bg-[#6444E8] px-5 py-2 text-sm font-semibold text-white cursor-pointer"
                >
                  New Game
                </button>
              </div>
            </div>
          )}
        </div>

        {/* On-screen Mobile Arrow Pad */}
        <div className="mt-5 grid grid-cols-3 gap-2 max-w-[180px] mx-auto sm:hidden">
          <div />
          <button
            type="button"
            onClick={() => handleMove('up')}
            aria-label="Slide Up"
            className="h-12 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#212134] flex items-center justify-center cursor-pointer"
          >
            <ArrowUp className="w-5 h-5" />
          </button>
          <div />
          <button
            type="button"
            onClick={() => handleMove('left')}
            aria-label="Slide Left"
            className="h-12 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#212134] flex items-center justify-center cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => handleMove('down')}
            aria-label="Slide Down"
            className="h-12 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#212134] flex items-center justify-center cursor-pointer"
          >
            <ArrowDown className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => handleMove('right')}
            aria-label="Slide Right"
            className="h-12 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#212134] flex items-center justify-center cursor-pointer"
          >
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </GameShell>
  );
}
