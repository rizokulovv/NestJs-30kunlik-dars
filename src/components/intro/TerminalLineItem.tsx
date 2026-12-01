import React from 'react';
import type { TerminalStep } from './terminalScript';

interface TerminalLineItemProps {
  step: TerminalStep;
  visibleChars: number;
  isTyping: boolean;
}

export const TerminalCursor: React.FC = () => (
  <span
    aria-hidden="true"
    className="animate-terminal-blink ml-0.5 inline-block h-[1.05em] w-[0.55em] translate-y-[0.15em] bg-emerald-400 shadow-[0_0_8px_rgba(74,222,128,0.85)]"
  />
);

export const TerminalLineItem: React.FC<TerminalLineItemProps> = React.memo(
  ({ step, visibleChars, isTyping }) => {
    if (step.kind === 'spacer') {
      return <div className="h-2.5" aria-hidden="true" />;
    }

    const displayedText = step.text.slice(0, visibleChars);

    if (step.kind === 'command') {
      return (
        <div className="animate-terminal-line flex items-start gap-2 leading-relaxed">
          <span className="select-none text-emerald-500/80">$</span>
          <span className="font-medium text-emerald-200 drop-shadow-[0_0_6px_rgba(74,222,128,0.3)]">
            {displayedText}
            {isTyping && <TerminalCursor />}
          </span>
        </div>
      );
    }

    if (step.kind === 'tagline') {
      return (
        <div className="animate-terminal-line my-2 rounded-lg border border-emerald-500/35 bg-emerald-500/[0.07] px-3.5 py-2.5 text-center shadow-[0_0_24px_rgba(16,185,129,0.14)]">
          <span className="text-xs font-bold tracking-[0.2em] text-emerald-300 drop-shadow-[0_0_10px_rgba(74,222,128,0.65)] sm:text-sm">
            {displayedText}
            {isTyping && <TerminalCursor />}
          </span>
        </div>
      );
    }

    const badgeStyles: Record<'INFO' | 'OK' | 'SUCCESS', string> = {
      INFO: 'text-sky-400 drop-shadow-[0_0_6px_rgba(56,189,248,0.45)]',
      OK: 'text-emerald-400 drop-shadow-[0_0_6px_rgba(52,211,153,0.55)]',
      SUCCESS: 'text-emerald-300 font-bold drop-shadow-[0_0_10px_rgba(74,222,128,0.8)]',
    };

    const textStyles: Record<string, string> = {
      info: 'text-emerald-300/85',
      ok: 'text-emerald-400/90',
      module: 'text-emerald-300/95',
      success: 'text-emerald-200 font-semibold drop-shadow-[0_0_8px_rgba(74,222,128,0.4)]',
    };

    return (
      <div className="animate-terminal-line flex items-start gap-2.5 leading-relaxed">
        {step.badge && (
          <span className={`shrink-0 font-semibold ${badgeStyles[step.badge]}`}>
            [{step.badge}]
          </span>
        )}
        <span className={`${textStyles[step.kind] ?? 'text-emerald-400'} min-w-0 flex-1`}>
          {displayedText}
          {isTyping && <TerminalCursor />}
        </span>
        {step.kind === 'module' && step.targetProgress !== undefined && !isTyping && (
          <span className="hidden shrink-0 text-[11px] tabular-nums text-emerald-500/65 sm:inline">
            {step.targetProgress}%
          </span>
        )}
      </div>
    );
  }
);

TerminalLineItem.displayName = 'TerminalLineItem';
