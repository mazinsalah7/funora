import {ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Pause, Play} from 'lucide-react';
import {useCallback, useEffect, useRef, useState} from 'react';
import {GameShell} from '../components/GameShell';
import {getGameBySlug} from '../data/games';
import {usePlayerStats} from '../hooks/usePlayerStats';
import {useTheme} from '../hooks/useTheme';
import {soundEngine} from '../utils/sound';

type Point = {x: number; y: number};
type Dir = 'UP' | 'DOWN' | 'LEFT' | 'RIGHT';
type Status = 'READY' | 'PLAYING' | 'PAUSED' | 'GAME_OVER';

const GRID_SIZE = 18;

const OPPOSITE: Record<Dir, Dir> = {
  UP: 'DOWN',
  DOWN: 'UP',
  LEFT: 'RIGHT',
  RIGHT: 'LEFT',
};

function spawnFood(snake: Point[]): Point {
  const occupied = new Set(snake.map((p) => `${p.x},${p.y}`));
  const free: Point[] = [];
  for (let x = 0; x < GRID_SIZE; x++) {
    for (let y = 0; y < GRID_SIZE; y++) {
      if (!occupied.has(`${x},${y}`)) free.push({x, y});
    }
  }
  if (free.length === 0) return {x: 0, y: 0};
  return free[Math.floor(Math.random() * free.length)];
}

