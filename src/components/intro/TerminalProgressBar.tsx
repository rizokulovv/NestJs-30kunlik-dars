import React from 'react';

interface TerminalProgressBarProps {
  /** Integer progress 0..100 */
  percent: number;
  /** Number of character blocks in the bar */
  segments?: number;
}

export const TerminalProgressBar: React.FC<TerminalProgressBarProps> = React.memo(
  ({ percent, segments = 24 }) => {
    const clamped = Math.max(0, Math.min(100, Math.round(percent)));
    const filledCount = Math.round((clamped / 100) * segments);
    const emptyCount = Math.max(0, segments - filledCount);

    const filled = '█'.repeat(filledCount);
    const empty = '░'.repeat(emptyCount);
    const isComplete = clamped === 100;

    return (
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-emerald-500/20 bg-[#070d09]/90 px-4 py-2.5 font-mono text-xs sm:px-5 sm:text-sm">
        <div className="flex items-center gap-2 text-emerald-400/90">
          <span
            className={`inline-block h-2 w-2 rounded-full ${
              isComplete
                ? 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]'
                : 'animate-terminal-led bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.75)]'
            }`}
          />
          <span className="text-[11px] uppercase tracking-wider text-emerald-400/75 sm:text-xs">
            {isComplete ? 'ENVIRONMENT READY' : 'BOOTING ENVIRONMENT'}
          </span>
        </div>

        <div className="flex items-center gap-2 tabular-nums">
          <span className="text-emerald-500/70">[</span>
          <span className="tracking-tighter">
            <span className="text-emerald-400 drop-shadow-[0_0_6px_rgba(52,211,153,0.6)]">
              {filled}
            </span>
            <span className="text-emerald-950/90 dark:text-emerald-900/70">{empty}</span>
          </span>
          <span className="text-emerald-500/70">]</span>
          <span
            className={`w-10 text-right font-semibold ${
              isComplete
                ? 'text-emerald-300 drop-shadow-[0_0_8px_rgba(52,211,153,0.7)]'
                : 'text-emerald-400'
            }`}
          >
            {clamped}%
          </span>
        </div>
      </div>
    );
  }
);

TerminalProgressBar.displayName = 'TerminalProgressBar';
