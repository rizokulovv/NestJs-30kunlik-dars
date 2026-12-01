import React, { useState, useCallback, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Terminal } from 'lucide-react';
import { TerminalIntro, INTRO_SESSION_KEY } from './TerminalIntro';
import { terminalAudio } from './terminalAudio';

function shouldAutoPlayIntro(pathname: string): boolean {
  if (typeof window === 'undefined') return false;
  try {
    if (sessionStorage.getItem(INTRO_SESSION_KEY) === 'true') {
      return false;
    }
  } catch {
    // ignore storage access issues
  }
  // Never interrupt an active lesson or assessment session on direct deep-link entry
  return pathname === '/';
}

export const IntroController: React.FC = () => {
  const location = useLocation();
  const [showIntro, setShowIntro] = useState<boolean>(() =>
    shouldAutoPlayIntro(location.pathname)
  );
  const [replayKey, setReplayKey] = useState<number>(0);

  const handleComplete = useCallback(() => {
    setShowIntro(false);
  }, []);

  const handleReplay = useCallback(() => {
    void terminalAudio.unlock();
    setReplayKey((k) => k + 1);
    setShowIntro(true);
  }, []);

  // Optional programmatic replay hook via custom DOM event
  useEffect(() => {
    const onReplayEvent = () => handleReplay();
    window.addEventListener('nestjs:replay-intro', onReplayEvent);
    return () => window.removeEventListener('nestjs:replay-intro', onReplayEvent);
  }, [handleReplay]);

  const isLessonRoute = location.pathname.startsWith('/days/');

  return (
    <>
      {showIntro && <TerminalIntro key={replayKey} onComplete={handleComplete} />}

      {!showIntro && !isLessonRoute && (
        <button
          type="button"
          onClick={handleReplay}
          title="Kirish terminal animatsiyasini qayta ko'rish"
          aria-label="Replay intro animation"
          className="fixed bottom-20 right-4 z-30 inline-flex items-center gap-1.5 rounded-full border border-slate-200/90 bg-white/90 px-3 py-1.5 font-mono text-[11px] font-medium text-slate-600 shadow-sm backdrop-blur-md transition hover:border-emerald-500/60 hover:bg-slate-950 hover:text-emerald-400 dark:border-slate-800 dark:bg-slate-900/90 dark:text-slate-400 dark:hover:border-emerald-500/60 dark:hover:text-emerald-400 md:bottom-5 md:right-5"
        >
          <Terminal className="h-3.5 w-3.5" />
          <span>Intro</span>
        </button>
      )}
    </>
  );
};
