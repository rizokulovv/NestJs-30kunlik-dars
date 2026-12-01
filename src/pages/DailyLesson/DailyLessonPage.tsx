import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Globe,
  Layers,
  ListChecks,
  Terminal,
} from 'lucide-react';
import { getDayLesson } from '../../data/curriculum';
import { useProgress } from '../../context/ProgressContext';
import { CodeBlock } from '../../components/code-block/CodeBlock';
import { HomeworkSection } from '../../components/homework/HomeworkSection';
import { QuizSection } from '../../components/quiz/QuizSection';
import { TerminalChrome } from '../../components/layout/TerminalChrome';

export const DailyLessonPage: React.FC = () => {
  const { dayNumber } = useParams<{ dayNumber: string }>();
  const dayNum = Number(dayNumber);
  const lesson = getDayLesson(dayNum);

  const { progress, toggleDayComplete, updateReadingProgress } = useProgress();
  const [scrollPercent, setScrollPercent] = useState(0);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setScrollPercent(0);
  }, [dayNum]);

  useEffect(() => {
    if (!lesson) return;
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const percent = docHeight > 0 ? Math.min(100, Math.round((scrollTop / docHeight) * 100)) : 100;
      setScrollPercent(percent);
      updateReadingProgress(dayNum, percent);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [dayNum, lesson, updateReadingProgress]);

  if (!lesson) {
    return (
      <div className="terminal-card mx-auto max-w-2xl overflow-hidden text-center">
        <TerminalChrome title="~/error — 404" />
        <div className="p-8">
          <h1 className="font-mono text-xl font-bold text-slate-900 dark:text-emerald-100">
            [ERR] Dars topilmadi
          </h1>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            Iltimos, 1 dan 30 gacha bo‘lgan kunlardan birini tanlang.
          </p>
          <Link
            to="/roadmap"
            className="mt-5 inline-flex items-center gap-2 rounded-xl border border-emerald-600 bg-emerald-600 px-5 py-2.5 font-mono text-xs font-semibold text-white dark:border-emerald-400/50 dark:bg-emerald-500/20 dark:text-emerald-200"
          >
            $ cd /roadmap
          </Link>
        </div>
      </div>
    );
  }

  const isCompleted = progress.completedDays.includes(dayNum);
  const savedRead = progress.readingProgress[dayNum] ?? 0;
  const activeReadPercent = Math.max(scrollPercent, savedRead);

  const tocItems = [
    { id: 'objectives', label: 'O‘quv maqsadlari' },
    ...lesson.theorySections.map((s) => ({ id: s.id, label: s.title })),
    { id: 'code-examples', label: 'Kod namunalari' },
    { id: 'real-world', label: 'Real-world misollar' },
    { id: 'common-mistakes', label: 'Ko‘p uchraydigan xatolar' },
    { id: 'exercises', label: 'Amaliy mashqlar' },
    { id: 'homework-section', label: 'Uyga vazifa' },
    { id: 'quiz-section', label: 'Bilimni tekshirish (Quiz)' },
    { id: 'summary-section', label: 'Kun xulosasi' },
  ];

  return (
    <div className="mx-auto max-w-6xl pb-16">
      {/* Terminal Reading Telemetry Bar */}
      <div className="sticky top-16 z-30 -mx-4 mb-6 border-b border-slate-200 bg-white/95 px-4 py-2 backdrop-blur-sm dark:border-emerald-500/20 dark:bg-[#060a07]/95 sm:-mx-6 sm:px-6">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 font-mono">
          <div className="flex min-w-0 items-center gap-2 text-xs font-semibold text-slate-600 dark:text-emerald-300">
            <span className="shrink-0 rounded border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-300">
              DAY-{String(lesson.dayNumber).padStart(2, '0')}
            </span>
            <span className="hidden truncate sm:inline">{lesson.title}</span>
          </div>
          <div className="flex shrink-0 items-center gap-3">
            <div className="h-1.5 w-28 overflow-hidden rounded-full border border-slate-200 bg-slate-200 dark:border-emerald-500/20 dark:bg-[#0b120d] sm:w-44">
              <div
                className="h-full rounded-full bg-emerald-600 transition-all duration-150 dark:bg-emerald-400 dark:shadow-[0_0_10px_rgba(52,211,153,0.75)]"
                style={{ width: `${activeReadPercent}%` }}
              />
            </div>
            <span className="text-xs font-semibold tabular-nums text-slate-600 dark:text-emerald-400">
              [{activeReadPercent}%]
            </span>
          </div>
        </div>
      </div>

      <div className="grid gap-8 xl:grid-cols-12">
        {/* Main Lesson Content */}
        <article className="space-y-8 xl:col-span-9">
          {/* Header Card */}
          <header className="terminal-card overflow-hidden">
            <TerminalChrome
              title={`~/curriculum/week-0${lesson.week}/day-${String(lesson.dayNumber).padStart(2, '0')}.md`}
              active={!isCompleted}
              rightSlot={
                isCompleted ? (
                  <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/35 bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-700 dark:text-emerald-300">
                    <CheckCircle2 className="h-3 w-3" />
                    [DONE]
                  </span>
                ) : (
                  <span className="font-mono text-[10px] text-slate-500 dark:text-emerald-400/70">
                    {lesson.estimatedTime}
                  </span>
                )
              }
            />

            <div className="p-6 sm:p-8">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2 font-mono">
                  <span className="rounded-lg border border-emerald-500/40 bg-emerald-600 px-3 py-1 text-xs font-bold text-white dark:bg-emerald-500/20 dark:text-emerald-300">
                    {lesson.dayNumber}-KUN • {lesson.week}-HAFTA
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700 dark:border-emerald-500/20 dark:bg-[#0b120d] dark:text-emerald-300/80">
                    <Clock className="h-3.5 w-3.5" />
                    {lesson.estimatedTime}
                  </span>
                </div>
              </div>

              <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-emerald-50 sm:text-3xl">
                {lesson.title}
              </h1>
              <p className="mt-2 text-base text-slate-600 dark:text-slate-300">{lesson.subtitle}</p>

              {/* Required Previous Knowledge */}
              <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4 text-xs dark:border-emerald-500/15">
                <span className="font-mono font-semibold text-slate-500 dark:text-emerald-400/75">
                  [DEPS]:
                </span>
                {lesson.requiredKnowledge.map((req, idx) => (
                  <span
                    key={idx}
                    className="rounded-md border border-slate-200 bg-slate-100 px-2 py-0.5 font-mono font-medium text-slate-700 dark:border-emerald-500/20 dark:bg-[#0b120d] dark:text-emerald-300"
                  >
                    {req}
                  </span>
                ))}
              </div>
            </div>
          </header>

          {/* Learning Objectives */}
          <section id="objectives" className="terminal-card p-6">
            <div className="mb-3 flex items-center gap-2">
              <ListChecks className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
              <h2 className="text-lg font-bold text-slate-900 dark:text-emerald-50">
                Bugungi dars maqsadlari
              </h2>
            </div>
            <ul className="grid gap-2 sm:grid-cols-2">
              {lesson.learningObjectives.map((obj, idx) => (
                <li
                  key={idx}
                  className="terminal-subcard flex items-start gap-2.5 p-3 text-sm text-slate-700 dark:text-slate-300"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Theory Sections */}
          <div className="space-y-6">
            {lesson.theorySections.map((sec) => (
              <section key={sec.id} id={sec.id} className="terminal-card p-6">
                <div className="mb-4 flex items-center gap-2">
                  <BookOpen className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                  <h2 className="text-xl font-bold text-slate-900 dark:text-emerald-50">{sec.title}</h2>
                </div>

                <div className="space-y-3 text-sm leading-7 text-slate-700 dark:text-slate-300 sm:text-base">
                  {sec.content.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>

                {sec.keyPoints && sec.keyPoints.length > 0 && (
                  <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50/50 p-4 dark:border-emerald-500/25 dark:bg-emerald-500/[0.06]">
                    <h3 className="mb-2 font-mono text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                      [INFO] Muhim eslatmalar
                    </h3>
                    <ul className="space-y-1.5 text-sm text-slate-800 dark:text-slate-200">
                      {sec.keyPoints.map((kp, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500 dark:bg-emerald-400" />
                          <span>{kp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {sec.table && (
                  <div className="mt-5 overflow-x-auto rounded-xl border border-slate-200 dark:border-emerald-500/20">
                    <table className="w-full text-left text-sm">
                      <thead className="bg-slate-50 font-mono text-xs uppercase text-slate-600 dark:bg-[#0b120d] dark:text-emerald-300">
                        <tr>
                          {sec.table.headers.map((h, i) => (
                            <th key={i} className="px-4 py-3 font-semibold">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200 dark:divide-emerald-500/15">
                        {sec.table.rows.map((row, rIdx) => (
                          <tr key={rIdx} className="bg-white dark:bg-[#070b08]">
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className={`px-4 py-3 ${
                                  cIdx === 0
                                    ? 'font-mono font-semibold text-slate-900 dark:text-emerald-200'
                                    : 'text-slate-700 dark:text-slate-300'
                                }`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            ))}
          </div>

          {/* Code Examples */}
          <section id="code-examples" className="space-y-4">
            <div className="flex items-center gap-2">
              <Terminal className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
              <h2 className="text-xl font-bold text-slate-900 dark:text-emerald-50">
                Amaliy kod namunalari va qatorma-qator tahlil
              </h2>
            </div>
            {lesson.codeExamples.map((ex) => (
              <CodeBlock key={ex.id} example={ex} />
            ))}
          </section>

          {/* Real-world Examples */}
          <section id="real-world" className="terminal-card p-6">
            <div className="mb-4 flex items-center gap-2">
              <Globe className="h-5 w-5 text-sky-600 dark:text-sky-400" />
              <h2 className="text-xl font-bold text-slate-900 dark:text-emerald-50">
                Real loyihalarda qo‘llanilishi
              </h2>
            </div>
            <div className="space-y-3">
              {lesson.realWorldExamples.map((rw, idx) => (
                <div key={idx} className="terminal-subcard p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-sm font-bold text-slate-900 dark:text-emerald-100">{rw.title}</h3>
                    <span className="rounded-full border border-sky-200 bg-sky-50 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-sky-800 dark:border-sky-500/30 dark:bg-sky-500/15 dark:text-sky-300">
                      {rw.domain}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    {rw.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Common Mistakes */}
          <section id="common-mistakes" className="terminal-card p-6">
            <div className="mb-4 flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-amber-500 dark:text-amber-400" />
              <h2 className="text-xl font-bold text-slate-900 dark:text-emerald-50">
                Ko‘p uchraydigan xatolar
              </h2>
            </div>
            <div className="space-y-3">
              {lesson.commonMistakes.map((cm, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-amber-200 bg-amber-50/50 p-4 dark:border-amber-500/30 dark:bg-amber-950/20"
                >
                  <p className="text-sm font-bold text-amber-900 dark:text-amber-300">
                    [WARN] {cm.mistake}
                  </p>
                  <p className="mt-1 text-xs text-amber-800 dark:text-amber-200/85">
                    <strong>Nima uchun xato:</strong> {cm.whyWrong}
                  </p>
                  <p className="mt-1 text-xs font-medium text-emerald-800 dark:text-emerald-300">
                    <strong>[FIX] Yechim:</strong> {cm.solution}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Practical Exercises */}
          <section id="exercises" className="terminal-card p-6">
            <div className="mb-4 flex items-center gap-2">
              <Layers className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
              <h2 className="text-xl font-bold text-slate-900 dark:text-emerald-50">
                Amaliy mashqlar
              </h2>
            </div>
            <div className="space-y-4">
              {lesson.practicalExercises.map((ex) => (
                <div key={ex.id} className="terminal-subcard p-4">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-emerald-100">{ex.title}</h3>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{ex.description}</p>
                  <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm text-slate-700 dark:text-slate-300">
                    {ex.steps.map((step, i) => (
                      <li key={i}>{step}</li>
                    ))}
                  </ol>
                </div>
              ))}
            </div>
          </section>

          {/* Homework */}
          <HomeworkSection dayNumber={lesson.dayNumber} homework={lesson.homework} />

          {/* Quiz */}
          <QuizSection
            dayNumber={lesson.dayNumber}
            questions={lesson.quiz}
            title={
              lesson.isFinalAssessmentDay
                ? 'Yakuniy Imtihon (30 ta savol)'
                : lesson.isReviewDay
                  ? `${lesson.week}-Hafta Nazorat Testi (${lesson.quiz.length} ta savol)`
                  : 'Kunlik Bilimni Tekshirish Testi'
            }
          />

          {/* Summary & Mark Complete */}
          <section id="summary-section" className="terminal-card overflow-hidden">
            <TerminalChrome title={`~/summary/day-${String(lesson.dayNumber).padStart(2, '0')}`} />
            <div className="p-6">
              <h2 className="mb-3 text-xl font-bold text-slate-900 dark:text-emerald-50">
                Kun xulosasi
              </h2>
              <ul className="mb-6 space-y-2 text-sm text-slate-700 dark:text-slate-300">
                {lesson.summary.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-5 dark:border-emerald-500/15">
                <button
                  type="button"
                  onClick={() => toggleDayComplete(lesson.dayNumber)}
                  className={`inline-flex items-center gap-2 rounded-xl border px-6 py-3 font-mono text-xs font-semibold transition ${
                    isCompleted
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 dark:border-emerald-500/50 dark:bg-emerald-500/15 dark:text-emerald-300'
                      : 'border-emerald-600 bg-emerald-600 text-white shadow-sm hover:bg-emerald-700 dark:border-emerald-400/50 dark:bg-emerald-500/20 dark:text-emerald-200 dark:hover:bg-emerald-500/30 dark:shadow-[0_0_24px_-6px_rgba(16,185,129,0.55)]'
                  }`}
                >
                  <CheckCircle2 className="h-4 w-4" />
                  <span>
                    {isCompleted
                      ? '[OK] Dars yakunlangan (Bekor qilish)'
                      : '$ complete --day'}
                  </span>
                </button>

                <div className="flex items-center gap-3 font-mono">
                  {lesson.dayNumber > 1 && (
                    <Link
                      to={`/days/${lesson.dayNumber - 1}`}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-emerald-500/25 dark:bg-[#0b120d] dark:text-emerald-300 dark:hover:border-emerald-400/50"
                    >
                      <ArrowLeft className="h-4 w-4" />
                      <span>prev</span>
                    </Link>
                  )}
                  {lesson.dayNumber < 30 ? (
                    <Link
                      to={`/days/${lesson.dayNumber + 1}`}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-900 bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-slate-800 dark:border-emerald-500/40 dark:bg-emerald-500/20 dark:text-emerald-200 dark:hover:bg-emerald-500/30"
                    >
                      <span>next --day={lesson.dayNumber + 1}</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  ) : (
                    <Link
                      to="/final-project"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-600 bg-emerald-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-emerald-700 dark:border-emerald-400/50 dark:bg-emerald-500/20 dark:text-emerald-200"
                    >
                      <span>$ open /final-report</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </section>
        </article>

        {/* Right Topics Navigation (TOC) */}
        <aside className="hidden xl:col-span-3 xl:block">
          <div className="terminal-card sticky top-32 overflow-hidden">
            <TerminalChrome title="~/toc" />
            <nav className="space-y-1 p-3">
              {tocItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="block truncate rounded-lg px-2.5 py-1.5 font-mono text-xs font-medium text-slate-600 transition hover:bg-slate-100 hover:text-emerald-600 dark:text-slate-400 dark:hover:bg-emerald-500/10 dark:hover:text-emerald-300"
                >
                  <span className="mr-1.5 text-emerald-500/60">#</span>
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
        </aside>
      </div>
    </div>
  );
};
