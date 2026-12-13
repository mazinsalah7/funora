import {useEffect, useState} from 'react';
import {GameShell} from '../components/GameShell';
import {getGameBySlug} from '../data/games';
import {usePlayerStats} from '../hooks/usePlayerStats';
import {soundEngine} from '../utils/sound';

const ROWS = 6;
const COLS = 7;

type Disc = 0 | 1 | 2; // 0 empty, 1 Player 1 (Amber), 2 Player 2 / AI (Teal)
type Mode = 'ai' | 'local';

function createBoard(): Disc[][] {
  return Array.from({length: ROWS}, () => Array(COLS).fill(0) as Disc[]);
}

function getDropRow(board: Disc[][], col: number): number {
  for (let r = ROWS - 1; r >= 0; r--) {
    if (board[r][col] === 0) return r;
  }
  return -1;
}

function checkConnectWinner(
  board: Disc[][]
): {winner: Disc | 'draw' | null; cells: [number, number][] | null} {
  const dirs = [
    [0, 1],
    [1, 0],
    [1, 1],
    [1, -1],
  ];

  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const player = board[r][c];
      if (player === 0) continue;
      for (const [dr, dc] of dirs) {
        const line: [number, number][] = [[r, c]];
        for (let k = 1; k < 4; k++) {
          const nr = r + dr * k;
          const nc = c + dc * k;
          if (nr >= 0 && nr < ROWS && nc >= 0 && nc < COLS && board[nr][nc] === player) {
            line.push([nr, nc]);
          } else {
            break;
          }
        }
        if (line.length === 4) {
          return {winner: player, cells: line};
        }
      }
    }
  }

  if (board[0].every((cell) => cell !== 0)) {
    return {winner: 'draw', cells: null};
  }
  return {winner: null, cells: null};
}

function scorePositionForAI(board: Disc[][]): number {
  let score = 0;
  // Center column preference
  const centerCol = Math.floor(COLS / 2);
  let centerCount = 0;
  for (let r = 0; r < ROWS; r++) {
    if (board[r][centerCol] === 2) centerCount++;
  }
  score += centerCount * 4;

  const evaluateWindow = (w: Disc[]) => {
    const aiCount = w.filter((x) => x === 2).length;
    const oppCount = w.filter((x) => x === 1).length;
    const emptyCount = w.filter((x) => x === 0).length;
    if (aiCount === 4) score += 1000;
    else if (aiCount === 3 && emptyCount === 1) score += 12;
    else if (aiCount === 2 && emptyCount === 2) score += 3;
    if (oppCount === 3 && emptyCount === 1) score -= 18;
  };

  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c <= COLS - 4; c++) {
      evaluateWindow([board[r][c], board[r][c + 1], board[r][c + 2], board[r][c + 3]]);
    }
  }
  for (let c = 0; c < COLS; c++) {
    for (let r = 0; r <= ROWS - 4; r++) {
      evaluateWindow([board[r][c], board[r + 1][c], board[r + 2][c], board[r + 3][c]]);
    }
  }
  for (let r = 0; r <= ROWS - 4; r++) {
    for (let c = 0; c <= COLS - 4; c++) {
      evaluateWindow([board[r][c], board[r + 1][c + 1], board[r + 2][c + 2], board[r + 3][c + 3]]);
    }
  }
  for (let r = 3; r < ROWS; r++) {
    for (let c = 0; c <= COLS - 4; c++) {
      evaluateWindow([board[r][c], board[r - 1][c + 1], board[r - 2][c + 2], board[r - 3][c + 3]]);
    }
  }

  return score;
}