export function Snake() {
  const game = getGameBySlug('snake')!;
  const {state, recordGameResult} = usePlayerStats();
  const {theme} = useTheme();

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [status, setStatus] = useState<Status>('READY');
  const [score, setScore] = useState(0);

  const snakeRef = useRef<Point[]>([
    {x: 8, y: 9},
    {x: 7, y: 9},
    {x: 6, y: 9},
  ]);
  const dirRef = useRef<Dir>('RIGHT');
  const nextDirRef = useRef<Dir>('RIGHT');
  const foodRef = useRef<Point>({x: 13, y: 9});
  const scoreRef = useRef(0);
  const touchStart = useRef<{x: number; y: number} | null>(null);

  const drawBoard = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const size = canvas.width;
    const cell = size / GRID_SIZE;
    const isDark = theme === 'dark';

    // Background
    ctx.fillStyle = isDark ? '#141422' : '#F2F2FA';
    ctx.fillRect(0, 0, size, size);

    // Subtle grid lines
    ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.05)' : 'rgba(32,32,51,0.06)';
    ctx.lineWidth = 1;
    for (let i = 1; i < GRID_SIZE; i++) {
      const pos = Math.round(i * cell) + 0.5;
      ctx.beginPath();
      ctx.moveTo(pos, 0);
      ctx.lineTo(pos, size);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, pos);
      ctx.lineTo(size, pos);
      ctx.stroke();
    }

    // Food
    const food = foodRef.current;
    ctx.fillStyle = '#FFB84D';
    ctx.beginPath();
    ctx.arc(
      food.x * cell + cell / 2,
      food.y * cell + cell / 2,
      cell * 0.36,
      0,
      Math.PI * 2
    );
    ctx.fill();

    // Snake
    const snake = snakeRef.current;
    snake.forEach((segment, idx) => {
      const isHead = idx === 0;
      ctx.fillStyle = isHead ? '#7657F6' : '#20C9A6';
      const pad = isHead ? 1.5 : 2.5;
      const x = segment.x * cell + pad;
      const y = segment.y * cell + pad;
      const w = cell - pad * 2;
      const r = 5;
      ctx.beginPath();
      ctx.roundRect(x, y, w, w, r);
      ctx.fill();
    });
  }, [theme]);

  const resetGame = useCallback(
    (autoStart = false) => {
      const initialSnake = [
        {x: 8, y: 9},
        {x: 7, y: 9},
        {x: 6, y: 9},
      ];
      snakeRef.current = initialSnake;
      dirRef.current = 'RIGHT';
      nextDirRef.current = 'RIGHT';
      foodRef.current = spawnFood(initialSnake);
      scoreRef.current = 0;
      setScore(0);
      setStatus(autoStart ? 'PLAYING' : 'READY');
      drawBoard();
    },
    [drawBoard]
  );

  useEffect(() => {
    drawBoard();
  }, [drawBoard]);

  const steer = useCallback(
    (newDir: Dir) => {
      if (status === 'READY') {
        setStatus('PLAYING');
      }
      if (OPPOSITE[dirRef.current] !== newDir) {
        nextDirRef.current = newDir;
      }
    },
    [status]
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const map: Record<string, Dir> = {
        ArrowUp: 'UP',
        ArrowDown: 'DOWN',
        ArrowLeft: 'LEFT',
        ArrowRight: 'RIGHT',
        w: 'UP',
        W: 'UP',
        s: 'DOWN',
        S: 'DOWN',
        a: 'LEFT',
        A: 'LEFT',
        d: 'RIGHT',
        D: 'RIGHT',
      };
      if (map[e.key]) {
        e.preventDefault();
        steer(map[e.key]);
      } else if (e.key === ' ' && (status === 'PLAYING' || status === 'PAUSED')) {
        e.preventDefault();
        setStatus((prev) => (prev === 'PLAYING' ? 'PAUSED' : 'PLAYING'));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [status, steer]);

  useEffect(() => {
    if (status !== 'PLAYING') return;

    // Speed increases gradually as score grows
    const tickMs = Math.max(70, 155 - Math.floor(score / 30) * 8);

    const timer = setInterval(() => {
      const snake = [...snakeRef.current];
      dirRef.current = nextDirRef.current;
      const head = snake[0];
      const nextHead = {
        x: head.x + (dirRef.current === 'RIGHT' ? 1 : dirRef.current === 'LEFT' ? -1 : 0),
        y: head.y + (dirRef.current === 'DOWN' ? 1 : dirRef.current === 'UP' ? -1 : 0),
      };

      const hitWall =
        nextHead.x < 0 ||
        nextHead.x >= GRID_SIZE ||
        nextHead.y < 0 ||
        nextHead.y >= GRID_SIZE;
      const eating =
        nextHead.x === foodRef.current.x && nextHead.y === foodRef.current.y;
      const bodyToCheck = eating ? snake : snake.slice(0, -1);
      const hitSelf = bodyToCheck.some(
        (p) => p.x === nextHead.x && p.y === nextHead.y
      );

      if (hitWall || hitSelf) {
        setStatus('GAME_OVER');
        soundEngine.playError(state.soundMuted);
        recordGameResult({
          slug: 'snake',
          score: scoreRef.current,
          won: scoreRef.current >= 100,
          detail: `Scored ${scoreRef.current} pts`,
        });
        return;
      }

      const nextSnake = [nextHead, ...snake];
      if (eating) {
        scoreRef.current += 10;
        setScore(scoreRef.current);
        foodRef.current = spawnFood(nextSnake);
        soundEngine.playTone(587.33, 90, 'triangle', 0.1, state.soundMuted);
      } else {
        nextSnake.pop();
      }

      snakeRef.current = nextSnake;
      drawBoard();
    }, tickMs);

    return () => clearInterval(timer);
  }, [drawBoard, recordGameResult, score, state.soundMuted, status]);

  return (
    <GameShell
      game={game}
      currentScore={score}
      onRestart={() => resetGame(false)}
      showSoundToggle
    >
      <div className="max-w-md mx-auto">
        <div className="flex items-center justify-between gap-3 mb-4">
          <div className="text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400">
            Length: <strong className="font-mono-nums text-[#202033] dark:text-white">{snakeRef.current.length}</strong>
          </div>
          <div className="flex items-center gap-2">
            {status === 'READY' && (
              <button
                type="button"
                onClick={() => setStatus('PLAYING')}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#20C9A6] hover:bg-[#19B594] px-3.5 py-1.5 text-sm font-semibold text-[#11111B] cursor-pointer"
              >
                <Play className="w-4 h-4" />
                <span>Start Game</span>
              </button>
            )}
            {(status === 'PLAYING' || status === 'PAUSED') && (
              <button
                type="button"
                onClick={() => setStatus(status === 'PLAYING' ? 'PAUSED' : 'PLAYING')}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#212134] px-3.5 py-1.5 text-sm font-semibold text-[#202033] dark:text-white cursor-pointer"
              >
                {status === 'PLAYING' ? (
                  <>
                    <Pause className="w-4 h-4" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4" />
                    <span>Resume</span>
                  </>
                )}
              </button>
            )}
          </div>
        </div>

        {/* HTML5 Canvas Arena */}
        <div
          className="relative rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 aspect-square touch-none"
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
            if (Math.max(Math.abs(dx), Math.abs(dy)) < 20) return;
            if (Math.abs(dx) > Math.abs(dy)) {
              steer(dx > 0 ? 'RIGHT' : 'LEFT');
            } else {
              steer(dy > 0 ? 'DOWN' : 'UP');
            }
          }}
        >
          <canvas
            ref={canvasRef}
            width={432}
            height={432}
            className="w-full h-full block"
            aria-label="Snake game board"
          />

          {status === 'READY' && (
            <div className="absolute inset-0 bg-[#11111B]/55 backdrop-blur-[1px] flex flex-col items-center justify-center p-6 text-center text-white">
              <p className="text-lg font-bold mb-3">Ready to Play Snake</p>
              <button
                type="button"
                onClick={() => setStatus('PLAYING')}
                className="rounded-xl bg-[#20C9A6] hover:bg-[#19B594] px-6 py-2.5 text-sm font-bold text-[#11111B] cursor-pointer"
              >
                Start Game
              </button>
            </div>
          )}

          {status === 'PAUSED' && (
            <div className="absolute inset-0 bg-[#11111B]/65 backdrop-blur-xs flex flex-col items-center justify-center p-6 text-center text-white">
              <p className="text-xl font-bold mb-3">Paused</p>
              <button
                type="button"
                onClick={() => setStatus('PLAYING')}
                className="rounded-xl bg-[#7657F6] hover:bg-[#6444E8] px-6 py-2.5 text-sm font-semibold text-white cursor-pointer"
              >
                Resume
              </button>
            </div>
          )}

          {status === 'GAME_OVER' && (
            <div className="absolute inset-0 bg-[#11111B]/80 backdrop-blur-xs flex flex-col items-center justify-center p-6 text-center text-white">
              <h2 className="text-2xl font-extrabold">Game Over</h2>
              <p className="mt-1 text-sm text-slate-200 font-mono-nums">
                Score: {score} pts
              </p>
              <button
                type="button"
                onClick={() => resetGame(true)}
                className="mt-4 rounded-xl bg-[#7657F6] hover:bg-[#6444E8] px-6 py-2.5 text-sm font-semibold text-white cursor-pointer"
              >
                Play Again
              </button>
            </div>
          )}
        </div>

        {/* Touch Directional Controls */}
        <div className="mt-5 grid grid-cols-3 gap-2 max-w-[190px] mx-auto">
          <div />
          <button
            type="button"
            onClick={() => steer('UP')}
            aria-label="Move Up"
            className="h-12 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#212134] active:bg-[#7657F6]/20 flex items-center justify-center cursor-pointer"
          >
            <ArrowUp className="w-5 h-5" />
          </button>
          <div />
          <button
            type="button"
            onClick={() => steer('LEFT')}
            aria-label="Move Left"
            className="h-12 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#212134] active:bg-[#7657F6]/20 flex items-center justify-center cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => steer('DOWN')}
            aria-label="Move Down"
            className="h-12 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#212134] active:bg-[#7657F6]/20 flex items-center justify-center cursor-pointer"
          >
            <ArrowDown className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => steer('RIGHT')}
            aria-label="Move Right"
            className="h-12 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#212134] active:bg-[#7657F6]/20 flex items-center justify-center cursor-pointer"
          >
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </GameShell>
  );
}
