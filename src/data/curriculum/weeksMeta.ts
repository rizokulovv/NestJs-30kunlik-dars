import type { WeekMeta } from '../../types/curriculum';

export const weeksMeta: WeekMeta[] = [
  {
    week: 1,
    title: '1-Hafta: Asoslar (Fundamentals)',
    subtitle: 'Backend, TypeScript, OOP va HTTP asoslari',
    description:
      'Backend arxitekturasi, Node.js, NestJS CLI, TypeScript turlari, OOP, Decoratorlar va REST API tamoyillari.',
    days: [1, 2, 3, 4, 5, 6, 7],
  },
  {
    week: 2,
    title: '2-Hafta: NestJS Asosiy Qismlari (Core NestJS)',
    subtitle: 'Modules, Controllers, Services, DTO va Middleware',
    description:
      'Modulli arxitektura, Routing, Dependency Injection, Class Validator bilan DTO, Request handling va Middleware.',
    days: [8, 9, 10, 11, 12, 13, 14],
  },
  {
    week: 3,
    title: "3-Hafta: Ilg'or NestJS (Advanced NestJS)",
    subtitle: 'Pipes, Guards, Interceptors, Filters va Auth',
    description:
      "So'rov hayot sikli (Request Lifecycle), Custom Pipes, Role-based Guards, RxJS Interceptors, Exception Filters va JWT Authentication.",
    days: [15, 16, 17, 18, 19, 20, 21],
  },
  {
    week: 4,
    title: "4-Hafta: Ma'lumotlar Bazasi va Professional Dasturlash",
    subtitle: 'PostgreSQL, Prisma, Testing, Docker va Yakuniy Loyiha',
    description:
      "PostgreSQL, Prisma ORM, CRUD arxitekturasi, ConfigModule, File Upload, Jest Testing, Docker va Blog Management System yakuniy loyihasi.",
    days: [22, 23, 24, 25, 26, 27, 28, 29, 30],
  },
];
