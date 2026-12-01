import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BookCheck,
  Calendar,
  CheckCircle2,
  ClipboardCheck,
  Flame,
  RotateCcw,
} from 'lucide-react';
import { useProgress } from '../../context/ProgressContext';
import { allDays, weeksMeta } from '../../data/curriculum';
import { ProgressBar } from '../../components/progress/ProgressBar';
import { TerminalChrome } from '../../components/layout/TerminalChrome';

export const DashboardPage: React.FC = () => {
  const { progress, currentRecommendedDay, resetAllProgress } = useProgress();
  const [confirmReset, setConfirmReset] = useState(false);

  const completedDaysCount = progress.completedDays.length;
  const remainingDaysCount = 30 - completedDaysCount;
  const completedHomeworkCount = progress.completedHomework.length;

  const quizEntries = Object.values(progress.quizResults);
  const averageQuizScore =
    quizEntries.length > 0
      ? Math.round(
          quizEntries.reduce((sum, r) => sum + (r.score / r.total) * 100, 0) /
            quizEntries.length
        )
      : 0;

  const currentDayData = allDays.find((d) => d.dayNumber === currentRecommendedDay);

  return (
    <div className="mx-auto max-w-6xl space-y-8 pb-12">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="font-mono text-xs font-semibold text-emerald-600 dark:text-emerald-400">
            $ nestjs status --analytics
          </span>
          <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-emerald-50 sm:text-3xl">
            O‘quvchi Dashboardi
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            30 kunlik NestJS o‘zlashtirish ko‘rsatkichlaringiz va natijalaringiz.
          </p>
        </div>

        <Link
          to={`/days/${currentRecommendedDay}`}
          className="inline-flex items-center gap-2 rounded-xl border border-emerald-600 bg-emerald-600 px-5 py-2.5 font-mono text-xs font-semibold text-white shadow-sm transition hover:bg-emerald-700 dark:border-emerald-400/50 dark:bg-emerald-500/20 dark:text-emerald-200 dark:hover:bg-emerald-500/30"
        >
          <span>$ continue --day={currentRecommendedDay}</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {/* Stat Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="terminal-card p-5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-emerald-400/75">
              [01] Darslar
            </span>
            <BookCheck className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
          </div>
          <div className="mt-3 font-mono text-3xl font-extrabold text-slate-900 dark:text-emerald-100">
            {completedDaysCount}{' '}
            <span className="text-base font-medium text-slate-400 dark:text-emerald-500/60">/ 30</span>
          </div>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Qolgan kunlar: {remainingDaysCount} ta
          </p>
        </div>

        <div className="terminal-card p-5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-emerald-400/75">
              [02] Vazifalar
            </span>
            <ClipboardCheck className="h-5 w-5 text-sky-600 dark:text-sky-400" />
          </div>
          <div className="mt-3 font-mono text-3xl font-extrabold text-slate-900 dark:text-emerald-100">
            {completedHomeworkCount}{' '}
            <span className="text-base font-medium text-slate-400 dark:text-emerald-500/60">/ 30</span>
          </div>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Bajarilgan amaliy topshiriqlar
          </p>
        </div>

        <div className="terminal-card p-5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-emerald-400/75">
              [03] Testlar
            </span>
            <Award className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
          </div>
          <div className="mt-3 font-mono text-3xl font-extrabold text-slate-900 dark:text-emerald-100">
            {averageQuizScore}%
          </div>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Topshirilgan testlar: {quizEntries.length} ta
          </p>
        </div>

        <div className="terminal-card p-5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-emerald-400/75">
              [04] Streak
            </span>
            <Flame className="h-5 w-5 text-amber-500 dark:text-amber-400" />
          </div>
          <div className="mt-3 font-mono text-3xl font-extrabold text-slate-900 dark:text-emerald-100">
            {progress.streak}{' '}
            <span className="text-base font-medium text-slate-400 dark:text-emerald-500/60">kun</span>
          </div>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {progress.lastActiveDate
              ? `Oxirgi faollik: ${progress.lastActiveDate}`
              : 'Bugun birinchi darsni boshlang'}
          </p>
        </div>
      </div>

      {/* Overall & Current Day Card */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="terminal-card overflow-hidden lg:col-span-2">
          <TerminalChrome title="~/analytics/weekly-progress" />
          <div className="p-6">
            <h2 className="mb-4 text-lg font-bold text-slate-900 dark:text-emerald-50">
              Haftalar bo‘yicha progress
            </h2>
            <div className="mb-6">
              <ProgressBar
                value={completedDaysCount}
                max={30}
                label="Umumiy 30 kunlik reja"
                size="lg"
              />
            </div>
            <div className="space-y-4">
              {weeksMeta.map((w) => {
                const done = w.days.filter((d) => progress.completedDays.includes(d)).length;
                return (
                  <ProgressBar
                    key={w.week}
                    value={done}
                    max={w.days.length}
                    label={`${w.title} (${done}/${w.days.length})`}
                    size="md"
                    colorClass={
                      done === w.days.length
                        ? 'bg-emerald-500 dark:bg-emerald-300 dark:shadow-[0_0_12px_rgba(110,231,183,0.7)]'
                        : 'bg-emerald-600 dark:bg-emerald-400 dark:shadow-[0_0_10px_rgba(52,211,153,0.45)]'
                    }
                  />
                );
              })}
            </div>
          </div>
        </div>

        <div className="terminal-card flex flex-col justify-between overflow-hidden">
          <TerminalChrome title="~/next-module" active />
          <div className="flex flex-1 flex-col justify-between p-6">
            <div>
              <div className="mb-2 flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                <Calendar className="h-4 w-4" />
                <span>Tavsiya etilgan dars</span>
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-emerald-50">
                {currentRecommendedDay}-kun: {currentDayData?.title}
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                {currentDayData?.subtitle}
              </p>
              <div className="mt-4 flex items-center gap-2 font-mono text-xs text-slate-500 dark:text-emerald-400/80">
                <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                <span>Vaqt: {currentDayData?.estimatedTime}</span>
              </div>
            </div>

            <Link
              to={`/days/${currentRecommendedDay}`}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-emerald-600 bg-emerald-600 px-4 py-2.5 font-mono text-xs font-semibold text-white transition hover:bg-emerald-700 dark:border-emerald-400/50 dark:bg-emerald-500/20 dark:text-emerald-200 dark:hover:bg-emerald-500/30"
            >
              <span>$ open --day={currentRecommendedDay}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Reset Progress */}
      <div className="flex items-center justify-end pt-2">
        {!confirmReset ? (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-slate-500 hover:text-red-500 dark:text-slate-400 dark:hover:text-red-400"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>$ reset --progress</span>
          </button>
        ) : (
          <div className="flex flex-wrap items-center gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-2 font-mono text-xs dark:border-red-500/40 dark:bg-red-950/35">
            <span className="font-medium text-red-800 dark:text-red-300">
              [WARN] Barcha saqlangan natijalar o‘chirilsinmi?
            </span>
            <button
              type="button"
              onClick={() => {
                resetAllProgress();
                setConfirmReset(false);
              }}
              className="rounded-lg bg-red-600 px-3 py-1 font-semibold text-white hover:bg-red-700"
            >
              Ha, o‘chirish
            </button>
            <button
              type="button"
              onClick={() => setConfirmReset(false)}
              className="rounded-lg border border-slate-300 bg-white px-3 py-1 font-semibold text-slate-700 dark:border-emerald-500/25 dark:bg-[#0b120d] dark:text-emerald-300"
            >
              Bekor qilish
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
