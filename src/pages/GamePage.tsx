import {Suspense} from 'react';
import {getGameBySlug} from '../data/games';
import {GAME_COMPONENTS} from '../games/registry';
import {useSEO} from '../hooks/useSEO';
import {NotFound} from './NotFound';

export function GamePage({slug}: {slug: string}) {
  const game = getGameBySlug(slug);

  useSEO({
    title: game ? game.seoTitle : 'Game Not Found | FUNORA',
    description: game
      ? game.seoDescription
      : 'The requested mini-game could not be found on FUNORA.',
    path: game ? `/games/${game.slug}` : `/games/${slug}`,
    jsonLd: game
      ? {
          '@context': 'https://schema.org',
          '@type': 'VideoGame',
          name: game.name,
          description: game.seoDescription,
          genre: game.category,
          playMode: 'SinglePlayer',
          applicationCategory: 'Game',
          operatingSystem: 'Any',
          offers: {'@type': 'Offer', price: '0', priceCurrency: 'USD'},
        }
      : undefined,
  });

  if (!game) {
    return <NotFound />;
  }

  const GameComponent = GAME_COMPONENTS[game.slug];

  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-5xl px-4 sm:px-6 py-16 text-center text-sm font-medium text-slate-500 dark:text-slate-400">
          Loading {game.name}...
        </div>
      }
    >
      <GameComponent />
    </Suspense>
  );
}
