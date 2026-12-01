import React from 'react';

interface TerminalChromeProps {
  title: string;
  rightSlot?: React.ReactNode;
  active?: boolean;
}

/**
 * Reusable macOS-inspired terminal title bar header for cards & sections.
 */
export const TerminalChrome: React.FC<TerminalChromeProps> = ({
  title,
  rightSlot,
  active = false,
}) => {
  return (
    <div className="flex items-center justify-between gap-2 border-b border-slate-200 bg-slate-100/80 px-4 py-2.5 dark:border-emerald-500/20 dark:bg-[#0b120d]">
      <div className="flex min-w-0 items-center gap-3">
        <div className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]/90" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]/90" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#27c93f]/90" />
        </div>
        <div className="flex min-w-0 items-center gap-2 font-mono text-[11px] font-medium text-slate-600 dark:text-emerald-400/80">
          {active && (
            <span className="animate-terminal-led h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500 dark:bg-emerald-400" />
          )}
          <span className="truncate">{title}</span>
        </div>
      </div>

      {rightSlot && <div className="flex shrink-0 items-center gap-2">{rightSlot}</div>}
    </div>
  );
};
