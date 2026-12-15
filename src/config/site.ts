export const SITE_CONFIG = {
  brandName: 'FUNORA',
  tagline: 'Play More. Think Faster. Have Fun.',
  defaultTitle: 'FUNORA Games - Play 15 Free Online Mini Games | Play More, Think Faster',
  defaultDescription:
    'Play 15 free online games and mini games at FUNORA Games. Enjoy instant FUNORA play with 2048, Memory Match, Reaction Time, Snake, and Word Guess.',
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
