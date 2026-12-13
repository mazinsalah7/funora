import {useEffect, useState} from 'react';
import {GameShell} from '../components/GameShell';
import {getGameBySlug} from '../data/games';
import {usePlayerStats} from '../hooks/usePlayerStats';
import {soundEngine} from '../utils/sound';

type Cell = 'X' | 'O' | null;
type Mode = 'ai' | 'local';
type Difficulty = 'easy' | 'medium' | 'hard';

const WIN_LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

function checkWinner(board: Cell[]): {winner: 'X' | 'O' | 'draw' | null; line: number[] | null} {
  for (const line of WIN_LINES) {
    const [a, b, c] = line;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return {winner: board[a], line};
    }
  }
  if (board.every((c) => c !== null)) {
    return {winner: 'draw', line: null};
  }
  return {winner: null, line: null};
}

function minimax(board: Cell[], depth: number, isMax: boolean): number {
  const {winner} = checkWinner(board);
  if (winner === 'O') return 10 - depth;
  if (winner === 'X') return depth - 10;
  if (winner === 'draw') return 0;

  if (isMax) {
    let best = -Infinity;
    for (let i = 0; i < 9; i++) {
      if (board[i] === null) {
        board[i] = 'O';
        best = Math.max(best, minimax(board, depth + 1, false));
        board[i] = null;
      }
    }
    return best;
  } else {
    let best = Infinity;
    for (let i = 0; i < 9; i++) {
      if (board[i] === null) {
        board[i] = 'X';
        best = Math.min(best, minimax(board, depth + 1, true));
        board[i] = null;
      }
    }
    return best;
  }
}

function chooseBestMove(board: Cell[], difficulty: Difficulty): number {
  const empty = board
    .map((val, idx) => (val === null ? idx : -1))
    .filter((idx) => idx !== -1);

  if (empty.length === 0) return -1;

  if (difficulty === 'easy') {
    return empty[Math.floor(Math.random() * empty.length)];
  }

  if (difficulty === 'medium' && Math.random() < 0.45) {
    return empty[Math.floor(Math.random() * empty.length)];
  }

  // Optimal minimax
  let bestVal = -Infinity;
  let bestMove = empty[0];
  for (const idx of empty) {
    board[idx] = 'O';
    const moveVal = minimax(board, 0, false);
    board[idx] = null;
    if (moveVal > bestVal) {
      bestVal = moveVal;
      bestMove = idx;
    }
  }
  return bestMove;
}

