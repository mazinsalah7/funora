import {Flag, Pickaxe} from 'lucide-react';
import {useEffect, useState} from 'react';
import {GameShell} from '../components/GameShell';
import {getGameBySlug} from '../data/games';
import {usePlayerStats} from '../hooks/usePlayerStats';
import {soundEngine} from '../utils/sound';

type Difficulty = 'beginner' | 'intermediate' | 'expert';
type GameStatus = 'IDLE' | 'PLAYING' | 'WON' | 'LOST';

interface Cell {
  row: number;
  col: number;
  isMine: boolean;
  isRevealed: boolean;
  isFlagged: boolean;
  adjacent: number;
}

const DIFF_CONFIG: Record<Difficulty, {rows: number; cols: number; mines: number; basePts: number}> = {
  beginner: {rows: 9, cols: 9, mines: 10, basePts: 500},
  intermediate: {rows: 14, cols: 14, mines: 32, basePts: 950},
  expert: {rows: 16, cols: 24, mines: 70, basePts: 1600},
};

function createEmptyGrid(rows: number, cols: number): Cell[][] {
  return Array.from({length: rows}, (_, r) =>
    Array.from({length: cols}, (_, c) => ({
      row: r,
      col: c,
      isMine: false,
      isRevealed: false,
      isFlagged: false,
      adjacent: 0,
    }))
  );
}

function populateMines(grid: Cell[][], mines: number, safeRow: number, safeCol: number): Cell[][] {
  const rows = grid.length;
  const cols = grid[0].length;
  const copy = grid.map((r) => r.map((cell) => ({...cell})));

  const candidates: [number, number][] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (Math.abs(r - safeRow) <= 1 && Math.abs(c - safeCol) <= 1) continue;
      candidates.push([r, c]);
    }
  }

  for (let i = candidates.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [candidates[i], candidates[j]] = [candidates[j], candidates[i]];
  }

  for (let i = 0; i < Math.min(mines, candidates.length); i++) {
    const [mr, mc] = candidates[i];
    copy[mr][mc].isMine = true;
  }

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (copy[r][c].isMine) continue;
      let count = 0;
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          const nr = r + dr;
          const nc = c + dc;
          if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && copy[nr][nc].isMine) {
            count++;
          }
        }
      }
      copy[r][c].adjacent = count;
    }
  }

  return copy;
}

function revealFlood(grid: Cell[][], startR: number, startC: number): Cell[][] {
  const rows = grid.length;
  const cols = grid[0].length;
  const copy = grid.map((r) => r.map((cell) => ({...cell})));
  const queue: [number, number][] = [[startR, startC]];

  while (queue.length > 0) {
    const [r, c] = queue.shift()!;
    const cell = copy[r][c];
    if (cell.isRevealed || cell.isFlagged) continue;
    cell.isRevealed = true;
    if (cell.adjacent === 0 && !cell.isMine) {
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          const nr = r + dr;
          const nc = c + dc;
          if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && !copy[nr][nc].isRevealed) {
            queue.push([nr, nc]);
          }
        }
      }
    }
  }
  return copy;
}

const NUMBER_COLORS: Record<number, string> = {
  1: 'text-blue-600 dark:text-blue-400',
  2: 'text-emerald-600 dark:text-emerald-400',
  3: 'text-rose-600 dark:text-rose-400',
  4: 'text-[#7657F6] dark:text-[#A18CFF]',
  5: 'text-amber-700 dark:text-amber-400',
  6: 'text-teal-600 dark:text-teal-400',
  7: 'text-slate-800 dark:text-slate-200',
  8: 'text-slate-600 dark:text-slate-400',
};

