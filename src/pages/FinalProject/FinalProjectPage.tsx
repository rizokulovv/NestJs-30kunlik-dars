import React from 'react';
import { Link } from 'react-router-dom';
import {
  Award,
  CheckCircle2,
  FolderGit2,
  Layers,
  Shield,
  Database,
  ArrowRight,
  FileCheck2,
} from 'lucide-react';
import { useProgress } from '../../context/ProgressContext';
import { weeksMeta } from '../../data/curriculum';
import { ProgressBar } from '../../components/progress/ProgressBar';
import { TerminalChrome } from '../../components/layout/TerminalChrome';

export const FinalProjectPage: React.FC = () => {
  const { progress } = useProgress();

  const completedDays = progress.completedDays.length;
  const completedHomework = progress.completedHomework.length;
  const quizEntries = Object.entries(progress.quizResults);
  const avgQuiz =
    quizEntries.length > 0
      ? Math.round(
          quizEntries.reduce((acc, [, r]) => acc + (r.score / r.total) * 100, 0) /
            quizEntries.length
        )
      : 0;

  const finalExam = progress.quizResults[30];

  const modules = [
    { name: 'AuthModule', desc: 'Register, Login, bcrypt password hashing, JWT Access/Refresh tokens' },
    { name: 'UsersModule', desc: 'Profil ko‘rish, foydalanuvchilar ro‘yxati, Admin boshqaruvi' },
    { name: 'PostsModule', desc: 'Maqolalar CRUD, Pagination, Search, Filtering, Ownership check' },
    { name: 'CategoriesModule', desc: 'Maqola kategoriyalari (Admin role himoyasi bilan)' },
    { name: 'CommentsModule', desc: 'Maqolalarga izoh yozish va o‘chirish' },
    { name: 'FilesModule', desc: 'FileInterceptor va ParseFilePipe bilan muqova rasmlarini yuklash' },
  ];

  return (
    <div className="mx-auto max-w-6xl space-y-10 pb-12">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 font-mono text-xs font-bold text-emerald-700 dark:border-emerald-500/35 dark:bg-emerald-500/15 dark:text-emerald-300">
            <FolderGit2 className="h-3.5 w-3.5" />
            <span>29–30-KUNLAR • YAKUNIY LOYIHA VA HISOBOT</span>
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-emerald-50 sm:text-3xl">
            Blog Management System & Yakuniy Hisobot
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            30 kunlik o‘quv dasturingiz natijalari va yakuniy loyiha arxitekturasi.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 font-mono">
          <Link
            to="/days/29"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-emerald-500/25 dark:bg-[#0b120d] dark:text-emerald-300"
          >
            <span>29-kun: Arxitektura</span>
          </Link>
          <Link
            to="/days/30"
            className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-600 bg-emerald-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-emerald-700 dark:border-emerald-400/50 dark:bg-emerald-500/20 dark:text-emerald-200"
          >
            <span>$ open --final-exam</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {/* Final Learning Report */}
      <section className="terminal-card overflow-hidden">
        <TerminalChrome title="~/reports/final-learning-report.json" active />
        <div className="p-6">
          <div className="mb-6 flex items-center gap-2 border-b border-slate-200 pb-4 dark:border-emerald-500/15">
            <FileCheck2 className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
            <h2 className="text-xl font-bold text-slate-900 dark:text-emerald-50">
              Yakuniy O‘zlashtirish Hisoboti (Final Learning Report)
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="terminal-subcard p-4">
              <span className="font-mono text-xs font-medium text-slate-500 dark:text-emerald-400/75">
                Tugatilgan darslar
              </span>
              <div className="mt-1 font-mono text-2xl font-extrabold text-slate-900 dark:text-emerald-100">
                {completedDays} / 30
              </div>
            </div>
            <div className="terminal-subcard p-4">
              <span className="font-mono text-xs font-medium text-slate-500 dark:text-emerald-400/75">
                Uyga vazifalar
              </span>
              <div className="mt-1 font-mono text-2xl font-extrabold text-slate-900 dark:text-emerald-100">
                {completedHomework} / 30
              </div>
            </div>
            <div className="terminal-subcard p-4">
              <span className="font-mono text-xs font-medium text-slate-500 dark:text-emerald-400/75">
                O‘rtacha test natijasi
              </span>
              <div className="mt-1 font-mono text-2xl font-extrabold text-slate-900 dark:text-emerald-100">
                {avgQuiz}%
              </div>
            </div>
            <div className="terminal-subcard p-4">
              <span className="font-mono text-xs font-medium text-slate-500 dark:text-emerald-400/75">
                30-kun Yakuniy Imtihon
              </span>
              <div className="mt-1 font-mono text-2xl font-extrabold text-emerald-600 dark:text-emerald-300">
                {finalExam
                  ? `${finalExam.score}/${finalExam.total} (${Math.round((finalExam.score / finalExam.total) * 100)}%)`
                  : 'Topshirilmagan'}
              </div>
            </div>
          </div>

          <div className="mt-6 space-y-3">
            {weeksMeta.map((w) => {
              const done = w.days.filter((d) => progress.completedDays.includes(d)).length;
              return (
                <ProgressBar
                  key={w.week}
                  value={done}
                  max={w.days.length}
                  label={`${w.title} (${done}/${w.days.length})`}
                  size="sm"
                />
              );
            })}
          </div>
        </div>
      </section>

      {/* Architecture Overview */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-slate-900 dark:text-emerald-50">
          Blog Management System — Modul Arxitekturasi
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {modules.map((m) => (
            <div key={m.name} className="terminal-card p-5">
              <div className="mb-2 flex items-center gap-2">
                <Layers className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                <h3 className="font-mono text-sm font-bold text-slate-900 dark:text-emerald-200">
                  {m.name}
                </h3>
              </div>
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {m.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Tech Stack & Security Checklist */}
      <section className="grid gap-6 md:grid-cols-2">
        <div className="terminal-card p-6">
          <div className="mb-3 flex items-center gap-2">
            <Database className="h-5 w-5 text-sky-600 dark:text-sky-400" />
            <h3 className="text-base font-bold text-slate-900 dark:text-emerald-50">
              Ma’lumotlar bazasi va Infratuzilma
            </h3>
          </div>
          <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
            <li className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-500" />
              <span>PostgreSQL + Prisma ORM (User, Post, Category, Comment)</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-500" />
              <span>ConfigModule (.env va ConfigService.getOrThrow)</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-500" />
              <span>Multi-stage Dockerfile + docker-compose.yml</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-500" />
              <span>Jest Unit & E2E testlar</span>
            </li>
          </ul>
        </div>

        <div className="terminal-card p-6">
          <div className="mb-3 flex items-center gap-2">
            <Shield className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
            <h3 className="text-base font-bold text-slate-900 dark:text-emerald-50">
              Xavfsizlik va NestJS Qatlamlari
            </h3>
          </div>
          <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
            <li className="flex items-center gap-2">
              <Award className="h-4 w-4 text-emerald-500 dark:text-emerald-400" />
              <span>ValidationPipe (whitelist: true, forbidNonWhitelisted: true)</span>
            </li>
            <li className="flex items-center gap-2">
              <Award className="h-4 w-4 text-emerald-500 dark:text-emerald-400" />
              <span>JwtAuthGuard + RolesGuard + Resource Ownership tekshiruvi</span>
            </li>
            <li className="flex items-center gap-2">
              <Award className="h-4 w-4 text-emerald-500 dark:text-emerald-400" />
              <span>TransformInterceptor + HttpExceptionFilter</span>
            </li>
            <li className="flex items-center gap-2">
              <Award className="h-4 w-4 text-emerald-500 dark:text-emerald-400" />
              <span>@CurrentUser() va @Roles() Custom Decoratorlar</span>
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
};
