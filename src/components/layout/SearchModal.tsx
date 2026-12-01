import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, ArrowRight, CheckCircle2 } from 'lucide-react';
import { allDays } from '../../data/curriculum';
import { useProgress } from '../../context/ProgressContext';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const { progress } = useProgress();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen) setQuery('');
  }, [isOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allDays.slice(0, 8);
    return allDays.filter((day) => {
      const inTitle = day.title.toLowerCase().includes(q) || day.subtitle.toLowerCase().includes(q);
      const inObjectives = day.learningObjectives.some((o) => o.toLowerCase().includes(q));
      const inTheory = day.theorySections.some(
        (s) =>
          s.title.toLowerCase().includes(q) ||
          s.content.some((c) => c.toLowerCase().includes(q))
      );
      const inDayNum = `day ${day.dayNumber}`.includes(q) || `${day.dayNumber}-kun`.includes(q);
      return inTitle || inObjectives || inTheory || inDayNum;
    });
  }, [query]);

  if (!isOpen) return null;

  const handleSelect = (dayNumber: number) => {
    navigate(`/days/${dayNumber}`);
    onClose();
    setQuery('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/60 p-4 pt-[12vh] backdrop-blur-xs dark:bg-[#040705]/80"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-emerald-500/35 dark:bg-[#070b08] dark:shadow-[0_0_70px_-15px_rgba(16,185,129,0.35)]">
        {/* macOS terminal title bar */}
        <div className="flex items-center justify-between border-b border-slate-200 bg-slate-100/80 px-4 py-2.5 dark:border-emerald-500/20 dark:bg-[#0b120d]">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#27c93f]" />
          </div>
          <span className="font-mono text-[11px] font-medium text-slate-600 dark:text-emerald-400/80">
            nestjs-learning@search
          </span>
          <button
            type="button"
            onClick={onClose}
            className="rounded px-1.5 py-0.5 font-mono text-[10px] text-slate-500 hover:bg-slate-200 dark:text-emerald-400/75 dark:hover:bg-emerald-500/15"
            aria-label="Yopish"
          >
            [ESC]
          </button>
        </div>

        <div className="flex items-center gap-3 border-b border-slate-200 px-4 py-3 dark:border-emerald-500/20">
          <span className="font-mono text-sm font-bold text-emerald-600 dark:text-emerald-400">$</span>
          <Search className="h-4 w-4 shrink-0 text-slate-400 dark:text-emerald-500/60" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="grep --topic 'Guards, Prisma, DTO, 15-kun'..."
            className="w-full bg-transparent font-mono text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none dark:text-emerald-100 dark:placeholder:text-emerald-500/45"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 dark:text-emerald-400/70 dark:hover:bg-emerald-500/10"
              aria-label="Tozalash"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-2">
          {results.length === 0 ? (
            <div className="py-10 text-center font-mono text-sm text-slate-500 dark:text-emerald-400/70">
              [WARN] &ldquo;{query}&rdquo; bo&apos;yicha dars topilmadi.
            </div>
          ) : (
            <div className="space-y-1">
              {!query && (
                <p className="px-3 pb-1 pt-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-emerald-500/60">
                  // Tavsiya etilgan modullar
                </p>
              )}
              {results.map((day) => {
                const isDone = progress.completedDays.includes(day.dayNumber);
                return (
                  <button
                    key={day.dayNumber}
                    type="button"
                    onClick={() => handleSelect(day.dayNumber)}
                    className="flex w-full items-center justify-between gap-3 rounded-xl border border-transparent px-3.5 py-2.5 text-left transition hover:bg-slate-100 dark:hover:border-emerald-500/25 dark:hover:bg-emerald-500/10"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="rounded border border-emerald-200 bg-emerald-50 px-1.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-300">
                          {String(day.dayNumber).padStart(2, '0')}-kun
                        </span>
                        <span className="truncate text-sm font-semibold text-slate-900 dark:text-emerald-100">
                          {day.title}
                        </span>
                        {isDone && (
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                        )}
                      </div>
                      <p className="mt-0.5 truncate text-xs text-slate-500 dark:text-slate-400">
                        {day.subtitle}
                      </p>
                    </div>
                    <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 dark:text-emerald-400/70" />
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