export function Minesweeper() {
  const game = getGameBySlug('minesweeper')!;
  const {state, recordGameResult} = usePlayerStats();

  const [difficulty, setDifficulty] = useState<Difficulty>('beginner');
  const [grid, setGrid] = useState<Cell[][]>(() =>
    createEmptyGrid(DIFF_CONFIG.beginner.rows, DIFF_CONFIG.beginner.cols)
  );
  const [status, setStatus] = useState<GameStatus>('IDLE');
  const [flagMode, setFlagMode] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [score, setScore] = useState(0);

  const cfg = DIFF_CONFIG[difficulty];

  useEffect(() => {
    if (status !== 'PLAYING') return;
    const t = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, [status]);

  const startNewGame = (nextDiff: Difficulty = difficulty) => {
    const nextCfg = DIFF_CONFIG[nextDiff];
    setDifficulty(nextDiff);
    setGrid(createEmptyGrid(nextCfg.rows, nextCfg.cols));
    setStatus('IDLE');
    setSeconds(0);
    setScore(0);
    setFlagMode(false);
  };

  const toggleFlag = (r: number, c: number) => {
    if (status === 'WON' || status === 'LOST') return;
    const cell = grid[r][c];
    if (cell.isRevealed) return;
    const next = grid.map((row) => row.map((item) => ({...item})));
    next[r][c].isFlagged = !next[r][c].isFlagged;
    setGrid(next);
  };

  const handleCellAction = (r: number, c: number) => {
    if (status === 'WON' || status === 'LOST') return;

    if (flagMode) {
      toggleFlag(r, c);
      return;
    }

    let workingGrid = grid;
    if (status === 'IDLE') {
      workingGrid = populateMines(grid, cfg.mines, r, c);
      setStatus('PLAYING');
    }

    const target = workingGrid[r][c];
    if (target.isRevealed || target.isFlagged) return;

    if (target.isMine) {
      const revealedAll = workingGrid.map((row) =>
        row.map((cell) => (cell.isMine ? {...cell, isRevealed: true} : cell))
      );
      setGrid(revealedAll);
      setStatus('LOST');
      soundEngine.playError(state.soundMuted);
      recordGameResult({
        slug: 'minesweeper',
        score: 0,
        won: false,
        detail: `Hit a mine on ${difficulty}`,
      });
      return;
    }

    const revealedGrid = revealFlood(workingGrid, r, c);
    setGrid(revealedGrid);
    soundEngine.playTone(480, 60, 'sine', 0.05, state.soundMuted);

    const safeRemaining = revealedGrid
      .flat()
      .filter((cell) => !cell.isMine && !cell.isRevealed).length;

    if (safeRemaining === 0) {
      const finalScore = Math.max(150, cfg.basePts - seconds * 3);
      setScore(finalScore);
      setStatus('WON');
      soundEngine.playSuccess(state.soundMuted);
      recordGameResult({
        slug: 'minesweeper',
        score: finalScore,
        won: true,
        detail: `Cleared ${difficulty} in ${seconds}s`,
      });
    }
  };

  const flaggedCount = grid.flat().filter((c) => c.isFlagged).length;
  const minesLeft = cfg.mines - flaggedCount;

  return (
    <GameShell
      game={game}
      currentScore={score}
      onRestart={() => startNewGame(difficulty)}
      showSoundToggle
    >
      <div className="space-y-4">
        {/* Controls Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex rounded-xl bg-slate-100 dark:bg-[#212134] p-1">
            {(['beginner', 'intermediate', 'expert'] as Difficulty[]).map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => startNewGame(d)}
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

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setFlagMode((f) => !f)}
              aria-pressed={flagMode}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                flagMode
                  ? 'bg-[#FFB84D] text-[#11111B]'
                  : 'border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#212134] text-[#202033] dark:text-white'
              }`}
            >
              {flagMode ? <Flag className="w-4 h-4" /> : <Pickaxe className="w-4 h-4" />}
              <span>{flagMode ? 'Mode: Flag' : 'Mode: Reveal'}</span>
            </button>

            <div className="flex items-center gap-3 text-sm font-mono-nums text-slate-600 dark:text-slate-300">
              <span>Mines: <strong>{minesLeft}</strong></span>
              <span>Time: <strong>{seconds}s</strong></span>
            </div>
          </div>
        </div>

        {(status === 'WON' || status === 'LOST') && (
          <div
            className={`rounded-2xl p-4 text-center border ${
              status === 'WON'
                ? 'border-[#20C9A6]/50 bg-[#20C9A6]/12 text-[#0E9378] dark:text-[#20C9A6]'
                : 'border-rose-400/50 bg-rose-500/10 text-rose-600 dark:text-rose-400'
            }`}
          >
            <p className="text-base font-bold">
              {status === 'WON'
                ? `Board Cleared in ${seconds}s! Score: ${score} pts`
                : 'Boom! You hit a hidden mine.'}
            </p>
            <button
              type="button"
              onClick={() => startNewGame(difficulty)}
              className="mt-2.5 rounded-xl bg-[#7657F6] hover:bg-[#6444E8] px-4 py-2 text-xs sm:text-sm font-semibold text-white cursor-pointer"
            >
              New Game
            </button>
          </div>
        )}

        {/* Minesweeper Grid */}
        <div className="overflow-x-auto pb-2">
          <div
            className="mx-auto grid gap-1 w-max select-none"
            style={{
              gridTemplateColumns: `repeat(${cfg.cols}, minmax(28px, 34px))`,
            }}
          >
            {grid.flatMap((row, r) =>
              row.map((cell, c) => (
                <button
                  key={`${r}-${c}`}
                  type="button"
                  onClick={() => handleCellAction(r, c)}
                  onContextMenu={(e) => {
                    e.preventDefault();
                    toggleFlag(r, c);
                  }}
                  aria-label={`Row ${r + 1} Column ${c + 1}${
                    cell.isRevealed
                      ? cell.isMine
                        ? ' Mine'
                        : ` ${cell.adjacent}`
                      : cell.isFlagged
                        ? ' Flagged'
                        : ' Hidden'
                  }`}
                  className={`h-8 w-8 sm:h-9 sm:w-9 rounded-lg text-sm font-bold font-mono-nums flex items-center justify-center transition-colors cursor-pointer ${
                    cell.isRevealed
                      ? cell.isMine
                        ? 'bg-rose-500 text-white'
                        : 'bg-slate-100 dark:bg-[#141422] border border-slate-200/70 dark:border-slate-800'
                      : 'bg-slate-200/90 dark:bg-[#2A2A40] hover:bg-[#7657F6]/20 border border-slate-300/70 dark:border-slate-700'
                  }`}
                >
                  {cell.isRevealed ? (
                    cell.isMine ? (
                      '💣'
                    ) : cell.adjacent > 0 ? (
                      <span className={NUMBER_COLORS[cell.adjacent]}>{cell.adjacent}</span>
                    ) : (
                      ''
                    )
                  ) : cell.isFlagged ? (
                    <Flag className="w-4 h-4 text-[#FFB84D] fill-[#FFB84D]" />
                  ) : (
                    ''
                  )}
                </button>
              ))
            )}
          </div>
        </div>
      </div>
    </GameShell>
  );
}
