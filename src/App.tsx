import {Footer} from './components/Footer';
import {Header} from './components/Header';
import {PlayerStatsProvider} from './hooks/usePlayerStats';
import {RouterProvider, useRouter} from './hooks/useRouter';
import {ThemeProvider} from './hooks/useTheme';
import {About} from './pages/About';
import {AllGames} from './pages/AllGames';
import {Categories} from './pages/Categories';
import {Contact} from './pages/Contact';
import {DailyChallenge} from './pages/DailyChallenge';
import {GamePage} from './pages/GamePage';
import {Home} from './pages/Home';
import {Leaderboard} from './pages/Leaderboard';
import {NotFound} from './pages/NotFound';
import {Privacy} from './pages/Privacy';
import {Terms} from './pages/Terms';

function AppRoutes() {
  const {pathname} = useRouter();
  const cleanPath = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;

  if (cleanPath === '/') return <Home />;
  if (cleanPath === '/games') return <AllGames />;
  if (cleanPath === '/categories') return <Categories />;
  if (cleanPath === '/daily-challenge') return <DailyChallenge />;
  if (cleanPath === '/leaderboard') return <Leaderboard />;
  if (cleanPath === '/about') return <About />;
  if (cleanPath === '/contact') return <Contact />;
  if (cleanPath === '/privacy') return <Privacy />;
  if (cleanPath === '/terms') return <Terms />;

  if (cleanPath.startsWith('/games/')) {
    const slug = cleanPath.slice('/games/'.length);
    return <GamePage slug={slug} />;
  }

  return <NotFound />;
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
