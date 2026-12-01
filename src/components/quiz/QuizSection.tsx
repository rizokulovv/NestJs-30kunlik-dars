import React, { useState, useEffect } from 'react';
import { CheckCircle2, XCircle, RotateCcw, Award, HelpCircle } from 'lucide-react';
import { useProgress } from '../../context/ProgressContext';
import { TerminalChrome } from '../layout/TerminalChrome';
import type { QuizQuestion } from '../../types/curriculum';

interface QuizSectionProps {
  dayNumber: number;
  questions: QuizQuestion[];
  title?: string;
}

export const QuizSection: React.FC<QuizSectionProps> = ({
  dayNumber,
  questions,
  title = 'Bilimni tekshirish testi (Quiz)',
}) => {
  const { progress, saveQuizResult, resetQuizResult } = useProgress();
  const savedResult = progress.quizResults[dayNumber];

  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>(
    savedResult?.answers ?? {}
  );
  const [submitted, setSubmitted] = useState<boolean>(Boolean(savedResult));

  useEffect(() => {
    const existing = progress.quizResults[dayNumber];
    if (existing) {
      setSelectedAnswers(existing.answers);
      setSubmitted(true);
    } else {
      setSelectedAnswers({});
      setSubmitted(false);
    }
  }, [dayNumber, progress.quizResults]);

  const answeredCount = Object.keys(selectedAnswers).length;
  const allAnswered = answeredCount === questions.length;

  const handleSelect = (questionId: string, optionIndex: number) => {
    if (submitted) return;
    setSelectedAnswers((prev) => ({
      ...prev,
      [questionId]: optionIndex,
    }));
  };

  const handleSubmit = () => {
    if (!allAnswered) return;
    let score = 0;
    for (const q of questions) {
      if (selectedAnswers[q.id] === q.correctIndex) {
        score++;
      }
    }
    saveQuizResult(dayNumber, {
      score,
      total: questions.length,
      answers: selectedAnswers,
      completedAt: new Date().toISOString(),
    });
    setSubmitted(true);
  };

  const handleRetry = () => {
    resetQuizResult(dayNumber);
    setSelectedAnswers({});
    setSubmitted(false);
  };

  const currentScore = savedResult
    ? savedResult.score
    : questions.reduce(
        (acc, q) => (selectedAnswers[q.id] === q.correctIndex ? acc + 1 : acc),
        0
      );

  const percentage = questions.length > 0 ? Math.round((currentScore / questions.length) * 100) : 0;

  return (
    <section id="quiz-section" className="terminal-card overflow-hidden">
      <TerminalChrome
        title={`~/quiz/day-${String(dayNumber).padStart(2, '0')}-eval.sh`}
        active={!submitted}
        rightSlot={
          <span className="font-mono text-[11px] text-slate-500 dark:text-emerald-400/75">
            {answeredCount}/{questions.length}
          </span>
        }
      />

      <div className="p-6">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4 dark:border-emerald-500/15">
          <div>
            <div className="flex items-center gap-2">
              <HelpCircle className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
              <h2 className="text-xl font-bold text-slate-900 dark:text-emerald-50">{title}</h2>
            </div>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              Jami {questions.length} ta savol. Barcha savollarga javob belgilab, natijani tekshiring.
            </p>
          </div>

          {submitted && (
            <div className="flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 dark:border-emerald-500/35 dark:bg-emerald-500/15">
              <Award className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
              <div>
                <div className="font-mono text-sm font-bold text-emerald-900 dark:text-emerald-200">
                  [SCORE] {currentScore}/{questions.length} ({percentage}%)
                </div>
                <div className="text-xs text-emerald-700 dark:text-emerald-400">
                  {percentage >= 80
                    ? "A'lo natija! Mavzuni yaxshi o'zlashtirdingiz."
                    : percentage >= 60
                      ? "Yaxshi, lekin xato javoblarni ko'rib chiqing."
                      : "Mavzuni qayta o'qib, testni qaytadan topshiring."}
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="space-y-6">
          {questions.map((q, qIdx) => {
            const userChoice = selectedAnswers[q.id];
            const isCorrect = userChoice === q.correctIndex;

            return (
              <div key={q.id} className="terminal-subcard p-4">
                <div className="mb-3 flex items-start justify-between gap-2">
                  <h3 className="text-sm font-semibold leading-relaxed text-slate-900 dark:text-slate-100">
                    <span className="mr-2 inline-flex h-6 w-6 items-center justify-center rounded-md border border-emerald-200 bg-emerald-50 font-mono text-xs font-bold text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-300">
                      {qIdx + 1}
                    </span>
                    {q.question}
                  </h3>
                  {q.category && (
                    <span className="shrink-0 rounded-full border border-slate-200 bg-slate-100 px-2.5 py-0.5 font-mono text-[11px] font-medium text-slate-700 dark:border-emerald-500/20 dark:bg-[#060a07] dark:text-emerald-400/80">
                      {q.category}
                    </span>
                  )}
                </div>

                <div className="space-y-2">
                  {q.options.map((opt, optIdx) => {
                    const isSelected = userChoice === optIdx;
                    const isRightOption = optIdx === q.correctIndex;

                    let optionStyle =
                      'border-slate-200 bg-white hover:border-emerald-300 hover:bg-emerald-50/40 dark:border-emerald-500/15 dark:bg-[#060a07] dark:hover:border-emerald-400/40 dark:hover:bg-emerald-500/5';

                    if (submitted) {
                      if (isRightOption) {
                        optionStyle =
                          'border-emerald-500 bg-emerald-50 text-emerald-900 dark:border-emerald-400 dark:bg-emerald-500/15 dark:text-emerald-200';
                      } else if (isSelected && !isRightOption) {
                        optionStyle =
                          'border-red-400 bg-red-50 text-red-900 dark:border-red-500/60 dark:bg-red-950/35 dark:text-red-200';
                      } else {
                        optionStyle =
                          'border-slate-200 bg-white/60 opacity-60 dark:border-emerald-500/10 dark:bg-[#060a07]/60';
                      }
                    } else if (isSelected) {
                      optionStyle =
                        'border-emerald-600 bg-emerald-50 text-emerald-950 ring-1 ring-emerald-600 dark:border-emerald-400 dark:bg-emerald-500/15 dark:text-emerald-100 dark:ring-emerald-400/50';
                    }

                    return (
                      <button
                        key={optIdx}
                        type="button"
                        disabled={submitted}
                        onClick={() => handleSelect(q.id, optIdx)}
                        className={`flex w-full items-center justify-between gap-3 rounded-lg border px-3.5 py-2.5 text-left text-sm transition ${optionStyle}`}
                      >
                        <div className="flex items-center gap-3">
                          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-current font-mono text-xs font-semibold">
                            {String.fromCharCode(65 + optIdx)}
                          </span>
                          <span>{opt}</span>
                        </div>
                        {submitted && isRightOption && (
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                        )}
                        {submitted && isSelected && !isRightOption && (
                          <XCircle className="h-4 w-4 shrink-0 text-red-600 dark:text-red-400" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {submitted && (
                  <div
                    className={`mt-3 rounded-lg border px-3.5 py-2.5 text-xs leading-relaxed ${
                      isCorrect
                        ? 'border-emerald-200 bg-emerald-50/70 text-emerald-900 dark:border-emerald-500/30 dark:bg-emerald-950/30 dark:text-emerald-200'
                        : 'border-amber-200 bg-amber-50/70 text-amber-900 dark:border-amber-500/30 dark:bg-amber-950/25 dark:text-amber-200'
                    }`}
                  >
                    <span className="font-mono font-semibold">
                      {isCorrect ? '[OK] Izoh: ' : '[INFO] Izoh: '}
                    </span>
                    {q.explanation}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4 dark:border-emerald-500/15">
          <span className="font-mono text-xs text-slate-500 dark:text-emerald-400/75">
            Belgilangan: {answeredCount}/{questions.length}
          </span>

          {!submitted ? (
            <button
              type="button"
              disabled={!allAnswered}
              onClick={handleSubmit}
              className="inline-flex items-center gap-2 rounded-xl border border-emerald-600 bg-emerald-600 px-5 py-2.5 font-mono text-xs font-semibold text-white shadow-sm transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-45 dark:border-emerald-500/50 dark:bg-emerald-500/20 dark:text-emerald-200 dark:hover:bg-emerald-500/30 dark:shadow-[0_0_20px_-6px_rgba(16,185,129,0.5)]"
            >
              $ submit-quiz --verify
            </button>
          ) : (
            <button
              type="button"
              onClick={handleRetry}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 font-mono text-xs font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-emerald-500/30 dark:bg-[#0b120d] dark:text-emerald-300 dark:hover:border-emerald-400/50 dark:hover:bg-emerald-500/10"
            >
              <RotateCcw className="h-4 w-4" />
              <span>$ retry-quiz</span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
};
