import React, {lazy} from 'react';
import {GameSlug} from '../types/game';

export const GAME_COMPONENTS: Record<
  GameSlug,
  React.LazyExoticComponent<React.ComponentType>
> = {
  'tic-tac-toe': lazy(() => import('./TicTacToe').then((m) => ({default: m.TicTacToe}))),
  'rock-paper-scissors': lazy(() =>
    import('./RockPaperScissors').then((m) => ({default: m.RockPaperScissors}))
  ),
  'memory-match': lazy(() => import('./MemoryMatch').then((m) => ({default: m.MemoryMatch}))),
  '2048': lazy(() => import('./Game2048').then((m) => ({default: m.Game2048}))),
  snake: lazy(() => import('./Snake').then((m) => ({default: m.Snake}))),
  minesweeper: lazy(() => import('./Minesweeper').then((m) => ({default: m.Minesweeper}))),
  'word-guess': lazy(() => import('./WordGuess').then((m) => ({default: m.WordGuess}))),
  hangman: lazy(() => import('./Hangman').then((m) => ({default: m.Hangman}))),
  'simon-says': lazy(() => import('./SimonSays').then((m) => ({default: m.SimonSays}))),
  'reaction-time': lazy(() => import('./ReactionTime').then((m) => ({default: m.ReactionTime}))),
  'typing-test': lazy(() => import('./TypingTest').then((m) => ({default: m.TypingTest}))),
  'math-sprint': lazy(() => import('./MathSprint').then((m) => ({default: m.MathSprint}))),
  'number-guess': lazy(() => import('./NumberGuess').then((m) => ({default: m.NumberGuess}))),
  'color-match': lazy(() => import('./ColorMatch').then((m) => ({default: m.ColorMatch}))),
  'connect-four': lazy(() => import('./ConnectFour').then((m) => ({default: m.ConnectFour}))),
};
