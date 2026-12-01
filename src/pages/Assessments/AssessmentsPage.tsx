import React from 'react';
import { Link } from 'react-router-dom';
import { Award, ArrowRight, CheckCircle2, Clock, HelpCircle } from 'lucide-react';
import { allDays } from '../../data/curriculum';
import { useProgress } from '../../context/ProgressContext';
import { TerminalChrome } from '../../components/layout/TerminalChrome';

export const AssessmentsPage: React.FC = () => {
  const { progress } = useProgress();
  const assessmentDayNumbers = [7, 14, 21, 30];
  const assessmentDays = allDays.filter((d) => assessmentDayNumbers.includes(d.dayNumber));

  return (
    <div className="mx-auto max-w-5xl space-y-8 pb-12">
      <div>
        <span className="font-mono text-xs font-semibold text-emerald-600 dark:text-emerald-400">
          $ nest test --all-checkpoints
        </span>
        <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-emerald-50 sm:text-3xl">
          Haftalik Nazoratlar va Yakuniy Imtihon
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Har bir hafta yakunida 20 ta savollik nazorat testi va 30-kunda 30 ta savollik Yakuniy Imtihon.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {assessmentDays.map((day) => {
          const result = progress.quizResults[day.dayNumber];
          const percent = result ? Math.round((result.score / result.total) * 100) : null;
          const isFinal = day.dayNumber === 30;

          return (
            <div
              key={day.dayNumber}
              className={`terminal-card flex flex-col justify-between overflow-hidden ${
                isFinal
                  ? 'dark:border-emerald-400/50 dark:shadow-[0_0_40px_-15px_rgba(16,185,129,0.35)]'
                  : ''
              }`}
            >
              <TerminalChrome
                title={isFinal ? '~/exams/final-assessment.spec' : `~/exams/week-0${day.week}.spec`}
                active={!result}
                rightSlot={
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-500 dark:text-emerald-400/75">
                    <Clock className="h-3 w-3" />
                    {day.estimatedTime}
                  </span>
                }
              />

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="mb-3 flex items-center justify-between">
                    <span className="rounded-lg border border-emerald-500/40 bg-emerald-600 px-2.5 py-1 font-mono text-xs font-bold text-white dark:bg-emerald-500/20 dark:text-emerald-300">
                      {isFinal ? 'YAKUNIY IMTIHON' : `${day.week}-HAFTA NAZORATI`}
                    </span>
                  </div>

                  <h2 className="text-lg font-bold text-slate-900 dark:text-emerald-50">
                    {day.dayNumber}-kun: {day.title}
                  </h2>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{day.subtitle}</p>

                  <div className="mt-4 flex flex-wrap items-center gap-3 font-mono text-xs">
                    <span className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-slate-100 px-2.5 py-1 font-semibold text-slate-700 dark:border-emerald-500/20 dark:bg-[#0b120d] dark:text-emerald-300">
                      <HelpCircle className="h-3.5 w-3.5 text-emerald-500" />
                      {day.quiz.length} ta savol
                    </span>

                    {result ? (
                      <span className="inline-flex items-center gap-1 rounded-md border border-emerald-200 bg-emerald-50 px-2.5 py-1 font-semibold text-emerald-800 dark:border-emerald-500/35 dark:bg-emerald-500/15 dark:text-emerald-300">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        [OK] {result.score}/{result.total} ({percent}%)
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-md border border-amber-200 bg-amber-50 px-2.5 py-1 font-semibold text-amber-800 dark:border-amber-500/30 dark:bg-amber-950/35 dark:text-amber-300">
                        <Award className="h-3.5 w-3.5" />
                        [PENDING]
                      </span>
                    )}
                  </div>
                </div>

                <div className="mt-6 border-t border-slate-200/70 pt-4 dark:border-emerald-500/15">
                  <Link
                    to={`/days/${day.dayNumber}`}
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-900 bg-slate-900 px-4 py-2 font-mono text-xs font-semibold text-white transition hover:bg-slate-800 dark:border-emerald-400/50 dark:bg-emerald-500/20 dark:text-emerald-200 dark:hover:bg-emerald-500/30"
                  >
                    <span>
                      {result ? '$ review --exam' : `$ run-exam --day=${day.dayNumber}`}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
