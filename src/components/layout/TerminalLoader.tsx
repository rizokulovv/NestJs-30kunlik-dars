import React, { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { terminalAudio } from '../intro/terminalAudio';

function getRouteLabel(pathname: string): string {
  if (pathname === '/') return 'home.module';
  if (pathname === '/dashboard') return 'dashboard.analytics';
  if (pathname === '/roadmap') return 'curriculum.roadmap';
  if (pathname === '/assessments') return 'exams.controller';
  if (pathname === '/final-project') return 'final-project.architecture';
  if (pathname.startsWith('/days/')) {
    const day = pathname.replace('/days/', '').padStart(2, '0');
    return `lesson-day-${day}.ts`;
  }
  return 'platform.view';
}

/**
 * Snappy, cinematic terminal route-transition loader triggered on navigation.
 * Skips initial page mount so it never collides with TerminalIntro.
 */
export const TerminalLoader: React.FC = () => {
  const location = useLocation();
  const isFirstMount = useRef(true);

  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  const [visible, setVisible] = useState(false);
  const [fadingOut, setFadingOut] = useState(false);
  const [percent, setPercent] = useState(0);
  const [routeLabel, setRouteLabel] = useState(() => getRouteLabel(location.pathname));

  useEffect(() => {
    if (isFirstMount.current) {
      isFirstMount.current = false;
      return;
    }

    if (prefersReducedMotion) return;

    const label = getRouteLabel(location.pathname);
    setRouteLabel(label);
    setPercent(12);
    setFadingOut(false);
    setVisible(true);

    // Subtle non-intrusive blip if user already unlocked audio
    if (!terminalAudio.isLocked() && !terminalAudio.isMuted()) {
      terminalAudio.playDataTick();
    }

    const startTime = performance.now();
    const durationMs = 300;
    let rafId: number;
    let hideTimer: number;
    let fadeTimer: number;

    const step = (now: number) => {
      const elapsed = now - startTime;
      const ratio = Math.min(1, elapsed / durationMs);
      // Smooth ease-out curve
      const eased = 1 - Math.pow(1 - ratio, 3);
      const nextPct = Math.round(12 + eased * 88);
      setPercent(nextPct);

      if (ratio < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        if (!terminalAudio.isLocked() && !terminalAudio.isMuted()) {
          terminalAudio.playOk();
        }
        fadeTimer = window.setTimeout(() => {
          setFadingOut(true);
          hideTimer = window.setTimeout(() => {
            setVisible(false);
            setFadingOut(false);
          }, 180);
        }, 70);
      }
    };

    rafId = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(fadeTimer);
      window.clearTimeout(hideTimer);
    };
  }, [location.pathname, prefersReducedMotion]);

  if (!visible) return null;

  const totalBlocks = 20;
  const filledCount = Math.round((percent / 100) * totalBlocks);
  const bar = '█'.repeat(filledCount) + '░'.repeat(totalBlocks - filledCount);

  return (
    <div
      aria-live="polite"
      className={`pointer-events-none fixed inset-x-0 top-16 bottom-0 z-30 flex items-center justify-center bg-slate-950/35 px-4 backdrop-blur-[3px] transition-opacity duration-200 dark:bg-[#040705]/75 lg:left-72 ${
        fadingOut ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <div
        className={`w-full max-w-md overflow-hidden rounded-xl border border-emerald-500/35 bg-[#070b08]/95 font-mono shadow-[0_0_50px_-10px_rgba(16,185,129,0.35)] transition-transform duration-200 ${
          fadingOut ? 'scale-[0.97]' : 'scale-100'
        }`}
      >
        <div className="flex items-center justify-between border-b border-emerald-500/20 bg-[#0b120d] px-3.5 py-2">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#27c93f]" />
          </div>
          <span className="text-[11px] text-emerald-400/80">nestjs-learning@loader</span>
          <span className="h-1.5 w-1.5 animate-terminal-led rounded-full bg-emerald-400" />
        </div>

        <div className="space-y-2 p-4 text-xs">
          <div className="flex items-center gap-2 text-emerald-200">
            <span className="text-emerald-500">$</span>
            <span className="truncate">nest load --target={routeLabel}</span>
            <span className="animate-terminal-blink inline-block h-3.5 w-1.5 bg-emerald-400" />
          </div>

          <div className="flex items-center gap-2 text-emerald-400/90">
            <span className={percent === 100 ? 'font-bold text-emerald-300' : 'text-sky-400'}>
              {percent === 100 ? '[OK]' : '[INFO]'}
            </span>
            <span>
              {percent === 100
                ? 'Module mounted successfully.'
                : 'Compiling view & syncing progress...'}
            </span>
          </div>

          <div className="flex items-center justify-between pt-1 text-[11px] tabular-nums text-emerald-400">
            <span>[{bar}]</span>
            <span className="font-bold text-emerald-300">{percent}%</span>
          </div>
        </div>
      </div>
    </div>
  );
};
