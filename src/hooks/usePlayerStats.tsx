import React, {createContext, useCallback, useContext, useState} from 'react';
import {getDailyChallenge} from '../utils/dailyChallenge';
import {GameSlug, PlayerStorageState} from '../types/game';
import {
  createHistoryEntry,
  getDefaultStorageState,
  loadPlayerState,
  savePlayerState,
} from '../utils/storage';

interface RecordResultOptions {
  slug: GameSlug;
  score: number;
  won?: boolean;
  metric?: number;
  lowerMetricBetter?: boolean;
  detail?: string;
}

interface PlayerStatsContextValue {
  state: PlayerStorageState;
  recordGameResult: (opts: RecordResultOptions) => void;
  toggleFavorite: (slug: GameSlug) => void;
  toggleSoundMuted: () => void;
  clearLocalScores: () => void;
}

const PlayerStatsContext = createContext<PlayerStatsContextValue>({
  state: getDefaultStorageState(),
  recordGameResult: () => {},
  toggleFavorite: () => {},
  toggleSoundMuted: () => {},
  clearLocalScores: () => {},
});

export function PlayerStatsProvider({children}: {children: React.ReactNode}) {
  const [state, setState] = useState<PlayerStorageState>(() => loadPlayerState());

  const recordGameResult = useCallback((opts: RecordResultOptions) => {
    setState((prev) => {
      const current = prev.stats[opts.slug] ?? {
        bestScore: 0,
        gamesPlayed: 0,
        wins: 0,
        lastScore: 0,
        lastPlayedAt: null,
      };
      const bestScore = Math.max(current.bestScore, opts.score);
      let bestMetric = current.bestMetric;
      if (typeof opts.metric === 'number' && opts.metric > 0) {
        if (bestMetric === undefined) {
          bestMetric = opts.metric;
        } else if (opts.lowerMetricBetter) {
          bestMetric = Math.min(bestMetric, opts.metric);
        } else {
          bestMetric = Math.max(bestMetric, opts.metric);
        }
      }

      const nextStats = {
        ...prev.stats,
        [opts.slug]: {
          bestScore,
          bestMetric,
          gamesPlayed: current.gamesPlayed + 1,
          wins: current.wins + (opts.won ? 1 : 0),
          lastScore: opts.score,
          lastPlayedAt: new Date().toISOString(),
        },
      };

      const entry = createHistoryEntry(
        opts.slug,
        opts.score,
        opts.detail ?? (opts.won ? 'Win' : 'Completed')
      );

      // Check daily challenge completion
      const daily = getDailyChallenge();
      const nextDaily = {...prev.dailyCompleted};
      if (daily.game.slug === opts.slug && opts.score >= daily.targetScore) {
        const existingBest = nextDaily[daily.dateKey] ?? 0;
        nextDaily[daily.dateKey] = Math.max(existingBest, opts.score);
      }

      const nextState: PlayerStorageState = {
        ...prev,
        stats: nextStats,
        history: [entry, ...prev.history].slice(0, 60),
        dailyCompleted: nextDaily,
      };
      savePlayerState(nextState);
      return nextState;
    });
  }, []);

  const toggleFavorite = useCallback((slug: GameSlug) => {
    setState((prev) => {
      const exists = prev.favorites.includes(slug);
      const favorites = exists
        ? prev.favorites.filter((f) => f !== slug)
        : [...prev.favorites, slug];
      const next = {...prev, favorites};
      savePlayerState(next);
      return next;
    });
  }, []);

  const toggleSoundMuted = useCallback(() => {
    setState((prev) => {
      const next = {...prev, soundMuted: !prev.soundMuted};
      savePlayerState(next);
      return next;
    });
  }, []);

  const clearLocalScores = useCallback(() => {
    const fresh = getDefaultStorageState();
    savePlayerState(fresh);
    setState(fresh);
  }, []);

  return (
    <PlayerStatsContext.Provider
      value={{
        state,
        recordGameResult,
        toggleFavorite,
        toggleSoundMuted,
        clearLocalScores,
      }}
    >
      {children}
    </PlayerStatsContext.Provider>
  );
}

export function usePlayerStats() {
  return useContext(PlayerStatsContext);
}
