import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CheckCircle2, ChevronDown, ChevronRight, X, Circle } from 'lucide-react';
import { weeksMeta } from '../../data/curriculum/weeksMeta';
import { allDays } from '../../data/curriculum';
import { useProgress } from '../../context/ProgressContext';
import { ProgressBar } from '../progress/ProgressBar';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const location = useLocation();
  const { progress } = useProgress();
  const [expandedWeeks, setExpandedWeeks] = useState<Record<number, boolean>>({
    1: true,
    2: true,
    3: true,
    4: true,
  });

  const toggleWeek = (week: number) => {
    setExpandedWeeks((prev) => ({ ...prev, [week]: !prev[week] }));
  };

  /** Inner scrollable content (weeks + days list). */
  const DaysList = () => (
    <div className="flex-1 overflow-y-auto p-3">
      <div className="space-y-3">
        {weeksMeta.map((week) => {
          const isExpanded = expandedWeeks[week.week];
          const weekCompleted = week.days.filter((d) =>
            progress.completedDays.includes(d)
          ).length;

          return (
            <div key={week.week} className="space-y-1">
              <button
                type="button"
                onClick={() => toggleWeek(week.week)}
                className="flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left font-mono text-xs font-bold uppercase tracking-wider text-slate-600 transition hover:bg-slate-100 dark:text-emerald-400/80 dark:hover:bg-emerald-500/10"
              >
                <span className="truncate pr-2">
                  <span className="text-emerald-500/60">$</span> {week.week}-Hafta
                </span>
                <div className="flex shrink-0 items-center gap-1.5">
                  <span className="rounded border border-slate-200 bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold text-slate-700 dark:border-emerald-500/20 dark:bg-[#0b120d] dark:text-emerald-300">
                    {weekCompleted}/{week.days.length}
                  </span>
                  {isExpanded ? (
                    <ChevronDown className="h-3.5 w-3.5" />
                  ) : (
                    <ChevronRight className="h-3.5 w-3.5" />
                  )}
                </div>
              </button>

              {isExpanded && (
                <div className="space-y-0.5 pl-1">
                  {week.days.map((dayNum) => {
                    const day = allDays.find((d) => d.dayNumber === dayNum);
                    if (!day) return null;
                    const isCompleted = progress.completedDays.includes(dayNum);
                    const isActive = location.pathname === `/days/${dayNum}`;

                    return (
                      <Link
                        key={dayNum}
                        to={`/days/${dayNum}`}
                        onClick={onClose}
                        className={`group flex items-center gap-2.5 rounded-lg border px-2.5 py-2 text-xs transition ${
                          isActive
                            ? 'border-emerald-500/40 bg-emerald-50 font-semibold text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300 dark:shadow-[0_0_16px_-8px_rgba(16,185,129,0.6)]'
                            : 'border-transparent text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:border-emerald-500/15 dark:hover:bg-emerald-500/5 dark:hover:text-emerald-200'
                        }`}
                      >
                        {isCompleted ? (
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                        ) : (
                          <Circle
                            className={`h-3.5 w-3.5 shrink-0 ${
                              isActive
                                ? 'text-emerald-500 dark:text-emerald-400'
                                : 'text-slate-300 group-hover:text-slate-400 dark:text-emerald-900 dark:group-hover:text-emerald-600'
                            }`}
                          />
                        )}
                        <span className="truncate">
                          <span className="font-mono text-[11px] opacity-75">
                            {String(dayNum).padStart(2, '0')}.
                          </span>{' '}
                          {day.title}
                        </span>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );

  /** Progress summary pinned at top of sidebar. */
  const ProgressSummary = () => (
    <div className="shrink-0 border-b border-slate-200 p-4 dark:border-emerald-500/20 dark:bg-[#070b08]">
      <div className="mb-2 flex items-center justify-between font-mono text-xs font-semibold text-slate-700 dark:text-emerald-300">
        <span>[SYS] Progress</span>
        <span>{progress.completedDays.length}/30</span>
      </div>
      <ProgressBar
        value={progress.completedDays.length}
        max={30}
        showPercentage={false}
        size="sm"
      />
    </div>
  );

  return (
    <>
      {/* ── DESKTOP SIDEBAR ── */}
      <aside className="hidden w-72 shrink-0 border-r border-slate-200 bg-white dark:border-emerald-500/20 dark:bg-[#060a07] lg:block">
        <div className="sticky top-16 flex h-[calc(100vh-4rem)] flex-col">
          <ProgressSummary />
          <DaysList />
        </div>
      </aside>

      {/* ── MOBILE DRAWER ── */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs"
            onClick={onClose}
          />
          <aside className="relative z-10 flex h-full w-80 max-w-[85vw] flex-col border-r border-emerald-500/25 bg-white shadow-2xl dark:bg-[#060a07]">
            <div className="flex h-14 shrink-0 items-center justify-between border-b border-slate-200 px-4 dark:border-emerald-500/20 dark:bg-[#0b120d]">
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#27c93f]" />
                </div>
                <span className="font-mono text-xs font-bold text-slate-900 dark:text-emerald-300">
                  30-day-modules
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:text-emerald-400/80 dark:hover:bg-emerald-500/10"
                aria-label="Menyuni yopish"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <ProgressSummary />
            <DaysList />
          </aside>
        </div>
      )}
    </>
  );
};
