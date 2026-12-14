export const SITE_CONFIG = {
  brandName: 'FUNORA',
  tagline: 'Play More. Think Faster. Have Fun.',
  defaultTitle: 'FUNORA – Play More. Think Faster. Have Fun.',
  defaultDescription:
    'Play 15 free browser mini-games on FUNORA. Challenge your brain with puzzles, word games, arcade classics, and daily challenges on mobile or desktop.',
  // Configurable canonical base URL for SEO & social sharing
  siteUrl:
    typeof window !== 'undefined'
      ? window.location.origin
      : 'https://funora.mazinsalah070.workers.dev',
  contactEmail: 'hello@funora.example',
  heroImage: '/images/hero-800.webp',
  heroSrcSet:
    '/images/hero-480.webp 480w, /images/hero-800.webp 800w, /images/hero-1200.webp 1200w',
  dailyImage: '/images/daily-800.webp',
  dailySrcSet: '/images/daily-480.webp 480w, /images/daily-800.webp 800w',
} as const;