export function TicTacToe() {
  const game = getGameBySlug('tic-tac-toe')!;
  const {state, recordGameResult} = usePlayerStats();

  const [mode, setMode] = useState<Mode>('ai');
  const [difficulty, setDifficulty] = useState<Difficulty>('hard');
  const [board, setBoard] = useState<Cell[]>(Array(9).fill(null));
  const [turn, setTurn] = useState<'X' | 'O'>('X');
  const [scores, setScores] = useState({x: 0, o: 0, draws: 0});
  const [sessionPoints, setSessionPoints] = useState(0);
  const [aiThinking, setAiThinking] = useState(false);

  const {winner, line} = checkWinner(board);

  const handleRestartRound = () => {
    setBoard(Array(9).fill(null));
    setTurn('X');
    setAiThinking(false);
  };

  const finalizeOutcome = (result: 'X' | 'O' | 'draw') => {
    if (result === 'X') {
      const pts = mode === 'ai' ? (difficulty === 'hard' ? 150 : difficulty === 'medium' ? 100 : 75) : 60;
      const nextPoints = sessionPoints + pts;
      setScores((s) => ({...s, x: s.x + 1}));
      setSessionPoints(nextPoints);
      soundEngine.playSuccess(state.soundMuted);
      recordGameResult({
        slug: 'tic-tac-toe',
        score: nextPoints,
        won: true,
        detail: mode === 'ai' ? `Beat ${difficulty} AI` : 'Player X win',
      });
    } else if (result === 'O') {
      setScores((s) => ({...s, o: s.o + 1}));
      if (mode === 'local') {
        const nextPoints = sessionPoints + 60;
        setSessionPoints(nextPoints);
        recordGameResult({
          slug: 'tic-tac-toe',
          score: nextPoints,
          won: true,
          detail: 'Player O win',
        });
      } else {
        soundEngine.playError(state.soundMuted);
        recordGameResult({
          slug: 'tic-tac-toe',
          score: sessionPoints,
          won: false,
          detail: `Lost to ${difficulty} AI`,
        });
      }
    } else {
      const nextPoints = sessionPoints + 25;
      setScores((s) => ({...s, draws: s.draws + 1}));
      setSessionPoints(nextPoints);
      recordGameResult({
        slug: 'tic-tac-toe',
        score: nextPoints,
        won: false,
        detail: 'Draw',
      });
    }
  };

  const handleCellClick = (index: number) => {
    if (board[index] !== null || winner || aiThinking) return;
    if (mode === 'ai' && turn === 'O') return;

    const nextBoard = [...board];
    nextBoard[index] = turn;
    setBoard(nextBoard);
    soundEngine.playTone(turn === 'X' ? 440 : 350, 90, 'sine', 0.08, state.soundMuted);

    const outcome = checkWinner(nextBoard);
    if (outcome.winner) {
      finalizeOutcome(outcome.winner);
      return;
    }

    setTurn(turn === 'X' ? 'O' : 'X');
  };

  useEffect(() => {
    if (mode !== 'ai' || turn !== 'O' || winner) return;
    setAiThinking(true);
    const timer = setTimeout(() => {
      const nextBoard = [...board];
      const move = chooseBestMove(nextBoard, difficulty);
      if (move !== -1) {
        nextBoard[move] = 'O';
        setBoard(nextBoard);
        soundEngine.playTone(330, 90, 'sine', 0.08, state.soundMuted);
        const outcome = checkWinner(nextBoard);
        if (outcome.winner) {
          finalizeOutcome(outcome.winner);
        } else {
          setTurn('X');
        }
      }
      setAiThinking(false);
    }, 340);

    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [turn, mode, winner]);

  const switchMode = (nextMode: Mode) => {
    setMode(nextMode);
    setScores({x: 0, o: 0, draws: 0});
    setSessionPoints(0);
    setBoard(Array(9).fill(null));
    setTurn('X');
    setAiThinking(false);
  };

  return (
    <GameShell
      game={game}
      currentScore={sessionPoints}
      onRestart={handleRestartRound}
      showSoundToggle
    >
      <div className="max-w-md mx-auto">
        {/* Mode & Difficulty Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div className="inline-flex rounded-xl bg-slate-100 dark:bg-[#212134] p-1">
            <button
              type="button"
              onClick={() => switchMode('ai')}
              className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                mode === 'ai'
                  ? 'bg-white dark:bg-[#7657F6] text-[#202033] dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              vs Computer
            </button>
            <button
              type="button"
              onClick={() => switchMode('local')}
              className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                mode === 'local'
                  ? 'bg-white dark:bg-[#7657F6] text-[#202033] dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              2 Players
            </button>
          </div>

          {mode === 'ai' && (
            <div className="inline-flex rounded-xl bg-slate-100 dark:bg-[#212134] p-1">
              {(['easy', 'medium', 'hard'] as Difficulty[]).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => {
                    setDifficulty(lvl);
                    handleRestartRound();
                  }}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold capitalize transition-colors cursor-pointer ${
                    difficulty === lvl
                      ? 'bg-[#7657F6] text-white'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Scoreboard */}
        <div className="grid grid-cols-3 gap-3 mb-5 text-center">
          <div className="rounded-xl bg-[#7657F6]/10 dark:bg-[#7657F6]/20 py-2.5 px-2">
            <div className="text-xs font-medium text-[#7657F6] dark:text-[#A18CFF]">
              {mode === 'ai' ? 'You (X)' : 'Player X'}
            </div>
            <div className="text-xl font-bold font-mono-nums text-[#202033] dark:text-white">
              {scores.x}
            </div>
          </div>
          <div className="rounded-xl bg-slate-100 dark:bg-[#212134] py-2.5 px-2">
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">Draws</div>
            <div className="text-xl font-bold font-mono-nums text-[#202033] dark:text-white">
              {scores.draws}
            </div>
          </div>
          <div className="rounded-xl bg-[#20C9A6]/12 dark:bg-[#20C9A6]/20 py-2.5 px-2">
            <div className="text-xs font-medium text-[#0E9378] dark:text-[#20C9A6]">
              {mode === 'ai' ? 'Computer (O)' : 'Player O'}
            </div>
            <div className="text-xl font-bold font-mono-nums text-[#202033] dark:text-white">
              {scores.o}
            </div>
          </div>
        </div>

        {/* Status Bar */}
        <div className="text-center mb-4 min-h-[28px]" aria-live="polite">
          {winner === 'X' && (
            <p className="text-base font-bold text-[#7657F6] dark:text-[#A18CFF]">
              {mode === 'ai' ? 'You win! Great strategy.' : 'Player X wins the round!'}
            </p>
          )}
          {winner === 'O' && (
            <p className="text-base font-bold text-[#0E9378] dark:text-[#20C9A6]">
              {mode === 'ai' ? 'Computer wins this round.' : 'Player O wins the round!'}
            </p>
          )}
          {winner === 'draw' && (
            <p className="text-base font-bold text-[#D97706] dark:text-[#FFB84D]">
              It’s a draw!
            </p>
          )}
          {!winner && (
            <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
              {aiThinking
                ? 'Computer is thinking...'
                : mode === 'ai'
                  ? 'Your turn (X)'
                  : `Player ${turn}’s turn`}
            </p>
          )}
        </div>

        {/* 3x3 Board */}
        <div
          className="grid grid-cols-3 gap-3 aspect-square max-w-[340px] mx-auto"
          role="grid"
          aria-label="Tic Tac Toe board"
        >
          {board.map((cell, idx) => {
            const isWinCell = line?.includes(idx) ?? false;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => handleCellClick(idx)}
                disabled={cell !== null || Boolean(winner) || aiThinking}
                aria-label={`Square ${idx + 1}${cell ? `, ${cell}` : ', empty'}`}
                className={`rounded-2xl border-2 text-4xl sm:text-5xl font-extrabold flex items-center justify-center transition-all duration-150 cursor-pointer disabled:cursor-default ${
                  isWinCell
                    ? 'border-[#FFB84D] bg-[#FFB84D]/18 dark:bg-[#FFB84D]/22 scale-[1.02]'
                    : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#212134] hover:border-[#7657F6]/60'
                }`}
              >
                {cell === 'X' && <span className="text-[#7657F6] dark:text-[#A18CFF]">X</span>}
                {cell === 'O' && <span className="text-[#20C9A6]">O</span>}
              </button>
            );
          })}
        </div>

        {winner && (
          <div className="mt-6 text-center">
            <button
              type="button"
              onClick={handleRestartRound}
              className="inline-flex items-center justify-center rounded-xl bg-[#7657F6] hover:bg-[#6444E8] px-6 py-2.5 text-sm font-semibold text-white cursor-pointer transition-colors"
            >
              Play Next Round
            </button>
          </div>
        )}
      </div>
    </GameShell>
  );
}
