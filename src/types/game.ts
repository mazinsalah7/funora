export type GameCategory = 'Strategy' | 'Puzzle' | 'Arcade' | 'Word' | 'Reflex';

export type GameSlug =
  | 'tic-tac-toe'
  | 'rock-paper-scissors'
  | 'memory-match'
  | '2048'
  | 'snake'
  | 'minesweeper'
  | 'word-guess'
  | 'hangman'
  | 'simon-says'
  | 'reaction-time'
  | 'typing-test'
  | 'math-sprint'
  | 'number-guess'
  | 'color-match'
  | 'connect-four';

export interface GameDefinition {
  slug: GameSlug;
  name: string;
  shortDescription: string;
  intro: string;
  instructions: string[];
  category: GameCategory;
  featured: boolean;
  popularity: number; // higher = more popular
  accentColor: string;
  scoreUnit: string;
  scoreLabel: string;
  lowerIsBetter?: boolean;
  seoTitle: string;
  seoDescription: string;
  relatedSlugs: GameSlug[];
}

export interface GameStats {
  bestScore: number;
  bestMetric?: number; // e.g., fastest ms for reaction-time, highest level, best WPM
  gamesPlayed: number;
  wins: number;
  lastScore: number;
  lastPlayedAt: string | null;
}

export interface ScoreHistoryEntry {
  id: string;
  slug: GameSlug;
  score: number;
  detail: string;
  timestamp: string;
}

export interface PlayerStorageState {
  stats: Record<GameSlug, GameStats>;
  favorites: GameSlug[];
  history: ScoreHistoryEntry[];
  dailyCompleted: Record<string, number>; // date YYYY-MM-DD -> score achieved
  soundMuted: boolean;
}
