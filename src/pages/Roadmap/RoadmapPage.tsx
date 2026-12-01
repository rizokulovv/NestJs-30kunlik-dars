import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, LockOpen, Sparkles, ArrowRight, Clock } from 'lucide-react';
import { allDays, weeksMeta } from '../../data/curriculum';
import { useProgress } from '../../context/ProgressContext';
import { ProgressBar } from '../../components/progress/ProgressBar';
import { TerminalChrome } from '../../components/layout/TerminalChrome';

export const RoadmapPage: React.FC = () => {
  const { progress, currentRecommendedDay } = useProgress();
  const [filter, setFilter] = useState<'all' | 'done' | 'todo'>('all');

  return (
    <div className="mx-auto max-w-6xl space-y-10 pb-12">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="font-mono text-xs font-semibold text-emerald-600 dark:text-emerald-400">
            $ tree ./curriculum --days=30
          </span>
          <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-emerald-50 sm:text-3xl">
            30 Kunlik O‘quv Xaritasi (Roadmap)
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Istalgan kunga kirishingiz mumkin, ammo ketma-ketlikda o‘rganish tavsiya etiladi.
          </p>
        </div>

        <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1 font-mono dark:border-emerald-500/25 dark:bg-[#070b08]">
          {[
            { id: 'all', label: 'Barchasi' },
            { id: 'done', label: 'Bajarilgan' },
            { id: 'todo', label: 'Qolganlar' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id as 'all' | 'done' | 'todo')}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                filter === tab.id
                  ? 'bg-emerald-600 text-white dark:bg-emerald-500/20 dark:text-emerald-300'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-emerald-300'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {weeksMeta.map((week) => {
        const weekDays = allDays.filter((d) => week.days.includes(d.dayNumber));
        const completedInWeek = weekDays.filter((d) =>
          progress.completedDays.includes(d.dayNumber)
        ).length;

        const filteredDays = weekDays.filter((d) => {
          const isDone = progress.completedDays.includes(d.dayNumber);
          if (filter === 'done') return isDone;
          if (filter === 'todo') return !isDone;
          return true;
        });

        return (
          <section key={week.week} className="terminal-card overflow-hidden">
            <TerminalChrome
              title={`~/roadmap/week-0${week.week}`}
              rightSlot={
                <span className="font-mono text-[11px] text-slate-500 dark:text-emerald-400/80">
                  {completedInWeek}/{weekDays.length} kun
                </span>
              }
            />

            <div className="p-6">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4 dark:border-emerald-500/15">
                <div>
                  <h2 className="text-xl font-bold text-slate-900 dark:text-emerald-50">{week.title}</h2>
                  <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-300">
                    {week.description}
                  </p>
                </div>
                <div className="w-full sm:w-48">
                  <ProgressBar
                    value={completedInWeek}
                    max={weekDays.length}
                    label={`${completedInWeek}/${weekDays.length} kun`}
                    size="sm"
                  />
                </div>
              </div>

              {filteredDays.length === 0 ? (
                <p className="py-6 text-center font-mono text-sm text-slate-500 dark:text-emerald-400/70">
                  [INFO] Ushbu filtr bo‘yicha darslar mavjud emas.
                </p>
              ) : (
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {filteredDays.map((day) => {
                    const isDone = progress.completedDays.includes(day.dayNumber);
                    const isCurrent = day.dayNumber === currentRecommendedDay;
                    const quizRes = progress.quizResults[day.dayNumber];

                    return (
                      <Link
                        key={day.dayNumber}
                        to={`/days/${day.dayNumber}`}
                        className={`group flex flex-col justify-between rounded-xl border p-4 transition ${
                          isCurrent
                            ? 'border-emerald-500 bg-emerald-50/40 ring-1 ring-emerald-500/30 dark:border-emerald-400/70 dark:bg-emerald-500/10 dark:shadow-[0_0_24px_-10px_rgba(16,185,129,0.55)]'
                            : isDone
                              ? 'border-emerald-200 bg-emerald-50/30 hover:border-emerald-300 dark:border-emerald-500/30 dark:bg-[#0b120d]'
                              : 'border-slate-200 bg-slate-50/50 hover:border-slate-300 dark:border-emerald-500/15 dark:bg-[#0b120d]/80 dark:hover:border-emerald-400/40'
                        }`}
                      >
                        <div>
                          <div className="mb-2.5 flex items-center justify-between gap-2">
                            <span className="rounded-md border border-slate-200 bg-white px-2 py-0.5 font-mono text-xs font-bold text-slate-800 dark:border-emerald-500/30 dark:bg-[#060a07] dark:text-emerald-300">
                              DAY-{String(day.dayNumber).padStart(2, '0')}
                            </span>
                            {isDone ? (
                              <span className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                                <CheckCircle2 className="h-4 w-4" />
                                [OK]
                              </span>
                            ) : isCurrent ? (
                              <span className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-emerald-600 dark:text-emerald-300">
                                <Sparkles className="h-3.5 w-3.5" />
                                NEXT
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 font-mono text-xs font-medium text-slate-400 dark:text-slate-500">
                                <LockOpen className="h-3.5 w-3.5" />
                                OPEN
                              </span>
                            )}
                          </div>

                          <h3 className="text-sm font-bold text-slate-900 group-hover:text-emerald-600 dark:text-emerald-50 dark:group-hover:text-emerald-300">
                            {day.title}
                          </h3>
                          <p className="mt-1 line-clamp-2 text-xs text-slate-600 dark:text-slate-400">
                            {day.subtitle}
                          </p>
                        </div>

                        <div className="mt-4 flex items-center justify-between border-t border-slate-200/70 pt-3 font-mono text-[11px] text-slate-500 dark:border-emerald-500/15 dark:text-slate-400">
                          <span className="inline-flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {day.estimatedTime}
                          </span>
                          {quizRes ? (
                            <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                              Quiz: {quizRes.score}/{quizRes.total}
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 font-medium group-hover:text-emerald-600 dark:group-hover:text-emerald-300">
                              open <ArrowRight className="h-3 w-3" />
                            </span>
                          )}
                        </div>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          </section>
        );
      })}
    </div>
  );
};