function chooseAIColumn(board: Disc[][]): number {
  const validCols: number[] = [];
  for (let c = 0; c < COLS; c++) {
    if (getDropRow(board, c) !== -1) validCols.push(c);
  }
  if (validCols.length === 0) return -1;

  // 1. Immediate winning move
  for (const col of validCols) {
    const r = getDropRow(board, col);
    const copy = board.map((row) => [...row]);
    copy[r][col] = 2;
    if (checkConnectWinner(copy).winner === 2) return col;
  }

  // 2. Block player's immediate winning move
  for (const col of validCols) {
    const r = getDropRow(board, col);
    const copy = board.map((row) => [...row]);
    copy[r][col] = 1;
    if (checkConnectWinner(copy).winner === 1) return col;
  }

  // 3. Heuristic scoring with safety check
  let bestCol = validCols[0];
  let bestScore = -Infinity;
  for (const col of validCols) {
    const r = getDropRow(board, col);
    const copy = board.map((row) => [...row]);
    copy[r][col] = 2;

    let candidateScore = scorePositionForAI(copy);
    // Penalize moves that open an immediate win for player directly above
    if (r - 1 >= 0) {
      copy[r - 1][col] = 1;
      if (checkConnectWinner(copy).winner === 1) {
        candidateScore -= 500;
      }
    }

    if (candidateScore > bestScore) {
      bestScore = candidateScore;
      bestCol = col;
    }
  }
  return bestCol;
}

