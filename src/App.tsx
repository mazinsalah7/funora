import {Suspense, lazy} from 'react';
import {Footer} from './components/Footer';
import {Header} from './components/Header';
import {PlayerStatsProvider} from './hooks/usePlayerStats';
import {RouterProvider, useRouter} from './hooks/useRouter';
import {ThemeProvider} from './hooks/useTheme';
import {Home} from './pages/Home';

const AllGames = lazy(() => import('./pages/AllGames').then((m) => ({default: m.AllGames})));
const Categories = lazy(() =>
  import('./pages/Categories').then((m) => ({default: m.Categories}))
);
const DailyChallenge = lazy(() =>
  import('./pages/DailyChallenge').then((m) => ({default: m.DailyChallenge}))
);
const GamePage = lazy(() => import('./pages/GamePage').then((m) => ({default: m.GamePage})));
const Leaderboard = lazy(() =>
  import('./pages/Leaderboard').then((m) => ({default: m.Leaderboard}))
);
const About = lazy(() => import('./pages/About').then((m) => ({default: m.About})));
const Contact = lazy(() => import('./pages/Contact').then((m) => ({default: m.Contact})));
const Privacy = lazy(() => import('./pages/Privacy').then((m) => ({default: m.Privacy})));
const Terms = lazy(() => import('./pages/Terms').then((m) => ({default: m.Terms})));
const NotFound = lazy(() => import('./pages/NotFound').then((m) => ({default: m.NotFound})));

function RouteFallback() {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-16 text-center text-sm font-medium text-slate-600 dark:text-slate-300">
      Loading page...
    </div>
  );
}

function AppRoutes() {
  const {pathname} = useRouter();
  const cleanPath = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;

  if (cleanPath === '/') return <Home />;

  return (
    <Suspense fallback={<RouteFallback />}>
      {cleanPath === '/games' ? (
        <AllGames />
      ) : cleanPath === '/categories' ? (
        <Categories />
      ) : cleanPath === '/daily-challenge' ? (
        <DailyChallenge />
      ) : cleanPath === '/leaderboard' ? (
        <Leaderboard />
      ) : cleanPath === '/about' ? (
        <About />
      ) : cleanPath === '/contact' ? (
        <Contact />
      ) : cleanPath === '/privacy' ? (
        <Privacy />
      ) : cleanPath === '/terms' ? (
        <Terms />
      ) : cleanPath.startsWith('/games/') ? (
        <GamePage slug={cleanPath.slice('/games/'.length)} />
      ) : (
        <NotFound />
      )}
    </Suspense>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <PlayerStatsProvider>
        <RouterProvider>
          <div className="min-h-screen flex flex-col bg-[#F7F7FC] dark:bg-[#11111B] text-[#202033] dark:text-[#F4F4FA]">
            <Header />
            <main className="flex-1">
              <AppRoutes />
            </main>
            <Footer />
          </div>
        </RouterProvider>
      </PlayerStatsProvider>
    </ThemeProvider>
  );
}
