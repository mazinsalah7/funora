export const SITE_CONFIG = {
  brandName: 'FUNORA',
  tagline: 'Play More. Think Faster. Have Fun.',
  defaultTitle: 'FUNORA – Play More. Think Faster. Have Fun.',
  defaultDescription:
    'Play 15 free browser mini-games on FUNORA. Challenge your brain with puzzles, word games, arcade classics, and daily challenges on mobile or desktop.',
  // Configurable canonical base URL for SEO & social sharing
  siteUrl: typeof window !== 'undefined' ? window.location.origin : 'https://funora.pages.dev',
  contactEmail: 'hello@funora.example',
  heroImage: '/src/assets/images/funora_hero_games_1797173500314.jpg',
  dailyImage: '/src/assets/images/funora_daily_challenge_1797173500207.jpg',
} as const;
