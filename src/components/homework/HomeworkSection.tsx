import React from 'react';
import { ClipboardCheck, CheckSquare, Square, CheckCircle2, Target } from 'lucide-react';
import { useProgress } from '../../context/ProgressContext';
import { TerminalChrome } from '../layout/TerminalChrome';
import type { HomeworkAssignment } from '../../types/curriculum';

interface HomeworkSectionProps {
  dayNumber: number;
  homework: HomeworkAssignment;
}

export const HomeworkSection: React.FC<HomeworkSectionProps> = ({ dayNumber, homework }) => {
  const { progress, toggleHomeworkComplete, toggleChecklistItem } = useProgress();
  const isCompleted = progress.completedHomework.includes(dayNumber);
  const checklistState = progress.homeworkChecklist[dayNumber] ?? [];

  const difficultyBadge =
    homework.difficulty === 'Oson'
      ? 'border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-300'
      : homework.difficulty === "O'rta"
        ? 'border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-500/30 dark:bg-amber-950/40 dark:text-amber-300'
        : 'border-rose-200 bg-rose-50 text-rose-800 dark:border-rose-500/30 dark:bg-rose-950/40 dark:text-rose-300';

  return (
    <section id="homework-section" className="terminal-card overflow-hidden">
      <TerminalChrome
        title={`~/homework/day-${String(dayNumber).padStart(2, '0')}.task`}
        active={!isCompleted}
        rightSlot={
          <span className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-semibold ${difficultyBadge}`}>
            {homework.difficulty}
          </span>
        }
      />

      <div className="p-6">
        <div className="mb-5 border-b border-slate-200 pb-4 dark:border-emerald-500/15">
          <div className="flex items-center gap-2">
            <ClipboardCheck className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
            <h2 className="text-xl font-bold text-slate-900 dark:text-emerald-50">
              Uyga vazifa: {homework.title}
            </h2>
          </div>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {homework.description}
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Requirements */}
          <div className="terminal-subcard p-4">
            <h3 className="mb-2.5 font-mono text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-emerald-300">
              [SPEC] Talablar (Requirements)
            </h3>
            <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
              {homework.requirements.map((req, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500 dark:bg-emerald-400" />
                  <span>{req}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Expected Result */}
          <div className="terminal-subcard p-4">
            <h3 className="mb-2.5 flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-emerald-300">
              <Target className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              <span>[OUT] Kutilayotgan natija</span>
            </h3>
            <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {homework.expectedResult}
            </p>
          </div>
        </div>

        {/* Interactive Submission Checklist */}
        <div className="terminal-subcard mt-6 p-4">
          <h3 className="mb-3 font-mono text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-emerald-300">
            $ checklist --verify
          </h3>
          <div className="space-y-2">
            {homework.checklist.map((item, idx) => {
              const checked = Boolean(checklistState[idx]);
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => toggleChecklistItem(dayNumber, idx, homework.checklist.length)}
                  className="flex w-full items-center gap-3 rounded-lg px-2 py-1.5 text-left text-sm transition hover:bg-slate-100 dark:hover:bg-emerald-500/10"
                >
                  {checked ? (
                    <CheckSquare className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  ) : (
                    <Square className="h-4 w-4 shrink-0 text-slate-400 dark:text-emerald-500/40" />
                  )}
                  <span
                    className={
                      checked
                        ? 'text-slate-500 line-through dark:text-emerald-500/50'
                        : 'text-slate-700 dark:text-slate-200'
                    }
                  >
                    {item}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-5 flex items-center justify-end">
          <button
            type="button"
            onClick={() => toggleHomeworkComplete(dayNumber)}
            className={`inline-flex items-center gap-2 rounded-xl border px-5 py-2.5 font-mono text-xs font-semibold transition ${
              isCompleted
                ? 'border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 dark:border-emerald-500/50 dark:bg-emerald-500/15 dark:text-emerald-300'
                : 'border-emerald-600 bg-emerald-600 text-white shadow-sm hover:bg-emerald-700 dark:border-emerald-500/50 dark:bg-emerald-500/20 dark:text-emerald-200 dark:hover:bg-emerald-500/30 dark:shadow-[0_0_20px_-6px_rgba(16,185,129,0.5)]'
            }`}
          >
            <CheckCircle2 className="h-4 w-4" />
            <span>
              {isCompleted
                ? '[OK] Uyga vazifa bajarildi (Bekor qilish)'
                : '$ mark-homework --done'}
            </span>
          </button>
        </div>
      </div>
    </section>
  );
};
