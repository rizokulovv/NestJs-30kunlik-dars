import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { TERMINAL_SCRIPT } from './terminalScript';
import { TerminalLineItem, TerminalCursor } from './TerminalLineItem';
import { TerminalProgressBar } from './TerminalProgressBar';
import { terminalAudio } from './terminalAudio';

export const INTRO_SESSION_KEY = 'nestjs_darsliklari_intro_played';

type IntroPhase = 'startup' | 'typing' | 'hold' | 'exiting';

interface TerminalIntroProps {
  onComplete: () => void;
}

export const TerminalIntro: React.FC<TerminalIntroProps> = ({ onComplete }) => {
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  const [phase, setPhase] = useState<IntroPhase>(
    prefersReducedMotion ? 'hold' : 'startup'
  );
  const [windowMounted, setWindowMounted] = useState<boolean>(prefersReducedMotion);
  const [stepIndex, setStepIndex] = useState<number>(
    prefersReducedMotion ? TERMINAL_SCRIPT.length : 0
  );
  const [charIndex, setCharIndex] = useState<number>(0);
  const [targetProgress, setTargetProgress] = useState<number>(
    prefersReducedMotion ? 100 : 0
  );
  const [displayProgress, setDisplayProgress] = useState<number>(
    prefersReducedMotion ? 100 : 0
  );
  const [muted, setMuted] = useState<boolean>(() => terminalAudio.isMuted());
  const [audioLocked, setAudioLocked] = useState<boolean>(() =>
    terminalAudio.isLocked()
  );

  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const completedRef = useRef<boolean>(false);
  const lastSoundedStepRef = useRef<number>(-1);
  const exitPlayedRef = useRef<boolean>(false);

  const finishIntro = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    try {
      sessionStorage.setItem(INTRO_SESSION_KEY, 'true');
    } catch {
      // ignore storage errors
    }
    onComplete();
  }, [onComplete]);

  const triggerExit = useCallback(() => {
    setPhase((prev) => (prev === 'exiting' ? prev : 'exiting'));
  }, []);

  const handleToggleAudio = useCallback(async () => {
    if (audioLocked) {
      const unlocked = await terminalAudio.unlock();
      setAudioLocked(!unlocked);
      if (unlocked && muted) {
        terminalAudio.setMuted(false);
        setMuted(false);
      }
      if (unlocked) {
        terminalAudio.startAmbience();
        terminalAudio.playOk();
      }
      return;
    }

    const nextMuted = !muted;
    terminalAudio.setMuted(nextMuted);
    setMuted(nextMuted);
    if (!nextMuted) {
      await terminalAudio.unlock();
      terminalAudio.startAmbience();
      terminalAudio.playOk();
    }
  }, [audioLocked, muted]);

  // Attempt automatic audio unlock + unlock on first user interaction if browser blocks autoplay
  useEffect(() => {
    let active = true;

    const tryUnlock = async () => {
      const unlocked = await terminalAudio.unlock();
      if (!active) return;
      setAudioLocked(!unlocked);
      if (unlocked && !prefersReducedMotion) {
        terminalAudio.playStartup();
        terminalAudio.startAmbience();
      }
    };

    void tryUnlock();

    const onUserGesture = async () => {
      const unlocked = await terminalAudio.unlock();
      if (!active) return;
      if (unlocked) {
        setAudioLocked(false);
        if (!prefersReducedMotion) {
          terminalAudio.startAmbience();
        }
      }
    };

    window.addEventListener('pointerdown', onUserGesture, { once: true });
    window.addEventListener('keydown', onUserGesture, { once: true });
    window.addEventListener('touchstart', onUserGesture, { once: true });

    return () => {
      active = false;
      terminalAudio.stopAmbience(0.2);
      window.removeEventListener('pointerdown', onUserGesture);
      window.removeEventListener('keydown', onUserGesture);
      window.removeEventListener('touchstart', onUserGesture);
    };
  }, [prefersReducedMotion]);

  // Phase 1: Terminal startup fade & scale entrance
  useEffect(() => {
    if (prefersReducedMotion) return;

    const rafId = requestAnimationFrame(() => {
      setWindowMounted(true);
    });

    const startupTimer = window.setTimeout(() => {
      setPhase('typing');
    }, 450);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(startupTimer);
    };
  }, [prefersReducedMotion]);

  // Phase 2 & 3: Sequential character-by-character typing engine + synchronized audio
  useEffect(() => {
    if (phase !== 'typing') return;

    if (stepIndex >= TERMINAL_SCRIPT.length) {
      setPhase('hold');
      return;
    }

    const currentStep = TERMINAL_SCRIPT[stepIndex];
    let timerId: number;

    if (currentStep.kind === 'spacer') {
      timerId = window.setTimeout(() => {
        setStepIndex((prev) => prev + 1);
        setCharIndex(0);
      }, currentStep.pauseAfterMs ?? 60);
      return () => window.clearTimeout(timerId);
    }

    // Play per-message arrival sound once when the step begins
    if (charIndex === 0 && lastSoundedStepRef.current !== stepIndex) {
      lastSoundedStepRef.current = stepIndex;
      if (currentStep.kind === 'info') {
        terminalAudio.playInfo();
      } else if (currentStep.kind === 'ok' || currentStep.kind === 'module') {
        terminalAudio.playOk();
      } else if (currentStep.kind === 'success') {
        terminalAudio.playSuccess();
      } else if (currentStep.kind === 'tagline') {
        terminalAudio.playInfo();
      }
    }

    if (charIndex < currentStep.text.length) {
      const baseDelay = currentStep.tickDelayMs ?? 24;
      const jitter = currentStep.kind === 'command' ? ((charIndex * 7) % 11) - 4 : 0;
      const delay = Math.max(8, baseDelay + jitter);
      const increment = currentStep.charsPerTick ?? 1;

      timerId = window.setTimeout(() => {
        const nextChar = currentStep.text[charIndex];
        if (currentStep.kind === 'command') {
          terminalAudio.playKeyClick(nextChar === ' ');
        } else if (charIndex % 6 === 0) {
          terminalAudio.playDataTick();
        }
        setCharIndex((prev) => Math.min(currentStep.text.length, prev + increment));
      }, delay);
    } else {
      if (currentStep.kind === 'command') {
        terminalAudio.playEnterKey();
      }
      if (currentStep.targetProgress !== undefined) {
        setTargetProgress(currentStep.targetProgress);
      }
      timerId = window.setTimeout(() => {
        setStepIndex((prev) => prev + 1);
        setCharIndex(0);
      }, currentStep.pauseAfterMs ?? 120);
    }

    return () => window.clearTimeout(timerId);
  }, [phase, stepIndex, charIndex]);

  // Smooth 60 FPS progress bar interpolation synchronized with curriculum steps
  useEffect(() => {
    if (prefersReducedMotion) {
      setDisplayProgress(100);
      return;
    }

    let rafId: number;

    const animateProgress = () => {
      setDisplayProgress((prev) => {
        const diff = targetProgress - prev;
        if (Math.abs(diff) < 0.35) {
          return targetProgress;
        }
        const next = prev + diff * 0.2;
        if (targetProgress < 100 && next >= 99.5) {
          return 99;
        }
        return next;
      });
      rafId = requestAnimationFrame(animateProgress);
    };

    rafId = requestAnimationFrame(animateProgress);
    return () => cancelAnimationFrame(rafId);
  }, [targetProgress, prefersReducedMotion]);

  // Auto-scroll terminal body smoothly as new lines type
  useEffect(() => {
    const el = scrollContainerRef.current;
    if (!el) return;
    el.scrollTop = el.scrollHeight;
  }, [stepIndex, charIndex, phase]);

  // Phase 4: Hold completed terminal screen, then trigger Phase 5 cinematic exit
  useEffect(() => {
    if (phase !== 'hold') return;

    const holdMs = prefersReducedMotion ? 650 : 1000;
    const holdTimer = window.setTimeout(() => {
      setPhase('exiting');
    }, holdMs);

    return () => window.clearTimeout(holdTimer);
  }, [phase, prefersReducedMotion]);

  // Phase 5: Cinematic exit sound & transition completion
  useEffect(() => {
    if (phase !== 'exiting') return;

    if (!exitPlayedRef.current) {
      exitPlayedRef.current = true;
      terminalAudio.playExit();
    }

    const exitMs = prefersReducedMotion ? 250 : 680;
    const exitTimer = window.setTimeout(() => {
      finishIntro();
    }, exitMs);

    return () => window.clearTimeout(exitTimer);
  }, [phase, prefersReducedMotion, finishIntro]);

  // Allow Escape key to skip smoothly
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        triggerExit();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [triggerExit]);

  const isExiting = phase === 'exiting';
  const activeStep = phase === 'typing' ? TERMINAL_SCRIPT[stepIndex] : undefined;
  const isActivelyTypingCommand = activeStep?.kind === 'command';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="NestJS Learning Platform Initialization"
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-[#040705] p-3 transition-opacity ease-out sm:p-6 ${
        prefersReducedMotion ? 'duration-200' : 'duration-700'
      } ${isExiting ? 'pointer-events-none opacity-0' : 'opacity-100'}`}
    >
      {/* Subtle radial green vignette + subtle scanline grid */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 transition-opacity duration-700 ${
          isExiting ? 'opacity-0' : 'opacity-100'
        }`}
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(16, 185, 129, 0.11) 0%, rgba(5, 10, 7, 0.94) 58%, #020403 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(0deg, rgba(74, 222, 128, 0.6) 0px, rgba(74, 222, 128, 0.6) 1px, transparent 1px, transparent 3px)',
        }}
      />

      {/* Centered Terminal Window */}
      <div
        className={`relative flex w-full max-w-3xl flex-col overflow-hidden rounded-2xl border bg-[#070b08]/95 font-mono transition-all ease-out ${
          prefersReducedMotion ? 'duration-200' : 'duration-500'
        } ${
          isExiting
            ? 'scale-[0.96] border-emerald-500/10 shadow-none'
            : windowMounted
              ? 'scale-100 border-emerald-500/30 opacity-100 shadow-[0_0_80px_-15px_rgba(16,185,129,0.32),0_25px_50px_-12px_rgba(0,0,0,0.85)]'
              : 'scale-[0.96] border-emerald-500/15 opacity-0'
        }`}
      >
        {/* macOS-style Title Bar */}
        <div className="flex items-center justify-between gap-2 border-b border-emerald-500/20 bg-[#0b120d] px-3 py-3 sm:px-4">
          <div className="flex shrink-0 items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-[#ff5f56] shadow-[0_0_6px_rgba(255,95,86,0.45)]" />
            <span className="h-3 w-3 rounded-full bg-[#ffbd2e] shadow-[0_0_6px_rgba(255,189,46,0.45)]" />
            <span className="h-3 w-3 rounded-full bg-[#27c93f] shadow-[0_0_6px_rgba(39,201,63,0.45)]" />
          </div>

          <div className="flex min-w-0 items-center gap-2 text-[11px] font-medium text-emerald-400/80 sm:text-xs">
            <span
              aria-hidden="true"
              className={`h-1.5 w-1.5 shrink-0 rounded-full transition-all duration-150 ${
                isActivelyTypingCommand
                  ? 'bg-emerald-300 shadow-[0_0_8px_rgba(110,231,183,0.95)]'
                  : 'bg-emerald-500/50'
              }`}
            />
            <span className="truncate">nestjs-learning@platform</span>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              onClick={handleToggleAudio}
              className={`inline-flex items-center gap-1 rounded border px-2 py-0.5 text-[10px] font-medium tracking-wider transition ${
                audioLocked && !muted
                  ? 'animate-pulse border-emerald-400/60 bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/25'
                  : muted
                    ? 'border-emerald-500/20 bg-transparent text-emerald-500/50 hover:border-emerald-500/40 hover:text-emerald-400'
                    : 'border-emerald-500/25 bg-emerald-500/10 text-emerald-300/90 hover:border-emerald-400/50'
              }`}
              aria-label={muted ? 'Unmute terminal audio' : 'Mute terminal audio'}
              title={
                audioLocked && !muted
                  ? 'Ovozni yoqish uchun bosing'
                  : muted
                    ? 'Ovozni yoqish'
                    : 'Ovozni o‘chirish'
              }
            >
              {muted ? (
                <VolumeX className="h-3 w-3" />
              ) : (
                <Volume2 className="h-3 w-3" />
              )}
              <span className="hidden sm:inline">
                {audioLocked && !muted ? 'Sound' : muted ? 'Muted' : 'Audio'}
              </span>
            </button>

            <button
              type="button"
              onClick={triggerExit}
              className="rounded border border-emerald-500/25 bg-emerald-500/5 px-2 py-0.5 text-[10px] font-medium tracking-wider text-emerald-400/75 transition hover:border-emerald-400/50 hover:bg-emerald-500/15 hover:text-emerald-300"
              aria-label="Skip intro animation"
            >
              [ESC] Skip
            </button>
          </div>
        </div>

        {/* Terminal Scrollable Body */}
        <div
          ref={scrollContainerRef}
          className={`h-[60vh] max-h-[460px] min-h-[320px] overflow-y-auto px-4 py-4 text-xs transition-opacity duration-500 sm:px-6 sm:py-5 sm:text-[13px] ${
            isExiting ? 'opacity-25' : 'opacity-100'
          }`}
        >
          <div className="space-y-1">
            {/* Initial idle prompt during Phase 1 startup */}
            {phase === 'startup' && (
              <div className="flex items-center gap-2 leading-relaxed">
                <span className="select-none text-emerald-500/80">$</span>
                <TerminalCursor />
              </div>
            )}

            {/* Completed & currently typing lines */}
            {phase !== 'startup' &&
              TERMINAL_SCRIPT.slice(0, stepIndex + 1).map((step, idx) => {
                const isCurrent = phase === 'typing' && idx === stepIndex;
                const visibleChars = isCurrent ? charIndex : step.text.length;
                return (
                  <TerminalLineItem
                    key={step.id}
                    step={step}
                    visibleChars={visibleChars}
                    isTyping={isCurrent}
                  />
                );
              })}

            {/* Final blinking cursor during Phase 4 hold */}
            {(phase === 'hold' || phase === 'exiting') && (
              <div className="mt-2 flex items-center gap-2 pt-1 leading-relaxed">
                <span className="select-none text-emerald-500/80">$</span>
                <TerminalCursor />
              </div>
            )}
          </div>
        </div>

        {/* Synchronized Terminal Progress Bar */}
        <div className={`transition-opacity duration-500 ${isExiting ? 'opacity-25' : 'opacity-100'}`}>
          <TerminalProgressBar percent={displayProgress} />
        </div>
      </div>
    </div>
  );
};
