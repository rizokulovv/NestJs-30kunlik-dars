import React from 'react';

interface ProgressBarProps {
  value: number;
  max?: number;
  label?: string;
  showPercentage?: boolean;
  size?: 'sm' | 'md' | 'lg';
  colorClass?: string;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  value,
  max = 100,
  label,
  showPercentage = true,
  size = 'md',
  colorClass = 'bg-emerald-600 dark:bg-emerald-400 dark:shadow-[0_0_12px_rgba(52,211,153,0.55)]',
}) => {
  const percent = max > 0 ? Math.min(100, Math.max(0, Math.round((value / max) * 100))) : 0;

  const heightClass =
    size === 'sm' ? 'h-1.5' : size === 'lg' ? 'h-3' : 'h-2';

  return (
    <div className="w-full">
      {(label || showPercentage) && (
        <div className="mb-1.5 flex items-center justify-between font-mono text-xs font-medium text-slate-600 dark:text-emerald-300/85">
          <span>{label}</span>
          {showPercentage && <span className="tabular-nums">[{percent}%]</span>}
        </div>
      )}
      <div
        className={`relative w-full overflow-hidden rounded-full border border-slate-200 bg-slate-200 dark:border-emerald-500/20 dark:bg-[#0b120d] ${heightClass}`}
      >
        <div
          className={`relative ${heightClass} rounded-full transition-all duration-500 ease-out ${colorClass}`}
          style={{ width: `${percent}%` }}
        >
          {percent > 0 && percent < 100 && (
            <span
              aria-hidden="true"
              className="animate-terminal-shimmer absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
            />
          )}
        </div>
      </div>
    </div>
  );
};
