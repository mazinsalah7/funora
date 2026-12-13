import {GAMES} from '../data/games';
import {GameSlug, GameStats, PlayerStorageState, ScoreHistoryEntry} from '../types/game';

const STORAGE_KEY = 'funora_player_state_v1';
const THEME_KEY = 'funora_theme';

function createEmptyStats(): Record<GameSlug, GameStats> {
  const map = {} as Record<GameSlug, GameStats>;
  for (const game of GAMES) {
    map[game.slug] = {
      bestScore: 0,
      bestMetric: undefined,
      gamesPlayed: 0,
      wins: 0,
      lastScore: 0,
      lastPlayedAt: null,
    };
  }
  return map;
}

export function getDefaultStorageState(): PlayerStorageState {
  return {
    stats: createEmptyStats(),
    favorites: [],
    history: [],
    dailyCompleted: {},
    soundMuted: false,
  };
}

export function loadPlayerState(): PlayerStorageState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultStorageState();
    const parsed = JSON.parse(raw) as Partial<PlayerStorageState>;
    const defaults = getDefaultStorageState();
    return {
      stats: {...defaults.stats, ...(parsed.stats ?? {})},
      favorites: Array.isArray(parsed.favorites) ? parsed.favorites : [],
      history: Array.isArray(parsed.history) ? parsed.history.slice(0, 60) : [],
      dailyCompleted:
        parsed.dailyCompleted && typeof parsed.dailyCompleted === 'object'
          ? parsed.dailyCompleted
          : {},
      soundMuted: Boolean(parsed.soundMuted),
    };
  } catch {
    return getDefaultStorageState();
  }
}

export function savePlayerState(state: PlayerStorageState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota issues safely
  }
}

export function loadThemePreference(): 'light' | 'dark' {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
  } catch {
    // ignore
  }
  return 'light';
}

export function saveThemePreference(theme: 'light' | 'dark'): void {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // ignore
  }
}

export function createHistoryEntry(
  slug: GameSlug,
  score: number,
  detail: string
): ScoreHistoryEntry {
  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    slug,
    score,
    detail,
    timestamp: new Date().toISOString(),
  };
}
