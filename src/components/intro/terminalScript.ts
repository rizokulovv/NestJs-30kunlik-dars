export type TerminalLineKind =
  | 'command'
  | 'info'
  | 'ok'
  | 'module'
  | 'success'
  | 'tagline'
  | 'spacer';

export interface TerminalStep {
  id: string;
  kind: TerminalLineKind;
  text: string;
  /** Optional prefix badge shown before text (e.g. [INFO], [OK], [SUCCESS]) */
  badge?: 'INFO' | 'OK' | 'SUCCESS';
  /** Characters revealed per tick */
  charsPerTick?: number;
  /** Delay in ms between typing ticks */
  tickDelayMs?: number;
  /** Pause in ms after this step completes before starting the next step */
  pauseAfterMs?: number;
  /** Target curriculum progress percentage (0..100) reached when this step completes */
  targetProgress?: number;
}

export const TERMINAL_SCRIPT: TerminalStep[] = [
  // Phase 2 — System Initialization
  {
    id: 'cmd-init',
    kind: 'command',
    text: 'npm run initialize',
    charsPerTick: 1,
    tickDelayMs: 28,
    pauseAfterMs: 140,
  },
  {
    id: 'info-init',
    kind: 'info',
    badge: 'INFO',
    text: 'Initializing NestJS Learning Platform...',
    charsPerTick: 2,
    tickDelayMs: 12,
    pauseAfterMs: 220,
    targetProgress: 6,
  },
  { id: 'sp-1', kind: 'spacer', text: '', pauseAfterMs: 60 },

  {
    id: 'cmd-ver',
    kind: 'command',
    text: 'nest --version',
    charsPerTick: 1,
    tickDelayMs: 28,
    pauseAfterMs: 130,
  },
  {
    id: 'ok-ver',
    kind: 'ok',
    badge: 'OK',
    text: 'NestJS environment detected.',
    charsPerTick: 2,
    tickDelayMs: 10,
    pauseAfterMs: 220,
    targetProgress: 14,
  },
  { id: 'sp-2', kind: 'spacer', text: '', pauseAfterMs: 60 },

  // Phase 3 — Curriculum Loading
  {
    id: 'cmd-load',
    kind: 'command',
    text: 'load curriculum --days=30',
    charsPerTick: 1,
    tickDelayMs: 26,
    pauseAfterMs: 140,
  },
  {
    id: 'info-load',
    kind: 'info',
    badge: 'INFO',
    text: 'Loading learning modules...',
    charsPerTick: 2,
    tickDelayMs: 10,
    pauseAfterMs: 140,
    targetProgress: 20,
  },
  {
    id: 'mod-1',
    kind: 'module',
    badge: 'OK',
    text: 'Module 01/06: Introduction',
    charsPerTick: 3,
    tickDelayMs: 10,
    pauseAfterMs: 90,
    targetProgress: 30,
  },
  {
    id: 'mod-2',
    kind: 'module',
    badge: 'OK',
    text: 'Module 02/06: TypeScript Fundamentals',
    charsPerTick: 3,
    tickDelayMs: 10,
    pauseAfterMs: 90,
    targetProgress: 40,
  },
  {
    id: 'mod-3',
    kind: 'module',
    badge: 'OK',
    text: 'Module 03/06: NestJS Core',
    charsPerTick: 3,
    tickDelayMs: 10,
    pauseAfterMs: 90,
    targetProgress: 50,
  },
  {
    id: 'mod-4',
    kind: 'module',
    badge: 'OK',
    text: 'Module 04/06: Advanced NestJS',
    charsPerTick: 3,
    tickDelayMs: 10,
    pauseAfterMs: 90,
    targetProgress: 60,
  },
  {
    id: 'mod-5',
    kind: 'module',
    badge: 'OK',
    text: 'Module 05/06: Database & Prisma',
    charsPerTick: 3,
    tickDelayMs: 10,
    pauseAfterMs: 90,
    targetProgress: 70,
  },
  {
    id: 'mod-6',
    kind: 'module',
    badge: 'OK',
    text: 'Module 06/06: Testing & Deployment',
    charsPerTick: 3,
    tickDelayMs: 10,
    pauseAfterMs: 120,
    targetProgress: 78,
  },
  {
    id: 'ok-weeks',
    kind: 'ok',
    badge: 'OK',
    text: '4 learning weeks detected.',
    charsPerTick: 3,
    tickDelayMs: 10,
    pauseAfterMs: 80,
    targetProgress: 82,
  },
  {
    id: 'ok-days',
    kind: 'ok',
    badge: 'OK',
    text: '30 daily lessons detected.',
    charsPerTick: 3,
    tickDelayMs: 10,
    pauseAfterMs: 80,
    targetProgress: 86,
  },
  {
    id: 'ok-content',
    kind: 'ok',
    badge: 'OK',
    text: 'Educational content loaded.',
    charsPerTick: 3,
    tickDelayMs: 10,
    pauseAfterMs: 200,
    targetProgress: 90,
  },
  { id: 'sp-3', kind: 'spacer', text: '', pauseAfterMs: 60 },

  // Dashboard Initialization
  {
    id: 'cmd-dash',
    kind: 'command',
    text: 'initialize dashboard',
    charsPerTick: 1,
    tickDelayMs: 26,
    pauseAfterMs: 130,
  },
  {
    id: 'ok-dash',
    kind: 'ok',
    badge: 'OK',
    text: 'Learning dashboard ready.',
    charsPerTick: 3,
    tickDelayMs: 10,
    pauseAfterMs: 75,
    targetProgress: 92,
  },
  {
    id: 'ok-prog',
    kind: 'ok',
    badge: 'OK',
    text: 'Progress tracking initialized.',
    charsPerTick: 3,
    tickDelayMs: 10,
    pauseAfterMs: 75,
    targetProgress: 94,
  },
  {
    id: 'ok-quiz',
    kind: 'ok',
    badge: 'OK',
    text: 'Quiz engine initialized.',
    charsPerTick: 3,
    tickDelayMs: 10,
    pauseAfterMs: 75,
    targetProgress: 96,
  },
  {
    id: 'ok-hw',
    kind: 'ok',
    badge: 'OK',
    text: 'Homework modules initialized.',
    charsPerTick: 3,
    tickDelayMs: 10,
    pauseAfterMs: 200,
    targetProgress: 97,
  },
  { id: 'sp-4', kind: 'spacer', text: '', pauseAfterMs: 60 },

  // Phase 4 — Final Initialization
  {
    id: 'cmd-status',
    kind: 'command',
    text: 'system status',
    charsPerTick: 1,
    tickDelayMs: 26,
    pauseAfterMs: 130,
  },
  {
    id: 'ok-sys',
    kind: 'ok',
    badge: 'OK',
    text: 'All systems operational.',
    charsPerTick: 3,
    tickDelayMs: 10,
    pauseAfterMs: 80,
    targetProgress: 98,
  },
  {
    id: 'succ-ready',
    kind: 'success',
    badge: 'SUCCESS',
    text: 'NestJS Learning Platform is ready.',
    charsPerTick: 3,
    tickDelayMs: 10,
    pauseAfterMs: 100,
    targetProgress: 99,
  },
  {
    id: 'succ-all',
    kind: 'success',
    badge: 'SUCCESS',
    text: 'All modules loaded successfully.',
    charsPerTick: 3,
    tickDelayMs: 10,
    pauseAfterMs: 180,
    targetProgress: 100,
  },
  { id: 'sp-5', kind: 'spacer', text: '', pauseAfterMs: 40 },
  {
    id: 'tagline',
    kind: 'tagline',
    text: '30 DAYS. ONE JOURNEY. MASTER NESTJS.',
    charsPerTick: 3,
    tickDelayMs: 14,
    pauseAfterMs: 120,
  },
];