export function ConnectFour() {
  const game = getGameBySlug('connect-four')!;
  const {state, recordGameResult} = usePlayerStats();

  const [mode, setMode] = useState<Mode>('ai');
  const [board, setBoard] = useState<Disc[][]>(() => createBoard());
  const [turn, setTurn] = useState<1 | 2>(1);
  const [scores, setScores] = useState({p1: 0, p2: 0, draws: 0});
  const [sessionPoints, setSessionPoints] = useState(0);
  const [aiThinking, setAiThinking] = useState(false);

  const {winner, cells} = checkConnectWinner(board);

  const resetRound = () => {
    setBoard(createBoard());
    setTurn(1);
    setAiThinking(false);
  };

  const switchMode = (nextMode: Mode) => {
    setMode(nextMode);
    setScores({p1: 0, p2: 0, draws: 0});
    setSessionPoints(0);
    resetRound();
  };

  const finalizeRound = (result: Disc | 'draw') => {
    if (result === 1) {
      const pts = mode === 'ai' ? 150 : 80;
      const next = sessionPoints + pts;
      setScores((s) => ({...s, p1: s.p1 + 1}));
      setSessionPoints(next);
      soundEngine.playSuccess(state.soundMuted);
      recordGameResult({
        slug: 'connect-four',
        score: next,
        won: true,
        detail: mode === 'ai' ? 'Beat Computer' : 'Player 1 victory',
      });
    } else if (result === 2) {
      setScores((s) => ({...s, p2: s.p2 + 1}));
      if (mode === 'local') {
        const next = sessionPoints + 80;
        setSessionPoints(next);
        recordGameResult({
          slug: 'connect-four',
          score: next,
          won: true,
          detail: 'Player 2 victory',
        });
      } else {
        soundEngine.playError(state.soundMuted);
        recordGameResult({
          slug: 'connect-four',
          score: sessionPoints,
          won: false,
          detail: 'Computer victory',
        });
      }
    } else if (result === 'draw') {
      const next = sessionPoints + 30;
      setScores((s) => ({...s, draws: s.draws + 1}));
      setSessionPoints(next);
      recordGameResult({
        slug: 'connect-four',
        score: next,
        won: false,
        detail: 'Draw match',
      });
    }
  };

  const dropDisc = (col: number) => {
    if (winner || aiThinking) return;
    if (mode === 'ai' && turn === 2) return;

    const r = getDropRow(board, col);
    if (r === -1) return;

    const nextBoard = board.map((row) => [...row]);
    nextBoard[r][col] = turn;
    setBoard(nextBoard);
    soundEngine.playTone(turn === 1 ? 420 : 340, 80, 'sine', 0.08, state.soundMuted);

    const outcome = checkConnectWinner(nextBoard);
    if (outcome.winner) {
      finalizeRound(outcome.winner);
    } else {
      setTurn(turn === 1 ? 2 : 1);
    }
  };

  useEffect(() => {
    if (mode !== 'ai' || turn !== 2 || winner) return;
    setAiThinking(true);
    const timer = setTimeout(() => {
      const col = chooseAIColumn(board);
      if (col !== -1) {
        const r = getDropRow(board, col);
        const nextBoard = board.map((row) => [...row]);
        nextBoard[r][col] = 2;
        setBoard(nextBoard);
        soundEngine.playTone(320, 80, 'sine', 0.08, state.soundMuted);
        const outcome = checkConnectWinner(nextBoard);
        if (outcome.winner) {
          finalizeRound(outcome.winner);
        } else {
          setTurn(1);
        }
      }
      setAiThinking(false);
    }, 380);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [turn, mode, winner]);

  const isWinningCell = (r: number, c: number) =>
    cells?.some(([wr, wc]) => wr === r && wc === c) ?? false;

  return (
    <GameShell
      game={game}
      currentScore={sessionPoints}
      onRestart={resetRound}
      showSoundToggle
    >
      <div className="max-w-lg mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div className="inline-flex rounded-xl bg-slate-100 dark:bg-[#212134] p-1">
            <button
              type="button"
              onClick={() => switchMode('ai')}
              className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                mode === 'ai'
                  ? 'bg-[#7657F6] text-white'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              vs Computer
            </button>
            <button
              type="button"
              onClick={() => switchMode('local')}
              className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                mode === 'local'
                  ? 'bg-[#7657F6] text-white'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              2 Players
            </button>
          </div>

          <div className="flex items-center gap-3 text-xs sm:text-sm font-mono-nums">
            <span className="font-semibold text-[#D97706] dark:text-[#FFB84D]">
              {mode === 'ai' ? 'You' : 'P1'}: {scores.p1}
            </span>
            <span className="text-slate-400">·</span>
            <span className="text-slate-500 dark:text-slate-400">Draws: {scores.draws}</span>
            <span className="text-slate-400">·</span>
            <span className="font-semibold text-[#0E9378] dark:text-[#20C9A6]">
              {mode === 'ai' ? 'AI' : 'P2'}: {scores.p2}
            </span>
          </div>
        </div>

        {/* Turn / Status */}
        <div className="text-center mb-4 min-h-[28px]" aria-live="polite">
          {winner === 1 && (
            <p className="text-base font-bold text-[#D97706] dark:text-[#FFB84D]">
              {mode === 'ai' ? 'You win! Four in a row!' : 'Player 1 (Amber) wins!'}
            </p>
          )}
          {winner === 2 && (
            <p className="text-base font-bold text-[#0E9378] dark:text-[#20C9A6]">
              {mode === 'ai' ? 'Computer wins this round.' : 'Player 2 (Teal) wins!'}
            </p>
          )}
          {winner === 'draw' && (
            <p className="text-base font-bold text-slate-600 dark:text-slate-300">
              Board full — it’s a draw!
            </p>
          )}
          {!winner && (
            <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
              {aiThinking
                ? 'Computer is choosing a column...'
                : turn === 1
                  ? mode === 'ai'
                    ? 'Your turn (Amber)'
                    : 'Player 1’s turn (Amber)'
                  : 'Player 2’s turn (Teal)'}
            </p>
          )}
        </div>

        {/* 7x6 Connect Four Board */}
        <div className="rounded-2xl bg-[#7657F6] p-2.5 sm:p-3.5 shadow-md select-none">
          <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
            {board.map((row, r) =>
              row.map((cell, c) => {
                const winHighlight = isWinningCell(r, c);
                return (
                  <button
                    key={`${r}-${c}`}
                    type="button"
                    onClick={() => dropDisc(c)}
                    disabled={Boolean(winner) || aiThinking || getDropRow(board, c) === -1}
                    aria-label={`Column ${c + 1}, Row ${r + 1}${
                      cell === 1 ? ', Amber disc' : cell === 2 ? ', Teal disc' : ', Empty'
                    }`}
                    className={`aspect-square rounded-full transition-transform duration-150 cursor-pointer disabled:cursor-default ${
                      cell === 1
                        ? 'bg-[#FFB84D]'
                        : cell === 2
                          ? 'bg-[#20C9A6]'
                          : 'bg-[#F7F7FC] dark:bg-[#141422] hover:opacity-90'
                    } ${winHighlight ? 'ring-4 ring-white scale-105' : ''}`}
                  />
                );
              })
            )}
          </div>
        </div>

        {winner && (
          <div className="mt-5 text-center">
            <button
              type="button"
              onClick={resetRound}
              className="rounded-xl bg-[#7657F6] hover:bg-[#6444E8] px-6 py-2.5 text-sm font-semibold text-white cursor-pointer"
            >
              Play Next Round
            </button>
          </div>
        )}
      </div>
    </GameShell>
  );
}
