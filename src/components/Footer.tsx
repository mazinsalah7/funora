import {SITE_CONFIG} from '../config/site';
import {Link} from '../hooks/useRouter';
import {AdSlot} from './AdSlot';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-16 border-t border-slate-200/80 dark:border-slate-800 bg-white dark:bg-[#141420]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 pt-8 pb-10">
        <AdSlot placement="footer-banner" className="mt-0 mb-8" />

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 py-4">
          <div className="md:col-span-2">
            <Link
              to="/"
              className="inline-flex items-center gap-2.5 text-xl font-extrabold tracking-tight text-[#202033] dark:text-white"
            >
              <svg viewBox="0 0 32 32" className="w-7 h-7" aria-hidden="true">
                <rect width="32" height="32" rx="8" fill="#7657F6" />
                <rect x="7" y="7" width="8" height="8" rx="2" fill="#FFFFFF" />
                <rect x="17" y="7" width="8" height="8" rx="2" fill="#20C9A6" />
                <rect x="7" y="17" width="8" height="8" rx="2" fill="#FFB84D" />
                <circle cx="21" cy="21" r="4" fill="#FFFFFF" />
              </svg>
              <span>{SITE_CONFIG.brandName}</span>
            </Link>
            <p className="mt-2.5 text-sm font-medium text-[#6242E8] dark:text-[#A18CFF]">
              {SITE_CONFIG.tagline}
            </p>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Free, lightweight browser mini-games built for instant play on phones, tablets, and desktops with local score tracking.
            </p>
          </div>

          <div>
            <h2 className="text-sm font-bold text-[#202033] dark:text-white mb-3">
              Play & Explore
            </h2>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
              <li>
                <Link to="/" className="hover:text-[#6242E8] dark:hover:text-[#A18CFF] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/games" className="hover:text-[#6242E8] dark:hover:text-[#A18CFF] transition-colors">
                  All 15 Games
                </Link>
              </li>
              <li>
                <Link to="/categories" className="hover:text-[#6242E8] dark:hover:text-[#A18CFF] transition-colors">
                  Game Categories
                </Link>
              </li>
              <li>
                <Link to="/daily-challenge" className="hover:text-[#6242E8] dark:hover:text-[#A18CFF] transition-colors">
                  Daily Challenge
                </Link>
              </li>
              <li>
                <Link to="/leaderboard" className="hover:text-[#6242E8] dark:hover:text-[#A18CFF] transition-colors">
                  Local Leaderboard
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-bold text-[#202033] dark:text-white mb-3">
              Information
            </h2>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
              <li>
                <Link to="/about" className="hover:text-[#6242E8] dark:hover:text-[#A18CFF] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#6242E8] dark:hover:text-[#A18CFF] transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="hover:text-[#6242E8] dark:hover:text-[#A18CFF] transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-[#6242E8] dark:hover:text-[#A18CFF] transition-colors">
                  Terms of Use
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-200/80 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-600 dark:text-slate-400">
          <p>© {year} FUNORA. All rights reserved.</p>
          <p>Scores & preferences are saved locally in your browser.</p>
        </div>
      </div>
    </footer>
  );
}
