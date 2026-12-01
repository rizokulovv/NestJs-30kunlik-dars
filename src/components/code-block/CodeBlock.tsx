import React, { useState } from 'react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneDark, oneLight } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { Check, Copy, FileCode2, Info, ChevronDown, ChevronUp } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import type { CodeExample } from '../../types/curriculum';

interface CodeBlockProps {
  example: CodeExample;
}

export const CodeBlock: React.FC<CodeBlockProps> = ({ example }) => {
  const { theme } = useTheme();
  const [copied, setCopied] = useState(false);
  const [showExplanations, setShowExplanations] = useState(true);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(example.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback ignored
    }
  };

  return (
    <div className="terminal-card my-5 overflow-hidden">
      {/* Terminal Window Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-100/80 px-4 py-2.5 dark:border-emerald-500/20 dark:bg-[#0b120d]">
        <div className="flex items-center gap-2.5">
          <div className="hidden items-center gap-1.5 sm:flex" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]/90" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]/90" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#27c93f]/90" />
          </div>
          <FileCode2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
          <span className="text-sm font-semibold text-slate-800 dark:text-emerald-100">
            {example.title}
          </span>
          {example.filename && (
            <span className="rounded-md border border-slate-200 bg-white px-2 py-0.5 font-mono text-xs text-slate-700 dark:border-emerald-500/25 dark:bg-[#060a07] dark:text-emerald-300">
              {example.filename}
            </span>
          )}
        </div>
        <div className="flex items-center gap-2">
          <span className="rounded border border-emerald-200 bg-emerald-50 px-2 py-0.5 font-mono text-xs font-medium uppercase text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-300">
            {example.language}
          </span>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1 font-mono text-xs font-medium text-slate-700 transition hover:bg-slate-100 dark:border-emerald-500/25 dark:bg-[#060a07] dark:text-emerald-300 dark:hover:border-emerald-400/50 dark:hover:bg-emerald-500/10"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                <span>Nusxalandi</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>Nusxalash</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Simplified notice if applicable */}
      {example.isSimplified && (
        <div className="flex items-start gap-2 border-b border-amber-200 bg-amber-50/80 px-4 py-2 text-xs text-amber-800 dark:border-amber-500/25 dark:bg-amber-950/25 dark:text-amber-300">
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          <span>
            {example.simplifiedNote ||
              "Eslatma: Bu o'quv maqsadida soddalashtirilgan namuna bo'lib, tushunishni osonlashtirish uchun berilgan."}
          </span>
        </div>
      )}

      {/* Code */}
      <div className="overflow-x-auto text-sm">
        <SyntaxHighlighter
          language={example.language}
          style={theme === 'dark' ? oneDark : oneLight}
          showLineNumbers
          customStyle={{
            margin: 0,
            padding: '1rem',
            background: theme === 'dark' ? '#050906' : '#fafafa',
            fontSize: '0.84rem',
            lineHeight: '1.6',
          }}
        >
          {example.code}
        </SyntaxHighlighter>
      </div>

      {/* Line-by-line explanations */}
      {example.lineExplanations.length > 0 && (
        <div className="border-t border-slate-200 bg-slate-50/70 dark:border-emerald-500/20 dark:bg-[#090f0b]">
          <button
            type="button"
            onClick={() => setShowExplanations((v) => !v)}
            className="flex w-full items-center justify-between px-4 py-2.5 text-left font-mono text-xs font-semibold uppercase tracking-wider text-slate-600 hover:text-slate-900 dark:text-emerald-400/80 dark:hover:text-emerald-300"
          >
            <span>// Qatorma-qator tushuntirish ({example.lineExplanations.length})</span>
            {showExplanations ? (
              <ChevronUp className="h-4 w-4" />
            ) : (
              <ChevronDown className="h-4 w-4" />
            )}
          </button>
          {showExplanations && (
            <div className="divide-y divide-slate-200/80 border-t border-slate-200/80 dark:divide-emerald-500/15 dark:border-emerald-500/15">
              {example.lineExplanations.map((item, idx) => (
                <div key={idx} className="grid gap-2 px-4 py-3 sm:grid-cols-12 sm:items-start">
                  <div className="sm:col-span-4">
                    <span className="inline-block rounded border border-slate-200 bg-slate-200/60 px-1.5 py-0.5 font-mono text-[11px] font-semibold text-slate-700 dark:border-emerald-500/25 dark:bg-[#060a07] dark:text-emerald-400">
                      {item.lineRange}
                    </span>
                    <div className="mt-1 break-all font-mono text-xs text-emerald-700 dark:text-emerald-300">
                      {item.codeSnippet}
                    </div>
                  </div>
                  <div className="text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:col-span-8">
                    {item.explanation}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
