import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Menu,
  Search,
  Sun,
  Moon,
  Flame,
  Terminal,
  LayoutDashboard,
  Map,
  Award,
  FolderGit2,
  Home,
} from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useProgress } from '../../context/ProgressContext';

interface HeaderProps {
  onToggleSidebar: () => void;
  onOpenSearch: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onToggleSidebar, onOpenSearch }) => {
  const { theme, toggleTheme } = useTheme();
  const { progress } = useProgress();
  const location = useLocation();

  const navLinks = [
    { to: '/', label: 'Bosh sahifa', icon: Home },
    { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/roadmap', label: 'Roadmap', icon: Map },
    { to: '/assessments', label: 'Imtihonlar', icon: Award },
    { to: '/final-project', label: 'Yakuniy', icon: FolderGit2 },
  ];

  const desktopNavLinks = navLinks.slice(1);
  const completedCount = progress.completedDays.length;

  const isLinkActive = (to: string) =>
    to === '/' ? location.pathname === '/' : location.pathname.startsWith(to);

  return (
    <>
      {/* ── TOP HEADER ── */}
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur-md dark:border-emerald-500/20 dark:bg-[#060a07]/90">
        <div className="mx-auto flex h-16 max-w-[1600px] items-center justify-between gap-4 px-4 sm:px-6">
          {/* Left: Sidebar toggle (mobile only) + Brand */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onToggleSidebar}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:bg-slate-100 dark:border-emerald-500/25 dark:bg-[#0b120d] dark:text-emerald-400 dark:hover:border-emerald-400/50 dark:hover:bg-emerald-500/10 lg:hidden"
              aria-label="Darslar menyusini ochish"
            >
              <Menu className="h-5 w-5" />
            </button>

            <Link to="/" className="group flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-500/40 bg-emerald-600 text-white shadow-sm transition group-hover:shadow-[0_0_16px_rgba(16,185,129,0.45)] dark:bg-emerald-500/15 dark:text-emerald-400">
                <Terminal className="h-5 w-5" />
              </div>
              <div className="hidden sm:block">
                <span className="block font-mono text-sm font-bold tracking-tight text-slate-900 dark:text-emerald-200">
                  NestJS Darsliklari
                </span>
                <span className="block font-mono text-[11px] font-medium text-slate-500 dark:text-emerald-500/75">
                  ~/nestjs-learning@30-days
                </span>
              </div>
            </Link>
          </div>

          {/* Center: Desktop Navigation */}
          <nav className="hidden items-center gap-1 md:flex">
            {desktopNavLinks.map((item) => {
              const Icon = item.icon;
              const active = isLinkActive(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-xs font-medium transition ${
                    active
                      ? 'border-emerald-500/40 bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300 dark:shadow-[0_0_16px_-6px_rgba(16,185,129,0.5)]'
                      : 'border-transparent text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:border-emerald-500/20 dark:hover:bg-emerald-500/5 dark:hover:text-emerald-300'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right: Search, Streak, Progress pill, Theme toggle */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenSearch}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 font-mono text-xs font-medium text-slate-500 transition hover:border-slate-300 hover:bg-slate-100 dark:border-emerald-500/25 dark:bg-[#0b120d] dark:text-emerald-400/80 dark:hover:border-emerald-400/50 dark:hover:text-emerald-300"
              aria-label="Qidirish"
            >
              <Search className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">grep...</span>
              <kbd className="hidden rounded border border-slate-300 bg-white px-1.5 py-0.5 text-[10px] font-semibold text-slate-500 dark:border-emerald-500/30 dark:bg-[#060a07] dark:text-emerald-400 sm:inline">
                ⌘K
              </kbd>
            </button>

            <div
              title="O'qish seriyasi (Streak)"
              className="hidden items-center gap-1 rounded-lg border border-amber-200 bg-amber-50 px-2.5 py-1.5 font-mono text-xs font-semibold text-amber-700 dark:border-amber-500/30 dark:bg-amber-950/30 dark:text-amber-300 sm:inline-flex"
            >
              <Flame className="h-3.5 w-3.5" />
              <span>{progress.streak}d</span>
            </div>

            <Link
              to="/dashboard"
              title={`${completedCount} / 30 kun bajarildi`}
              className="hidden items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 font-mono text-xs font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-emerald-500/25 dark:bg-[#0b120d] dark:text-emerald-300 dark:hover:border-emerald-400/50 sm:inline-flex"
            >
              <span>{completedCount}/30</span>
            </Link>

            <button
              type="button"
              onClick={toggleTheme}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:bg-slate-100 dark:border-emerald-500/25 dark:bg-[#0b120d] dark:text-emerald-400 dark:hover:border-emerald-400/50 dark:hover:bg-emerald-500/10"
              aria-label="Mavzuni almashtirish"
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* ── MOBILE BOTTOM NAVIGATION BAR ── */}
      <nav
        aria-label="Asosiy navigatsiya"
        className="fixed bottom-0 left-0 right-0 z-40 border-t border-slate-200 bg-white/95 backdrop-blur-md dark:border-emerald-500/20 dark:bg-[#060a07]/95 md:hidden"
      >
        <div className="mx-auto flex h-16 max-w-lg items-center justify-around px-2">
          {navLinks.map((item) => {
            const Icon = item.icon;
            const active = isLinkActive(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`flex flex-1 flex-col items-center justify-center gap-0.5 rounded-xl py-2 font-mono text-[10px] font-semibold transition ${
                  active
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : 'text-slate-500 hover:text-slate-800 dark:text-slate-500 dark:hover:text-emerald-300'
                }`}
              >
                <Icon className={`h-5 w-5 ${active ? 'stroke-[2.5]' : ''}`} />
                <span className="truncate">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
};
