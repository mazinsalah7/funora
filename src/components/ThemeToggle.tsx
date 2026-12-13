import {Moon, Sun} from 'lucide-react';
import {useTheme} from '../hooks/useTheme';

export function ThemeToggle() {
  const {theme, toggleTheme} = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Light mode' : 'Dark mode'}
      className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-[#1A1A28] text-slate-700 dark:text-slate-200 hover:border-[#7657F6]/50 hover:text-[#7657F6] dark:hover:text-[#A18CFF] transition-colors cursor-pointer shrink-0"
    >
      {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
    </button>
  );
}
