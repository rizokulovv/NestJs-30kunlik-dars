import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Code2,
  HelpCircle,
  Layers,
  Terminal,
  ShieldCheck,
  Database,
} from 'lucide-react';
import { weeksMeta } from '../../data/curriculum';
import { useProgress } from '../../context/ProgressContext';
import { TerminalChrome } from '../../components/layout/TerminalChrome';

export const HomePage: React.FC = () => {
  const { progress, currentRecommendedDay } = useProgress();
  const hasStarted = progress.completedDays.length > 0;

  const weekIcons = [Layers, Code2, ShieldCheck, Database];

  return (
    <div className="mx-auto max-w-6xl space-y-12 pb-12">
      {/* Hero Terminal Window */}
      <section className="terminal-card relative overflow-hidden">
        <TerminalChrome
          title="nestjs-learning@platform — ~/welcome"
          active
          rightSlot={
            <span className="rounded border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-700 dark:text-emerald-300">
              v2026.30D
            </span>
          }
        />

        <div className="relative p-6 sm:p-10 lg:p-12">
          <div className="max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1 font-mono text-xs font-semibold text-emerald-700 dark:border-emerald-500/35 dark:bg-emerald-500/10 dark:text-emerald-300">
              <Terminal className="h-3.5 w-3.5" />
              <span>$ init --mode=30-days-backend</span>
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-emerald-50 sm:text-5xl">
              NestJS ni noldan{' '}
              <span className="text-emerald-600 dark:text-emerald-400 dark:drop-shadow-[0_0_16px_rgba(52,211,153,0.45)]">
                30 kunda
              </span>{' '}
              professional darajada o‘rganing
            </h1>

            <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
              <strong className="dark:text-emerald-200">NestJS Darsliklari</strong> — bu o‘zbek tilida yaratilgan to‘liq tuzilgan o‘quv platformasi. Har bir kun nazariya, qatorma-qator kod tahlili, amaliy mashqlar, uyga vazifa va bilimni tekshirish testlarini o‘z ichiga oladi.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                to={`/days/${currentRecommendedDay}`}
                className="inline-flex items-center gap-2 rounded-xl border border-emerald-600 bg-emerald-600 px-6 py-3 font-mono text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700 dark:border-emerald-400/50 dark:bg-emerald-500/20 dark:text-emerald-200 dark:hover:bg-emerald-500/30 dark:shadow-[0_0_24px_-6px_rgba(16,185,129,0.55)]"
              >
                <span>
                  {hasStarted
                    ? `$ resume --day=${currentRecommendedDay}`
                    : '$ start --day=1'}
                </span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                to="/roadmap"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 font-mono text-sm font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-emerald-500/25 dark:bg-[#0b120d] dark:text-emerald-300 dark:hover:border-emerald-400/50 dark:hover:bg-emerald-500/10"
              >
                <span>30 Kunlik Roadmap</span>
              </Link>

              <Link
                to="/dashboard"
                className="inline-flex items-center gap-2 rounded-xl px-4 py-3 font-mono text-sm font-semibold text-slate-600 transition hover:text-slate-900 dark:text-emerald-400/80 dark:hover:text-emerald-300"
              >
                <span>Dashboard →</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            icon: BookOpen,
            tag: '01',
            title: '30 ta to‘liq dars',
            desc: 'Boshlang‘ich TypeScript dan Docker va PostgreSQL gacha tizimli darslar.',
          },
          {
            icon: Code2,
            tag: '02',
            title: 'Qatorma-qator tahlil',
            desc: 'Har bir kod namunasi va dekorator o‘zbek tilida batafsil tushuntirilgan.',
          },
          {
            icon: HelpCircle,
            tag: '03',
            title: '200+ Test savollari',
            desc: 'Kunlik 5 ta, haftalik 20 ta va yakuniy 30 ta test bilan bilimingizni sinang.',
          },
          {
            icon: CheckCircle2,
            tag: '04',
            title: 'Progress nazorati',
            desc: 'Bajarilgan darslar, uyga vazifalar va test natijalari avtomatik saqlanadi.',
          },
        ].map((f, i) => {
          const Icon = f.icon;
          return (
            <div
              key={i}
              className="terminal-card p-5 transition hover:border-emerald-400/40"
            >
              <div className="mb-3 flex items-center justify-between">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-600 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-400">
                  <Icon className="h-5 w-5" />
                </div>
                <span className="font-mono text-[11px] font-semibold text-slate-400 dark:text-emerald-500/60">
                  [{f.tag}]
                </span>
              </div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-emerald-100">{f.title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {f.desc}
              </p>
            </div>
          );
        })}
      </section>

      {/* 4-Week Overview */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-emerald-50">
              4 Haftalik O‘quv Dasturi
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Har bir hafta aniq maqsad va amaliy yakuniy loyiha bilan tugaydi.
            </p>
          </div>
          <Link
            to="/roadmap"
            className="font-mono text-xs font-semibold text-emerald-600 hover:text-emerald-700 dark:text-emerald-400 dark:hover:text-emerald-300"
          >
            ls -la /roadmap →
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {weeksMeta.map((w, idx) => {
            const Icon = weekIcons[idx] ?? Layers;
            const doneInWeek = w.days.filter((d) => progress.completedDays.includes(d)).length;
            return (
              <div
                key={w.week}
                className="terminal-card flex flex-col justify-between overflow-hidden transition hover:border-emerald-400/50"
              >
                <TerminalChrome
                  title={`~/week-0${w.week}`}
                  rightSlot={
                    <span className="font-mono text-[11px] text-slate-500 dark:text-emerald-400/80">
                      {doneInWeek}/{w.days.length} done
                    </span>
                  }
                />

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="mb-3 flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-100 px-2.5 py-1 font-mono text-xs font-bold text-slate-700 dark:border-emerald-500/25 dark:bg-[#0b120d] dark:text-emerald-300">
                        <Icon className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                        {w.days[0]}–{w.days[w.days.length - 1]}-kunlar
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-emerald-50">{w.title}</h3>
                    <p className="mt-1 font-mono text-xs font-medium text-emerald-600 dark:text-emerald-400">
                      {w.subtitle}
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {w.description}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-slate-100 pt-4 dark:border-emerald-500/15">
                    <Link
                      to={`/days/${w.days[0]}`}
                      className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-slate-900 hover:text-emerald-600 dark:text-emerald-300 dark:hover:text-emerald-200"
                    >
                      <span>$ open --day={w.days[0]}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
