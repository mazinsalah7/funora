import {GAMES} from '../data/games';
import {GameDefinition, GameSlug} from '../types/game';

export interface DailyChallengeInfo {
  dateKey: string; // YYYY-MM-DD
  formattedDate: string;
  game: GameDefinition;
  goalLabel: string;
  targetScore: number;
  instructions: string;
}

const CHALLENGE_GOALS: Record<GameSlug, {goalLabel: string; targetScore: number; instructions: string}> = {
  '2048': {
    goalLabel: 'Reach 1,200+ points in 2048',
    targetScore: 1200,
    instructions: 'Combine tiles strategically in a corner and score at least 1,200 points in one run.',
  },
  snake: {
    goalLabel: 'Score 120+ points in Snake',
    targetScore: 120,
    instructions: 'Eat 12+ fruits without crashing into walls or your own tail.',
  },
  'word-guess': {
    goalLabel: 'Solve a 5-letter Word Guess puzzle',
    targetScore: 200,
    instructions: 'Crack today’s random 5-letter word within 6 guesses to clear the challenge.',
  },
  minesweeper: {
    goalLabel: 'Clear a Minesweeper board',
    targetScore: 250,
    instructions: 'Win a round on Beginner or higher without triggering a mine.',
  },
  'connect-four': {
    goalLabel: 'Defeat the AI in Connect Four',
    targetScore: 150,
    instructions: 'Outsmart the computer opponent and align 4 discs in a row.',
  },
  'reaction-time': {
    goalLabel: 'Score 650+ in Reaction Time',
    targetScore: 650,
    instructions: 'Finish all 5 rounds with an average reaction time under 350ms.',
  },
  'tic-tac-toe': {
    goalLabel: 'Win a match in Tic Tac Toe',
    targetScore: 100,
    instructions: 'Claim three in a row against the computer opponent.',
  },
  'memory-match': {
    goalLabel: 'Complete Memory Match with 350+ points',
    targetScore: 350,
    instructions: 'Match all pairs quickly with minimal extra flips.',
  },
  'typing-test': {
    goalLabel: 'Hit 45+ WPM on Typing Speed Test',
    targetScore: 45,
    instructions: 'Complete a timed typing session with 45+ words per minute.',
  },
  'simon-says': {
    goalLabel: 'Reach Level 6+ in Simon Says',
    targetScore: 60,
    instructions: 'Memorize and repeat at least 6 consecutive sequence steps.',
  },
  'math-sprint': {
    goalLabel: 'Score 150+ in Math Sprint',
    targetScore: 150,
    instructions: 'Solve equations rapidly over 60 seconds to pass 150 points.',
  },
  hangman: {
    goalLabel: 'Solve a Hangman word',
    targetScore: 100,
    instructions: 'Uncover the secret word before running out of 6 guesses.',
  },
  'rock-paper-scissors': {
    goalLabel: 'Win a Best-of-5 Rock Paper Scissors match',
    targetScore: 100,
    instructions: 'Win 3 rounds against the computer in Best-of-5 mode.',
  },
  'color-match': {
    goalLabel: 'Score 120+ in Color Match',
    targetScore: 120,
    instructions: 'Keep your streak going for 45 seconds without falling for color tricks.',
  },
  'number-guess': {
    goalLabel: 'Guess the secret number in Number Guessing',
    targetScore: 100,
    instructions: 'Use Too High / Too Low clues to pinpoint the target number.',
  },
};

export function getTodayDateKey(date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getDailyChallenge(date = new Date()): DailyChallengeInfo {
  const dateKey = getTodayDateKey(date);
  // Deterministic date hash based on YYYY-MM-DD
  let hash = 0;
  for (let i = 0; i < dateKey.length; i++) {
    hash = (hash * 31 + dateKey.charCodeAt(i)) >>> 0;
  }
  const game = GAMES[hash % GAMES.length];
  const goal = CHALLENGE_GOALS[game.slug];

  const formattedDate = date.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  return {
    dateKey,
    formattedDate,
    game,
    goalLabel: goal.goalLabel,
    targetScore: goal.targetScore,
    instructions: goal.instructions,
  };
}
