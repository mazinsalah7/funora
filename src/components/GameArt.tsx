import {GameSlug} from '../types/game';

interface GameArtProps {
  slug: GameSlug;
  className?: string;
}

export function GameArt({slug, className = 'w-12 h-12'}: GameArtProps) {
  switch (slug) {
    case 'tic-tac-toe':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect width="64" height="64" rx="14" className="fill-[#7657F6]/12 dark:fill-[#7657F6]/20" />
          <path d="M24 14V50M40 14V50M14 24H50M14 40H50" stroke="#7657F6" strokeWidth="2.5" strokeLinecap="round" strokeOpacity="0.45" />
          <path d="M16 16L22 22M22 16L16 22" stroke="#7657F6" strokeWidth="3" strokeLinecap="round" />
          <circle cx="32" cy="32" r="4.5" stroke="#20C9A6" strokeWidth="3" />
          <path d="M42 42L48 48M48 42L42 48" stroke="#7657F6" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'rock-paper-scissors':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect width="64" height="64" rx="14" className="fill-[#FFB84D]/15 dark:fill-[#FFB84D]/20" />
          <circle cx="22" cy="24" r="7" fill="#FFB84D" />
          <rect x="34" y="16" width="14" height="16" rx="3" fill="#7657F6" />
          <path d="M26 46L34 34L42 46" stroke="#20C9A6" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'memory-match':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect width="64" height="64" rx="14" className="fill-[#20C9A6]/12 dark:fill-[#20C9A6]/20" />
          <rect x="13" y="14" width="16" height="20" rx="4" fill="#7657F6" />
          <rect x="35" y="14" width="16" height="20" rx="4" fill="#20C9A6" />
          <rect x="13" y="38" width="16" height="12" rx="3" fill="#20C9A6" fillOpacity="0.45" />
          <rect x="35" y="38" width="16" height="12" rx="3" fill="#FFB84D" />
          <circle cx="21" cy="24" r="3.5" fill="#FFFFFF" />
          <circle cx="43" cy="24" r="3.5" fill="#FFFFFF" />
        </svg>
      );
    case '2048':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect width="64" height="64" rx="14" className="fill-[#FFB84D]/15 dark:fill-[#FFB84D]/20" />
          <rect x="12" y="12" width="18" height="18" rx="4" fill="#FFB84D" />
          <rect x="34" y="12" width="18" height="18" rx="4" fill="#7657F6" />
          <rect x="12" y="34" width="18" height="18" rx="4" fill="#20C9A6" />
          <rect x="34" y="34" width="18" height="18" rx="4" fill="#FFB84D" fillOpacity="0.4" />
          <text x="21" y="25" textAnchor="middle" fill="#202033" fontSize="11" fontWeight="800" fontFamily="sans-serif">2</text>
          <text x="43" y="25" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="800" fontFamily="sans-serif">8</text>
          <text x="21" y="47" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="800" fontFamily="sans-serif">4</text>
        </svg>
      );
    case 'snake':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect width="64" height="64" rx="14" className="fill-[#20C9A6]/12 dark:fill-[#20C9A6]/20" />
          <path d="M16 44H32V28H46" stroke="#20C9A6" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="46" cy="28" r="2" fill="#11111B" />
          <circle cx="20" cy="20" r="5" fill="#FFB84D" />
        </svg>
      );
    case 'minesweeper':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect width="64" height="64" rx="14" className="fill-[#7657F6]/12 dark:fill-[#7657F6]/20" />
          <circle cx="32" cy="34" r="10" fill="#202033" className="dark:fill-slate-200" />
          <path d="M32 18V50M16 34H48M21 23L43 45M43 23L21 45" stroke="#7657F6" strokeWidth="3" strokeLinecap="round" />
          <circle cx="29" cy="31" r="2.5" fill="#FFFFFF" />
        </svg>
      );
    case 'word-guess':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect width="64" height="64" rx="14" className="fill-[#7657F6]/12 dark:fill-[#7657F6]/20" />
          <rect x="11" y="16" width="12" height="14" rx="3" fill="#20C9A6" />
          <rect x="26" y="16" width="12" height="14" rx="3" fill="#FFB84D" />
          <rect x="41" y="16" width="12" height="14" rx="3" fill="#7657F6" />
          <rect x="11" y="34" width="12" height="14" rx="3" fill="#20C9A6" />
          <rect x="26" y="34" width="12" height="14" rx="3" fill="#20C9A6" />
          <rect x="41" y="34" width="12" height="14" rx="3" fill="#20C9A6" />
        </svg>
      );
    case 'hangman':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect width="64" height="64" rx="14" className="fill-[#7657F6]/12 dark:fill-[#7657F6]/20" />
          <path d="M16 48H48M22 48V16H38V22" stroke="#7657F6" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="38" cy="27" r="5" stroke="#FFB84D" strokeWidth="3" />
          <path d="M38 32V41" stroke="#20C9A6" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'simon-says':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect width="64" height="64" rx="14" className="fill-[#FFB84D]/15 dark:fill-[#FFB84D]/20" />
          <path d="M32 14A18 18 0 0 0 14 32H26A6 6 0 0 1 32 26V14Z" fill="#20C9A6" />
          <path d="M32 14A18 18 0 0 1 50 32H38A6 6 0 0 0 32 26V14Z" fill="#EF4444" />
          <path d="M14 32A18 18 0 0 0 32 50V38A6 6 0 0 1 26 32H14Z" fill="#FFB84D" />
          <path d="M50 32A18 18 0 0 1 32 50V38A6 6 0 0 0 38 32H50Z" fill="#7657F6" />
        </svg>
      );
    case 'reaction-time':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect width="64" height="64" rx="14" className="fill-[#20C9A6]/12 dark:fill-[#20C9A6]/20" />
          <path d="M35 13L20 34H32L29 51L44 30H32L35 13Z" fill="#20C9A6" stroke="#7657F6" strokeWidth="2" strokeLinejoin="round" />
        </svg>
      );
    case 'typing-test':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect width="64" height="64" rx="14" className="fill-[#7657F6]/12 dark:fill-[#7657F6]/20" />
          <rect x="11" y="20" width="42" height="24" rx="5" stroke="#7657F6" strokeWidth="2.5" />
          <path d="M17 27H22M26 27H31M35 27H40M44 27H47M21 37H43" stroke="#20C9A6" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'math-sprint':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect width="64" height="64" rx="14" className="fill-[#20C9A6]/12 dark:fill-[#20C9A6]/20" />
          <path d="M21 16V26M16 21H26" stroke="#7657F6" strokeWidth="3" strokeLinecap="round" />
          <path d="M38 21H48" stroke="#FFB84D" strokeWidth="3" strokeLinecap="round" />
          <path d="M17 39L25 47M25 39L17 47" stroke="#20C9A6" strokeWidth="3" strokeLinecap="round" />
          <path d="M38 43H48" stroke="#7657F6" strokeWidth="3" strokeLinecap="round" />
          <circle cx="43" cy="38" r="1.8" fill="#7657F6" />
          <circle cx="43" cy="48" r="1.8" fill="#7657F6" />
        </svg>
      );
    case 'number-guess':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect width="64" height="64" rx="14" className="fill-[#20C9A6]/12 dark:fill-[#20C9A6]/20" />
          <circle cx="32" cy="32" r="16" stroke="#7657F6" strokeWidth="2.8" />
          <text x="32" y="38" textAnchor="middle" fill="#20C9A6" fontSize="20" fontWeight="800" fontFamily="sans-serif">?</text>
        </svg>
      );
    case 'color-match':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect width="64" height="64" rx="14" className="fill-[#7657F6]/12 dark:fill-[#7657F6]/20" />
          <circle cx="25" cy="28" r="10" fill="#7657F6" fillOpacity="0.85" />
          <circle cx="39" cy="28" r="10" fill="#20C9A6" fillOpacity="0.85" />
          <circle cx="32" cy="39" r="10" fill="#FFB84D" fillOpacity="0.85" />
        </svg>
      );
    case 'connect-four':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect width="64" height="64" rx="14" className="fill-[#FFB84D]/15 dark:fill-[#FFB84D]/20" />
          <rect x="13" y="16" width="38" height="32" rx="6" fill="#7657F6" />
          <circle cx="22" cy="25" r="4" fill="#FFB84D" />
          <circle cx="32" cy="25" r="4" fill="#FFFFFF" />
          <circle cx="42" cy="25" r="4" fill="#20C9A6" />
          <circle cx="22" cy="37" r="4" fill="#FFB84D" />
          <circle cx="32" cy="37" r="4" fill="#FFB84D" />
          <circle cx="42" cy="37" r="4" fill="#20C9A6" />
        </svg>
      );
  }
}
