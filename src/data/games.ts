import {GameCategory, GameDefinition, GameSlug} from '../types/game';

export const GAME_CATEGORIES: GameCategory[] = [
  'Puzzle',
  'Strategy',
  'Arcade',
  'Word',
  'Reflex',
];

export const CATEGORY_DESCRIPTIONS: Record<GameCategory, string> = {
  Puzzle: 'Pattern recognition, spatial planning, and number logic challenges.',
  Strategy: 'Head-to-head tactical board and deduction games against smart opponents.',
  Arcade: 'Classic timing, sequence memory, and high-score survival loops.',
  Word: 'Vocabulary, spelling, and fast typing precision tests.',
  Reflex: 'Millisecond reaction, color discrimination, and mental arithmetic speed.',
};

export const GAMES: GameDefinition[] = [
  {
    slug: '2048',
    name: '2048',
    shortDescription: 'Slide matching number tiles across a 4×4 grid to reach the 2048 tile.',
    intro:
      '2048 is a deceptively simple sliding-tile puzzle. Every swipe shifts the entire board, merging identical numbers into powers of two while a new tile spawns each turn.',
    instructions: [
      'Use arrow keys, WASD, or swipe on touchscreens to slide all tiles in one direction.',
      'When two tiles with the same number collide, they merge into their sum.',
      'Use the Undo button to step back one move if you make a slip.',
      'Reach the 2048 tile to win—or keep playing to chase a personal record.',
    ],
    category: 'Puzzle',
    featured: true,
    popularity: 99,
    accentColor: '#FFB84D',
    scoreUnit: 'pts',
    scoreLabel: 'Score',
    seoTitle: 'Play 2048 Online Free – Classic Number Merge Puzzle | FUNORA',
    seoDescription:
      'Play 2048 free in your browser with swipe controls, undo support, and local high scores on FUNORA.',
    relatedSlugs: ['minesweeper', 'memory-match', 'number-guess'],
  },
  {
    slug: 'snake',
    name: 'Snake',
    shortDescription: 'Guide the growing snake, eat fruit, and avoid walls or your own tail.',
    intro:
      'A crisp, responsive take on the timeless arcade classic. As your snake collects food, it grows longer and accelerates—rewarding clean routing and sharp reflexes.',
    instructions: [
      'Steer using Arrow keys, WASD, swipe gestures, or the on-screen directional pad.',
      'Collect glowing food items to grow longer and earn points.',
      'Speed increases gradually as your score climbs.',
      'Pause anytime or hit Restart to start a fresh run without hitting walls or your tail.',
    ],
    category: 'Arcade',
    featured: true,
    popularity: 97,
    accentColor: '#20C9A6',
    scoreUnit: 'pts',
    scoreLabel: 'Score',
    seoTitle: 'Play Snake Game Online Free – Classic Arcade | FUNORA',
    seoDescription:
      'Play classic Snake on mobile or desktop with smooth touch controls, increasing speed, and saved best scores on FUNORA.',
    relatedSlugs: ['simon-says', 'reaction-time', '2048'],
  },
  {
    slug: 'word-guess',
    name: 'Word Guess',
    shortDescription: 'Crack the hidden five-letter English word within six smart guesses.',
    intro:
      'Test your vocabulary and deductive reasoning. Each guess gives instant color-and-pattern feedback so you can narrow down the secret five-letter word.',
    instructions: [
      'Type or tap any valid 5-letter English word and press Enter to submit.',
      'Green tiles mean the letter is in the right spot; yellow means it belongs elsewhere in the word.',
      'Gray tiles confirm the letter is not in today’s puzzle word.',
      'Solve the word in 6 or fewer attempts to score maximum points.',
    ],
    category: 'Word',
    featured: true,
    popularity: 95,
    accentColor: '#7657F6',
    scoreUnit: 'pts',
    scoreLabel: 'Score',
    seoTitle: 'Word Guess – Free 5-Letter Word Puzzle Game | FUNORA',
    seoDescription:
      'Guess the hidden five-letter English word in six tries. Play unlimited free puzzles with keyboard and mobile support on FUNORA.',
    relatedSlugs: ['hangman', 'typing-test', 'memory-match'],
  },
  {
    slug: 'minesweeper',
    name: 'Minesweeper',
    shortDescription: 'Deduce hidden mine locations using number clues across three grid sizes.',
    intro:
      'Clear the entire board without detonating a single mine. Every revealed square shows how many mines touch it horizontally, vertically, or diagonally.',
    instructions: [
      'Select Beginner (9×9), Intermediate (16×16), or Expert (30×16) difficulty.',
      'Your very first click is always safe and opens a clear starting pocket.',
      'Right-click (or toggle Flag mode on mobile) to mark suspected mines.',
      'Reveal every safe tile as fast as possible to maximize your score.',
    ],
    category: 'Puzzle',
    featured: true,
    popularity: 92,
    accentColor: '#7657F6',
    scoreUnit: 'pts',
    scoreLabel: 'Score',
    seoTitle: 'Play Minesweeper Online Free – Beginner to Expert | FUNORA',
    seoDescription:
      'Classic Minesweeper with safe first-click protection, flag mode for mobile, timer, and three difficulty levels on FUNORA.',
    relatedSlugs: ['2048', 'connect-four', 'tic-tac-toe'],
  },
  {
    slug: 'connect-four',
    name: 'Connect Four',
    shortDescription: 'Drop colored discs into a 7×6 grid and line up four in a row.',
    intro:
      'Outmaneuver a strategic computer opponent or challenge a friend beside you on the same screen. Vertical, horizontal, and diagonal threats build quickly.',
    instructions: [
      'Choose Player vs Computer or 2-Player Local mode.',
      'Tap any column to drop your disc to the lowest open slot.',
      'Connect 4 of your discs horizontally, vertically, or diagonally before your opponent does.',
      'Watch out for forks and block your rival’s three-in-a-row threats.',
    ],
    category: 'Strategy',
    featured: true,
    popularity: 90,
    accentColor: '#FFB84D',
    scoreUnit: 'pts',
    scoreLabel: 'Score',
    seoTitle: 'Play Connect Four Online Free – 2 Player & AI | FUNORA',
    seoDescription:
      'Play Connect Four free against a strategic AI or a friend locally. Gravity disc drops and instant win detection on FUNORA.',
    relatedSlugs: ['tic-tac-toe', 'rock-paper-scissors', 'minesweeper'],
  },
  {
    slug: 'reaction-time',
    name: 'Reaction Time',
    shortDescription: 'Measure your visual reflex speed to the millisecond over five rounds.',
    intro:
      'How fast does your brain respond to a visual cue? Wait steadily for the target panel to turn green, then tap or click immediately without jumping the gun.',
    instructions: [
      'Click the panel to begin Round 1 of 5.',
      'Wait while the screen stays amber/red—clicking early triggers a false start.',
      'The instant it turns green and says CLICK NOW, tap as fast as you can.',
      'Complete all 5 rounds to calculate your average millisecond reaction time.',
    ],
    category: 'Reflex',
    featured: true,
    popularity: 89,
    accentColor: '#20C9A6',
    scoreUnit: 'pts',
    scoreLabel: 'Score',
    lowerIsBetter: true,
    seoTitle: 'Reaction Time Test – Measure Reflex Speed in ms | FUNORA',
    seoDescription:
      'Test your human reaction speed in milliseconds across a 5-round challenge and share your personal best on FUNORA.',
    relatedSlugs: ['color-match', 'math-sprint', 'typing-test'],
  },
  {
    slug: 'tic-tac-toe',
    name: 'Tic Tac Toe',
    shortDescription: 'Classic X and O strategy with Easy, Medium, and unbeatable Hard AI.',
    intro:
      'A crisp version of the classic 3×3 strategy game. Play quick matches with a friend locally or test whether you can force a draw against optimal Minimax AI.',
    instructions: [
      'Select Player vs Computer (Easy, Medium, or Hard) or 2-Player Local.',
      'Tap any empty square to place your mark.',
      'Align three marks horizontally, vertically, or diagonally to win.',
      'Track wins, draws, and streaks across consecutive rounds.',
    ],
    category: 'Strategy',
    featured: false,
    popularity: 88,
    accentColor: '#7657F6',
    scoreUnit: 'pts',
    scoreLabel: 'Score',
    seoTitle: 'Play Tic Tac Toe Free – vs Unbeatable AI or 2 Players | FUNORA',
    seoDescription:
      'Play Tic Tac Toe online against three AI difficulty levels or locally with a friend on FUNORA.',
    relatedSlugs: ['connect-four', 'rock-paper-scissors', 'minesweeper'],
  },
  {
    slug: 'memory-match',
    name: 'Memory Match',
    shortDescription: 'Flip cards to pair matching icons against the clock with fewer moves.',
    intro:
      'Sharpen short-term visual recall by uncovering pairs on a clean card grid. Smaller moves and faster completion earn higher scores.',
    instructions: [
      'Choose Easy (4×3), Medium (4×4), or Hard (5×4) grid size.',
      'Tap two face-down cards to reveal their symbols.',
      'Matching pairs stay uncovered; mismatched cards flip back.',
      'Clear all pairs as quickly and accurately as possible.',
    ],
    category: 'Puzzle',
    featured: false,
    popularity: 86,
    accentColor: '#20C9A6',
    scoreUnit: 'pts',
    scoreLabel: 'Score',
    seoTitle: 'Memory Match Card Game – Free Brain Training | FUNORA',
    seoDescription:
      'Train your visual memory with animated card-flipping puzzles across three difficulty grids on FUNORA.',
    relatedSlugs: ['simon-says', '2048', 'word-guess'],
  },
  {
    slug: 'typing-test',
    name: 'Typing Speed Test',
    shortDescription: 'Measure your WPM and accuracy with 30s, 60s, or 120s timed passages.',
    intro:
      'Practice clean, fast typing on real English sentences with live words-per-minute tracking, character-by-character error highlights, and accuracy grading.',
    instructions: [
      'Choose a 30-second, 60-second, or 120-second test duration.',
      'Click the typing box and begin typing the displayed passage to start the clock.',
      'Green letters mark accurate keystrokes; red highlights mistakes you can fix with Backspace.',
      'Review your net WPM, accuracy percentage, and score when time runs out.',
    ],
    category: 'Word',
    featured: false,
    popularity: 85,
    accentColor: '#7657F6',
    scoreUnit: 'WPM',
    scoreLabel: 'Best WPM',
    seoTitle: 'Free Typing Speed Test – WPM & Accuracy Checker | FUNORA',
    seoDescription:
      'Measure your typing speed in words per minute (WPM) and accuracy over 30, 60, or 120 seconds on FUNORA.',
    relatedSlugs: ['word-guess', 'math-sprint', 'reaction-time'],
  },
  {
    slug: 'simon-says',
    name: 'Simon Says',
    shortDescription: 'Repeat growing sequences of lights and musical tones as speed rises.',
    intro:
      'Watch the four illuminated pads flash and chime in order, then echo the exact pattern back. Each round adds one more step and speeds up the tempo.',
    instructions: [
      'Press Start Game and watch the sequence carefully.',
      'Tap or click the colored pads in the exact same order.',
      'Toggle sound on or off anytime using the audio button.',
      'See how many levels you can memorize before making a mistake.',
    ],
    category: 'Arcade',
    featured: false,
    popularity: 83,
    accentColor: '#FFB84D',
    scoreUnit: 'lvl',
    scoreLabel: 'Best Level',
    seoTitle: 'Play Simon Says Online – Memory Sequence Game | FUNORA',
    seoDescription:
      'Test your pattern memory with animated light and sound sequences in FUNORA Simon Says.',
    relatedSlugs: ['memory-match', 'snake', 'color-match'],
  },
  {
    slug: 'math-sprint',
    name: 'Math Sprint',
    shortDescription: 'Solve rapid arithmetic problems under a 60-second countdown clock.',
    intro:
      'Push your mental arithmetic speed across addition, subtraction, multiplication, and clean division. Consecutive correct answers build your streak multiplier.',
    instructions: [
      'Select Easy, Medium, or Hard difficulty and press Start Sprint.',
      'Type your answer or tap the on-screen keypad and press Submit.',
      'Correct answers award points plus streak bonuses during the 60-second rush.',
      'Beat your personal best before the countdown hits zero.',
    ],
    category: 'Reflex',
    featured: false,
    popularity: 82,
    accentColor: '#20C9A6',
    scoreUnit: 'pts',
    scoreLabel: 'Score',
    seoTitle: 'Math Sprint – 60-Second Mental Arithmetic Game | FUNORA',
    seoDescription:
      'Sharpen addition, subtraction, multiplication, and division speed in a 60-second math sprint on FUNORA.',
    relatedSlugs: ['color-match', 'number-guess', 'reaction-time'],
  },
  {
    slug: 'hangman',
    name: 'Hangman',
    shortDescription: 'Uncover words across Animals, Countries, and Technology before 6 misses.',
    intro:
      'A modern, illustrated word deduction game. Pick categories, use smart hints when stuck, and preserve your streak across multiple rounds.',
    instructions: [
      'Pick a category (All, Animals, Countries, or Technology).',
      'Select letters using the on-screen keyboard or your physical keyboard.',
      'Each wrong letter adds a piece to the drawing—you have 6 chances.',
      'Use the Hint button if you need one letter revealed.',
    ],
    category: 'Word',
    featured: false,
    popularity: 80,
    accentColor: '#7657F6',
    scoreUnit: 'pts',
    scoreLabel: 'Score',
    seoTitle: 'Play Hangman Online Free – Word Categories & Hints | FUNORA',
    seoDescription:
      'Guess hidden words across animals, countries, and tech categories with helpful hints on FUNORA.',
    relatedSlugs: ['word-guess', 'typing-test', 'number-guess'],
  },
  {
    slug: 'rock-paper-scissors',
    name: 'Rock Paper Scissors',
    shortDescription: 'Classic hand showdown with Best-of-5, Best-of-10, and Endless modes.',
    intro:
      'Make your pick and see how you fare in a quick tactical duel against the computer. Switch between Best-of-5, Best-of-10, or Endless streaks.',
    instructions: [
      'Choose Endless, Best of 5, or Best of 10 match format.',
      'Pick Rock, Paper, or Scissors each round.',
      'Rock beats Scissors, Scissors beats Paper, and Paper beats Rock.',
      'Win the series to bank your match score.',
    ],
    category: 'Strategy',
    featured: false,
    popularity: 79,
    accentColor: '#FFB84D',
    scoreUnit: 'pts',
    scoreLabel: 'Score',
    seoTitle: 'Play Rock Paper Scissors Free – Best of 5 & 10 | FUNORA',
    seoDescription:
      'Play Rock Paper Scissors online with animated reveals, Best-of-5 and Best-of-10 series modes on FUNORA.',
    relatedSlugs: ['tic-tac-toe', 'connect-four', 'number-guess'],
  },
  {
    slug: 'color-match',
    name: 'Color Match',
    shortDescription: 'Decide quickly whether the color word matches its displayed ink color.',
    intro:
      'Inspired by the classic Stroop cognitive test. Your eyes read one color name while seeing another ink hue—stay focused as the pace quickens.',
    instructions: [
      'Look closely at the ink color of the displayed word, not just what it spells.',
      'Tap Match (True) if the word meaning equals its ink color, or Mismatch (False) if they differ.',
      'Use Left/Right arrow keys on desktop for ultra-fast responses.',
      'Build streaks during the 45-second timer to multiply your score.',
    ],
    category: 'Reflex',
    featured: false,
    popularity: 78,
    accentColor: '#7657F6',
    scoreUnit: 'pts',
    scoreLabel: 'Score',
    seoTitle: 'Color Match – Free Stroop Brain Reflex Game | FUNORA',
    seoDescription:
      'Challenge your focus and visual processing speed with Color Match, a fast Stroop puzzle on FUNORA.',
    relatedSlugs: ['reaction-time', 'math-sprint', 'simon-says'],
  },
  {
    slug: 'number-guess',
    name: 'Number Guessing',
    shortDescription: 'Zero in on the secret target number using high/low clues across 3 ranges.',
    intro:
      'Binary search meets intuition. Use every Too High or Too Low hint to narrow the active range and pinpoint the hidden number in as few tries as possible.',
    instructions: [
      'Select Easy (1–50), Medium (1–100), or Hard (1–500).',
      'Enter a number and submit your guess.',
      'Watch the narrowing bounds update automatically with Too High or Too Low clues.',
      'Find the secret number in fewer attempts for a higher score.',
    ],
    category: 'Puzzle',
    featured: false,
    popularity: 76,
    accentColor: '#20C9A6',
    scoreUnit: 'pts',
    scoreLabel: 'Score',
    seoTitle: 'Number Guessing Game – Easy, Medium & Hard | FUNORA',
    seoDescription:
      'Guess the secret number from 1–50, 1–100, or 1–500 using high/low clues and beat your fewest-attempts record on FUNORA.',
    relatedSlugs: ['math-sprint', 'minesweeper', 'word-guess'],
  },
];

export function getGameBySlug(slug: string): GameDefinition | undefined {
  return GAMES.find((g) => g.slug === slug);
}

export function getRelatedGames(slug: GameSlug): GameDefinition[] {
  const game = getGameBySlug(slug);
  if (!game) return GAMES.slice(0, 3);
  return game.relatedSlugs
    .map((rel) => getGameBySlug(rel))
    .filter((g): g is GameDefinition => Boolean(g));
}
