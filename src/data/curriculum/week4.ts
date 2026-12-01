import type { DayLesson } from '../../types/curriculum';

export const week4Days: DayLesson[] = [
  {
    dayNumber: 22,
    week: 4,
    title: 'PostgreSQL Fundamentals',
    subtitle: 'Relational databases, Primary/Foreign Keys, Relations (1:1, 1:N, M:N) va SQL',
    learningObjectives: [
      'Relyatsion ma’lumotlar bazasi (PostgreSQL) asosiy tushunchalarini bilish',
      'Primary Key (PK) va Foreign Key (FK) vazifalarini tushunish',
      'One-to-One, One-to-Many va Many-to-Many bog‘lanishlarni loyihalash',
      'Asosiy SQL CRUD buyruqlarini (SELECT, INSERT, UPDATE, DELETE) yozish',
    ],
    estimatedTime: '70 daqiqa',
    requiredKnowledge: ['1–3-Hafta bilimlari'],
    theorySections: [
      {
        id: 'pg-basics',
        title: 'Relyatsion bazalar va Jadvallararo bog‘lanishlar',
        content: [
          "PostgreSQL — dunyodagi eng kuchli va ishonchli ochiq kodli relyatsion ma'lumotlar bazasi (RDBMS). Ma'lumotlar jadvallarda (Tables), qatorlar (Rows) va ustunlar (Columns) ko'rinishida saqlanadi.",
          "Har bir qatorni unikal aniqlash uchun **Primary Key (PK)**, jadvallarni o'zaro bog'lash uchun esa **Foreign Key (FK)** ishlatiladi.",
        ],
        table: {
          headers: ['Bog‘lanish turi', 'Tavsifi', 'Misol'],
          rows: [
            ['One-to-One (1:1)', 'Bitta yozuv boshqa jadvaldagi faqat bitta yozuvga bog‘lanadi', 'User <-> Profile'],
            ['One-to-Many (1:N)', 'Bitta yozuv ko‘plab yozuvlarga ega bo‘lishi mumkin', 'User -> Posts'],
            ['Many-to-Many (M:N)', 'Ikkala tomondan ko‘plab bog‘lanish (oraliq jadval orqali)', 'Post <-> Tag'],
          ],
        },
      },
    ],
    codeExamples: [
      {
        id: 'd22-ex1',
        title: 'PostgreSQL da Users va Posts jadvallari (SQL)',
        filename: 'schema.sql',
        language: 'sql',
        code: `CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) UNIQUE NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE posts (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  content TEXT NOT NULL,
  author_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  created_at TIMESTAMP DEFAULT NOW()
);

-- SQL CRUD misollari
INSERT INTO users (name, email) VALUES ('Sardor', 'sardor@mail.uz');
SELECT id, name, email FROM users WHERE id = 1;`,
        lineExplanations: [
          {
            lineRange: '2-qator',
            codeSnippet: 'id SERIAL PRIMARY KEY',
            explanation: 'Avtomatik o‘sib boruvchi unikal asosiy kalit.',
          },
          {
            lineRange: '12-qator',
            codeSnippet: 'author_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE',
            explanation: 'Foreign Key: agar user o‘chirilsa, uning barcha postlari ham avtomatik o‘chiriladi.',
          },
        ],
      },
    ],
    realWorldExamples: [
      {
        title: 'Ma’lumotlar yaxlitligi (Data Integrity)',
        domain: 'FinTech / E-commerce',
        description:
          'Foreign Key tufayli mavjud bo‘lmagan foydalanuvchi nomidan buyurtma (Order) yaratishning iloji yo‘q — bazaning o‘zi bunga yo‘l qo‘ymaydi.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Many-to-Many bog‘lanishni oraliq jadvalsiz (junction table) qurishga urinish',
        whyWrong: 'Relyatsion bazalarda M:N bog‘lanish doimo 3-jadval (masalan, `post_tags`) orqali amalga oshiriladi.',
        solution: 'Har doim ikkita Foreign Key ga ega oraliq jadval yarating.',
      },
    ],
    practicalExercises: [
      {
        id: 'd22-p1',
        title: 'SQL CRUD mashqi',
        description: 'Yuqoridagi `users` va `posts` jadvallari uchun INSERT, SELECT JOIN va UPDATE so‘rovlarini yozing.',
        steps: [
          'Bitta user va unga tegishli 2 ta post qo‘shing.',
          '`INNER JOIN` orqali postlarni muallif ismi bilan birga oling.',
        ],
      },
    ],
    homework: {
      title: 'Blog Database Schema',
      description: 'Blog tizimi (users, posts, categories, comments) uchun to‘liq SQL schema va bog‘lanishlarni loyihalang.',
      difficulty: "O'rta",
      requirements: [
        '4 ta jadval: users, categories, posts, comments.',
        'Primary Key, Foreign Key va UNIQUE cheklovlari.',
        'ON DELETE CASCADE qoidasi.',
      ],
      expectedResult: 'To‘liq va to‘g‘ri bog‘langan SQL schema fayli.',
      checklist: [
        'Barcha PK va FK lar qo‘yildi',
        '1:N bog‘lanishlar to‘g‘ri',
        'SQL sintaksis xatosiz',
      ],
    },
    quiz: [
      {
        id: 'd22-q1',
        question: 'Jadvaldagi har bir qatorni unikal aniqlovchi ustun nima deyiladi?',
        options: ['Foreign Key', 'Primary Key', 'Index Key', 'Unique Column'],
        correctIndex: 1,
        explanation: 'Primary Key har bir yozuvni unikal identifikatsiya qiladi.',
      },
      {
        id: 'd22-q2',
        question: 'Bitta muallif ko‘plab maqolalar yozishi qaysi bog‘lanish turiga kiradi?',
        options: ['One-to-One', 'One-to-Many', 'Many-to-Many', 'Self-Join'],
        correctIndex: 1,
        explanation: '1 ta user -> N ta post (One-to-Many).',
      },
      {
        id: 'd22-q3',
        question: 'ON DELETE CASCADE nimani anglatadi?',
        options: [
          'Ota yozuv o‘chirilsa, unga bog‘langan bola yozuvlar ham o‘chiriladi',
          'O‘chirishni taqiqlaydi',
          'Jadvalni tozalaydi',
          'Faqat ID ni o‘zgartiradi',
        ],
        correctIndex: 0,
        explanation: 'CASCADE bog‘langan yozuvlarni ham avtomatik o‘chiradi.',
      },
      {
        id: 'd22-q4',
        question: 'Many-to-Many bog‘lanish SQL da qanday tashkil etiladi?',
        options: [
          'Bitta ustunda massiv saqlab',
          'Oraliq bog‘lovchi jadval (Junction table) orqali',
          'Primary Key ni o‘chirib',
          'Mumkin emas',
        ],
        correctIndex: 1,
        explanation: 'M:N bog‘lanish ikkita 1:N bog‘lanishga bo‘linib, oraliq jadval orqali quriladi.',
      },
      {
        id: 'd22-q5',
        question: 'PostgreSQL da avtomatik o‘suvchi butun sonli ID turi qaysi?',
        options: ['AUTO_INC', 'SERIAL', 'NUMBER++', 'UID'],
        correctIndex: 1,
        explanation: 'PostgreSQL da `SERIAL` (yoki `GENERATED ALWAYS AS IDENTITY`) ishlatiladi.',
      },
    ],
    summary: [
      'PostgreSQL ma’lumotlarni jadvallar va qat’iy bog‘lanishlar (PK/FK) orqali saqlaydi.',
      'To‘g‘ri loyihalangan schema kelajakdagi API samaradorligini belgilaydi.',
    ],
  },
  {
    dayNumber: 23,
    week: 4,
    title: 'Prisma ORM',
    subtitle: 'ORM konsepsiyasi, Prisma Schema, Models, Relations va Migrations',
    learningObjectives: [
      'ORM (Object-Relational Mapping) nima ekanligi va nima uchun kerakligini bilish',
      'schema.prisma fayli tuzilishi (datasource, generator, model) ni tushunish',
      'Prisma da 1:N va M:N bog‘lanishlarni yozish',
      'Prisma Migrate va PrismaService ni NestJS ga ulash',
    ],
    estimatedTime: '75 daqiqa',
    requiredKnowledge: ['22-kun (PostgreSQL)', 'TypeScript'],
    theorySections: [
      {
        id: 'prisma-intro',
        title: 'Prisma ORM nima va NestJS bilan qanday ishlaydi?',
        content: [
          "ORM (Object-Relational Mapping) — bu SQL so'rovlarini qo'lda yozmasdan, TypeScript obyektlari va metodlari orqali ma'lumotlar bazasi bilan ishlash imkonini beruvchi vosita.",
          "**Prisma** — zamonaviy TypeScript ekotizimidagi eng mashhur ORM. U `schema.prisma` faylidan kelib chiqib, 100% tipizatsiyalangan `PrismaClient` generatsiya qiladi.",
        ],
        keyPoints: [
          '`npx prisma migrate dev --name init` — sxemadagi o‘zgarishlarni bazaga qo‘llaydi.',
          '`npx prisma generate` — TypeScript tiplari bilan PrismaClient ni yangilaydi.',
          '`PrismaService extends PrismaClient` orqali NestJS ga inject qilinadi.',
        ],
      },
    ],
    codeExamples: [
      {
        id: 'd23-ex1',
        title: 'Prisma Schema: User va Post modellari',
        filename: 'prisma/schema.prisma',
        language: 'prisma',
        code: `datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

generator client {
  provider = "prisma-client-js"
}

model User {
  id        Int      @id @default(autoincrement())
  email     String   @unique
  name      String
  posts     Post[]
  createdAt DateTime @default(now())
}

model Post {
  id        Int      @id @default(autoincrement())
  title     String
  content   String
  published Boolean  @default(false)
  authorId  Int
  author    User     @relation(fields: [authorId], references: [id], onDelete: Cascade)
  createdAt DateTime @default(now())
}`,
        lineExplanations: [
          {
            lineRange: '11-12-qator',
            codeSnippet: 'id Int @id @default(autoincrement())',
            explanation: 'Primary Key va avtomatik o‘sish.',
          },
          {
            lineRange: '24-qator',
            codeSnippet: 'author User @relation(fields: [authorId], references: [id])',
            explanation: 'Post va User o‘rtasidagi One-to-Many bog‘lanish.',
          },
        ],
      },
      {
        id: 'd23-ex2',
        title: 'NestJS da PrismaService',
        filename: 'src/prisma/prisma.service.ts',
        language: 'typescript',
        code: `import { Injectable, OnModuleInit } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit {
  async onModuleInit() {
    await this.$connect();
  }
}`,
        lineExplanations: [
          {
            lineRange: '5-8-qator',
            codeSnippet: 'extends PrismaClient implements OnModuleInit',
            explanation: 'Ilova ishga tushganda bazaga ulanishni avtomatik ochadi.',
          },
        ],
      },
    ],
    realWorldExamples: [
      {
        title: 'Type-safe DB so‘rovlari',
        domain: 'Full-stack TypeScript',
        description:
          'Agar Prisma modelida `title` maydoni o‘chirilsa, butun NestJS loyihasida `tsc` darhol xato beradi — bu SQL xatolarini production ga chiqmasidan ushlaydi.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'schema.prisma ni o‘zgartirgandan keyin `prisma generate` yoki `migrate` qilmaslik',
        whyWrong: 'PrismaClient eski tiplar bilan qolib ketadi va yangi maydonlar ko‘rinmaydi.',
        solution: 'Har safar schema o‘zgarganda `npx prisma migrate dev` ni ishga tushiring.',
      },
    ],
    practicalExercises: [
      {
        id: 'd23-p1',
        title: 'PrismaService va PrismaModule',
        description: 'Global `@Global()` PrismaModule yarating, shunda uni har bir modulga qayta import qilish shart bo‘lmasin.',
        steps: [
          '`@Global()` dekoratorini PrismaModule tepasiga qo‘ying.',
          'PrismaService ni `providers` va `exports` ga qo‘shing.',
        ],
      },
    ],
    homework: {
      title: 'Blog Prisma Schema',
      description: 'User, Post, Category va Comment modellari uchun to‘liq `schema.prisma` faylini yozing.',
      difficulty: "O'rta",
      requirements: [
        'Role enum (ADMIN, USER).',
        'User -> Posts (1:N), Post -> Comments (1:N), Post <-> Category (1:N yoki M:N).',
      ],
      expectedResult: 'Migratsiyaga tayyor toza Prisma sxemasi.',
      checklist: [
        'Enum qo‘shildi',
        '@relation atributlari to‘g‘ri yozildi',
        'createdAt va updatedAt maydonlari bor',
      ],
    },
    quiz: [
      {
        id: 'd23-q1',
        question: 'Prisma da ma’lumotlar bazasi sxemasi qaysi faylda yoziladi?',
        options: ['prisma.json', 'schema.prisma', 'database.ts', 'orm.config.js'],
        correctIndex: 1,
        explanation: 'Barcha modellar va ulanish sozlamalari `prisma/schema.prisma` da yoziladi.',
      },
      {
        id: 'd23-q2',
        question: 'Sxemadagi o‘zgarishlardan yangi migratsiya yaratib bazaga qo‘llash buyrug‘i qaysi?',
        options: ['npx prisma push', 'npx prisma migrate dev', 'npx prisma start', 'npx prisma init'],
        correctIndex: 1,
        explanation: '`npx prisma migrate dev` migratsiya faylini yaratadi va bazani yangilaydi.',
      },
      {
        id: 'd23-q3',
        question: 'PrismaService ilova yonganda bazaga ulanishi uchun qaysi lifecycle hook ishlatiladi?',
        options: ['OnModuleInit', 'OnAppStart', 'CanActivate', 'AfterInit'],
        correctIndex: 0,
        explanation: 'OnModuleInit interfeysidagi `onModuleInit()` da `await this.$connect()` chaqiriladi.',
      },
      {
        id: 'd23-q4',
        question: 'Prisma modelida avtomatik o‘suvchi ID qanday yoziladi?',
        options: ['id Int @primary', 'id Int @id @default(autoincrement())', 'id Serial @key', 'id Number @auto'],
        correctIndex: 1,
        explanation: '@id va @default(autoincrement()) atributlari ishlatiladi.',
      },
      {
        id: 'd23-q5',
        question: 'PrismaModule ni barcha modullarda qayta import qilmaslik uchun qaysi dekorator qo‘yiladi?',
        options: ['@Shared()', '@Global()', '@Root()', '@ExportAll()'],
        correctIndex: 1,
        explanation: '@Global() dekoratori modulni butun ilova bo‘ylab ochiq qiladi.',
      },
    ],
    summary: [
      'Prisma ORM NestJS bilan mukammal TypeScript integratsiyasini beradi.',
      'PrismaService va @Global() PrismaModule orqali barcha servislarda bazadan oson foydalaniladi.',
    ],
  },
  {
    dayNumber: 24,
    week: 4,
    title: 'CRUD Architecture',
    subtitle: 'Service layer, Repository pattern, Pagination, Filtering va Sorting',
    learningObjectives: [
      'Prisma bilan to‘liq CRUD (Create, Read, Update, Delete) operatsiyalarini yozish',
      'Pagination (skip, take), Filtering (where) va Sorting (orderBy) ni amalga oshirish',
      'Service va Repository qatlamlari arxitekturasini tushunish',
    ],
    estimatedTime: '75 daqiqa',
    requiredKnowledge: ['23-kun (Prisma ORM)', '12-kun (Query DTO)'],
    theorySections: [
      {
        id: 'crud-arch',
        title: 'Professional CRUD: Pagination, Filtering va Sorting',
        content: [
          "Haqiqiy loyihada `findAll()` hech qachon bazadagi barcha 100,000 ta yozuvni birdan qaytarmaydi. U doimo **Pagination** (`skip` va `take`), **Filtering** (`where`) va **Sorting** (`orderBy`) bilan ishlaydi.",
          "Shuningdek, javob bilan birga `meta: { total, page, limit, totalPages }` qaytarish Frontend uchun juda qulay.",
        ],
      },
    ],
    codeExamples: [
      {
        id: 'd24-ex1',
        title: 'Prisma bilan Pagination, Search va CRUD Service',
        filename: 'src/posts/posts.service.ts',
        language: 'typescript',
        code: `import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePostDto } from './dto/create-post.dto';

@Injectable()
export class PostsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(authorId: number, dto: CreatePostDto) {
    return this.prisma.post.create({
      data: { ...dto, authorId },
    });
  }

  async findAll(page = 1, limit = 10, search?: string) {
    const skip = (page - 1) * limit;
    const where = search
      ? { title: { contains: search, mode: 'insensitive' as const } }
      : {};

    const [items, total] = await Promise.all([
      this.prisma.post.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        include: { author: { select: { id: true, name: true } } },
      }),
      this.prisma.post.count({ where }),
    ]);

    return {
      items,
      meta: { total, page, limit, totalPages: Math.ceil(total / limit) },
    };
  }

  async findOne(id: number) {
    const post = await this.prisma.post.findUnique({ where: { id } });
    if (!post) throw new NotFoundException('Maqola topilmadi');
    return post;
  }
}`,
        lineExplanations: [
          {
            lineRange: '16-19-qator',
            codeSnippet: "mode: 'insensitive'",
            explanation: 'Katta-kichik harflarga qaramasdan qidirish (Case-insensitive search).',
          },
          {
            lineRange: '21-30-qator',
            codeSnippet: 'Promise.all([findMany, count])',
            explanation: 'Ro‘yxat va umumiy sonni parallel ravishda bazadan oladi — bu tezlikni oshiradi.',
          },
          {
            lineRange: '27-qator',
            codeSnippet: 'select: { id: true, name: true }',
            explanation: 'Muallifning paroli yoki maxfiy maydonlari chiqib ketmasligi uchun faqat kerakli maydonlarni tanlaymiz.',
          },
        ],
      },
    ],
    realWorldExamples: [
      {
        title: 'N+1 muammosi va `include`',
        domain: 'Database Performance',
        description:
          'Har bir post uchun alohida query yuborish o‘rniga `include` orqali bitta so‘rovda muallif ma’lumotini olish server yuklamasini keskin kamaytiradi.',
      },
    ],
    commonMistakes: [
      {
        mistake: '`include: { author: true }` qilib parol xeshini ham API dan qaytarish',
        whyWrong: 'Xavfsizlik buziladi!',
        solution: 'Doimo `select: { id: true, name: true }` bilan faqat ochiq maydonlarni oling.',
      },
    ],
    practicalExercises: [
      {
        id: 'd24-p1',
        title: 'Update va Delete metodlarini qo‘shish',
        description: 'PostsService ga `update(id, dto)` va `remove(id)` metodlarini qo‘shing.',
        steps: [
          'Avval `await this.findOne(id)` bilan mavjudligini tekshiring.',
          'Keyin `this.prisma.post.update(...)` yoki `.delete(...)` chaqiring.',
        ],
      },
    ],
    homework: {
      title: 'Product Management CRUD Architecture',
      description: 'Mahsulotlar uchun category filter, minPrice/maxPrice oralig‘i, sorting va pagination ga ega CRUD Service yozing.',
      difficulty: "O'rta",
      requirements: [
        'PrismaService orqali create, findAll, findOne, update, remove.',
        'Pagination meta obyekti.',
        'Narx bo‘yicha saralash (asc/desc).',
      ],
      expectedResult: 'Production darajasidagi CRUD service kodi.',
      checklist: [
        'skip va take hisoblandi',
        'Promise.all ishlatildi',
        'NotFoundException tekshiruvi bor',
      ],
    },
    quiz: [
      {
        id: 'd24-q1',
        question: 'Prisma da 3-sahifa (page=3) va har sahifada 10 ta element (limit=10) bo‘lsa, `skip` nechaga teng bo‘ladi?',
        options: ['10', '20', '30', '3'],
        correctIndex: 1,
        explanation: 'Formula: `(page - 1) * limit` = `(3 - 1) * 10 = 20`.',
      },
      {
        id: 'd24-q2',
        question: 'Prisma da faqat kerakli ustunlarni (masalan parolsiz) olish uchun qaysi kalit ishlatiladi?',
        options: ['pick', 'select', 'only', 'fields'],
        correctIndex: 1,
        explanation: '`select: { id: true, name: true }` faqat ko‘rsatilgan ustunlarni qaytaradi.',
      },
      {
        id: 'd24-q3',
        question: 'Natijalarni eng yangisidan boshlab tartiblash uchun `orderBy` qanday yoziladi?',
        options: [
          "{ createdAt: 'desc' }",
          "{ createdAt: 'asc' }",
          "{ sort: 'newest' }",
          "{ order: -1 }",
        ],
        correctIndex: 0,
        explanation: '`desc` kamayish tartibida (eng yangisi birinchi) saralaydi.',
      },
      {
        id: 'd24-q4',
        question: 'Unikal ID bo‘yicha bitta yozuvni topish uchun qaysi Prisma metodi ishlatiladi?',
        options: ['findMany', 'findUnique', 'getOne', 'selectOne'],
        correctIndex: 1,
        explanation: 'findUnique unikal kalit (id, email) bo‘yicha bitta yozuvni qidiradi.',
      },
      {
        id: 'd24-q5',
        question: 'findMany va count so‘rovlarini parallel bajarish uchun JS da nima ishlatiladi?',
        options: ['Promise.all()', 'setTimeout()', 'forEach()', 'await.all()'],
        correctIndex: 0,
        explanation: 'Promise.all ikkala asinxron so‘rovni bir vaqtda yuborib, vaqtni tejaydi.',
      },
    ],
    summary: [
      'Pagination, Filtering va Sorting har bir professional CRUD API da bo‘lishi shart.',
      'select orqali maxfiy maydonlarni (parol) yashirish xavfsizlikning asosiy qoidasidir.',
    ],
  },
  {
    dayNumber: 25,
    week: 4,
    title: 'Configuration and Environment',
    subtitle: '.env, ConfigModule, ConfigService va Secrets Management',
    learningObjectives: [
      'Environment variables (.env) nima uchun kerakligini tushunish',
      '@nestjs/config dan ConfigModule va ConfigService ni sozlash',
      'Development va Production muhitlarini ajratish',
      'Joi yoki class-validator bilan .env o‘zgaruvchilarini tekshirish',
    ],
    estimatedTime: '55 daqiqa',
    requiredKnowledge: ['8-kun (Modules)', '10-kun (Services)'],
    theorySections: [
      {
        id: 'config-env',
        title: 'Nima uchun maxfiy kalitlar kodda yozilmaydi?',
        content: [
          "Ma'lumotlar bazasi paroli, JWT secret kaliti, API tokenlar hech qachon Git ga tushadigan `.ts` fayllarda yozilmasligi kerak. Buning o'rniga ular `.env` faylida (yoki server muhit o'zgaruvchilarida) saqlanadi va `.gitignore` ga qo'shiladi.",
          "NestJS da buning uchun rasmiy `@nestjs/config` paketi ishlatiladi (`ConfigModule.forRoot({ isGlobal: true })`).",
        ],
      },
    ],
    codeExamples: [
      {
        id: 'd25-ex1',
        title: 'ConfigModule va ConfigService ishlatilishi',
        filename: 'src/app.module.ts',
        language: 'typescript',
        code: `import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
  ],
})
export class AppModule {}

// Servis ichida ishlatilishi:
// constructor(private configService: ConfigService) {}
// const jwtSecret = this.configService.getOrThrow<string>('JWT_SECRET');`,
        lineExplanations: [
          {
            lineRange: '6-9-qator',
            codeSnippet: 'ConfigModule.forRoot({ isGlobal: true })',
            explanation: 'ConfigService ni barcha modullarda import qilmasdan ishlatish imkonini beradi.',
          },
          {
            lineRange: '16-qator',
            codeSnippet: "this.configService.getOrThrow<string>('JWT_SECRET')",
            explanation: 'Agar .env da JWT_SECRET yo‘q bo‘lsa, dastur boshlanishidayoq aniq xato beradi.',
          },
        ],
      },
    ],
    realWorldExamples: [
      {
        title: '.env.example shabloni',
        domain: 'Team Collaboration',
        description:
          'Haqiqiy `.env` fayli `.gitignore` ga qo‘shiladi, lekin jamoaning boshqa a’zolari qanday kalitlar kerakligini bilishi uchun qiymatlarsiz `.env.example` fayli Git ga yuklanadi.',
      },
    ],
    commonMistakes: [
      {
        mistake: '.env faylini GitHub ga push qilib yuborish',
        whyWrong: 'Barcha parollar va JWT kalitlari ommaga ochilib qoladi.',
        solution: 'Loyiha boshlanishidayoq `.gitignore` da `.env` borligini tekshiring.',
      },
    ],
    practicalExercises: [
      {
        id: 'd25-p1',
        title: 'PORT va JWT_SECRET ni .env dan o‘qish',
        description: 'main.ts da `ConfigService` orqali PORT ni o‘qib serverni ishga tushiring.',
        steps: [
          '`const configService = app.get(ConfigService);`',
          '`const port = configService.get<number>("PORT") ?? 3000;`',
          '`await app.listen(port);`',
        ],
      },
    ],
    homework: {
      title: 'Environment Configuration strukturasi',
      description: 'Development va Production uchun `.env.example` hamda `ConfigModule` sozlamasini yarating.',
      difficulty: 'Oson',
      requirements: [
        'PORT, DATABASE_URL, JWT_SECRET, JWT_EXPIRES_IN o‘zgaruvchilari.',
        'ConfigModule.forRoot({ isGlobal: true }).',
      ],
      expectedResult: 'Xavfsiz konfiguratsiya tuzilmasi.',
      checklist: [
        '.env.example yaratildi',
        'ConfigService.getOrThrow ishlatildi',
        '.gitignore ga .env qo‘shildi',
      ],
    },
    quiz: [
      {
        id: 'd25-q1',
        question: 'NestJS da `.env` faylini o‘qish uchun qaysi rasmiy paket ishlatiladi?',
        options: ['@nestjs/env', '@nestjs/config', '@nestjs/dotenv', 'nest-secrets'],
        correctIndex: 1,
        explanation: '@nestjs/config rasmiy paket bo‘lib, ichida dotenv dan foydalanadi.',
      },
      {
        id: 'd25-q2',
        question: '`ConfigModule.forRoot({ isGlobal: true })` nimani ta’minlaydi?',
        options: [
          'ConfigService barcha modullarda qayta importsiz ishlaydi',
          '.env faylini ommaviy qiladi',
          'Serverni global IP ga chiqaradi',
          'Parollarni shifrlaydi',
        ],
        correctIndex: 0,
        explanation: 'isGlobal: true uni global modulga aylantiradi.',
      },
      {
        id: 'd25-q3',
        question: 'Agar majburiy env o‘zgaruvchi topilmasa xato otishi uchun qaysi metod ishlatiladi?',
        options: ['get()', 'getOrThrow()', 'mustGet()', 'find()'],
        correctIndex: 1,
        explanation: 'getOrThrow() kalit topilmasa darhol exception otadi.',
      },
      {
        id: 'd25-q4',
        question: 'Qaysi fayl Git ga yuklanishi KERAK EMAS?',
        options: ['.env.example', 'package.json', '.env', 'tsconfig.json'],
        correctIndex: 2,
        explanation: '.env maxfiy kalitlarni saqlaydi, shuning uchun .gitignore da turishi shart.',
      },
      {
        id: 'd25-q5',
        question: 'main.ts da ConfigService ni olish uchun qaysi metod ishlatiladi?',
        options: ['app.get(ConfigService)', 'new ConfigService()', 'ConfigService.init()', 'app.config()'],
        correctIndex: 0,
        explanation: 'app.get(ConfigService) DI konteynerdan tayyor instansiyani oladi.',
      },
    ],
    summary: [
      'Maxfiy kalitlar kodda emas, .env da saqlanadi.',
      'ConfigModule va ConfigService muhit sozlamalarini xavfsiz boshqaradi.',
    ],
  },
  {
    dayNumber: 26,
    week: 4,
    title: 'File Upload and Storage',
    subtitle: 'Multipart/form-data, FileInterceptor, Multer va File Validation',
    learningObjectives: [
      'HTTP orqali fayl yuklash (multipart/form-data) qanday ishlashini bilish',
      'FileInterceptor va @UploadedFile() dekoratoridan foydalanish',
      'Fayl hajmi va turini (ParseFilePipe, MaxFileSizeValidator, FileTypeValidator) cheklash',
      'Local disk va Cloud Storage (AWS S3 / Cloudflare R2) farqini tushunish',
    ],
    estimatedTime: '65 daqiqa',
    requiredKnowledge: ['17-kun (Interceptors)', '15-kun (Pipes)'],
    theorySections: [
      {
        id: 'file-upload',
        title: 'FileInterceptor va Multer',
        content: [
          "Fayllar (rasm, PDF) JSON ichida emas, balki `multipart/form-data` formatida yuboriladi. NestJS Express da buning uchun `Multer` kutubxonasiga asoslangan `FileInterceptor` dan foydalanadi.",
          "Faylni yuklashda albatta uning hajmini (masalan, max 2MB) va turini (masalan, faqat `.png`, `.jpg`) tekshirish kerak — bu serverni zararli fayllardan himoya qiladi.",
        ],
      },
    ],
    codeExamples: [
      {
        id: 'd26-ex1',
        title: 'Rasm yuklash va ParseFilePipe bilan tekshirish',
        filename: 'src/files/files.controller.ts',
        language: 'typescript',
        code: `import {
  Controller,
  Post,
  UploadedFile,
  UseInterceptors,
  ParseFilePipe,
  MaxFileSizeValidator,
  FileTypeValidator,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';

@Controller('files')
export class FilesController {
  @Post('upload')
  @UseInterceptors(FileInterceptor('file'))
  uploadFile(
    @UploadedFile(
      new ParseFilePipe({
        validators: [
          new MaxFileSizeValidator({ maxSize: 2 * 1024 * 1024 }), // 2MB
          new FileTypeValidator({ fileType: '.(png|jpeg|jpg)' }),
        ],
      }),
    )
    file: Express.Multer.File,
  ) {
    return {
      originalName: file.originalname,
      size: file.size,
      mimetype: file.mimetype,
    };
  }
}`,
        lineExplanations: [
          {
            lineRange: '15-qator',
            codeSnippet: "@UseInterceptors(FileInterceptor('file'))",
            explanation: 'Form-data dagi `file` nomli maydondan faylni qabul qiladi.',
          },
          {
            lineRange: '18-23-qator',
            codeSnippet: 'new ParseFilePipe({ validators: [...] })',
            explanation: 'Fayl hajmi 2MB dan oshmasligini va faqat rasm ekanligini tekshiradi.',
          },
        ],
      },
    ],
    realWorldExamples: [
      {
        title: 'Cloud Storage (S3 / MinIO)',
        domain: 'Production Scaling',
        description:
          'Production da fayllar server diskiga emas, AWS S3 yoki Cloudflare R2 ga yuklanadi va bazada faqat faylning URL manzili saqlanadi.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Fayl hajmi va turini tekshirmasdan saqlash',
        whyWrong: 'Hujumchi 10GB lik fayl yoki zararli skript yuklab serverni ishdan chiqarishi mumkin.',
        solution: 'Har doim MaxFileSizeValidator va FileTypeValidator qo‘ying.',
      },
    ],
    practicalExercises: [
      {
        id: 'd26-p1',
        title: 'Post muqova rasmini yuklash',
        description: 'FilesController da diskStorage sozlab, yuklangan faylga unikal nom bering.',
        steps: [
          '`diskStorage({ destination: "./uploads", filename: ... })` ni FileInterceptor ga bering.',
        ],
      },
    ],
    homework: {
      title: 'File Upload Architecture',
      description: 'Avatar yuklash endpointi va fayl validatsiyasi arxitekturasini yozing.',
      difficulty: "O'rta",
      requirements: [
        'Max 1MB cheklovi.',
        'Faqat jpg/png/webp formatlari.',
        'Fayl nomi takrorlanmasligi uchun UUID yoki timestamp qo‘shish.',
      ],
      expectedResult: 'Xavfsiz fayl yuklash controlleri.',
      checklist: [
        'FileInterceptor ishlatildi',
        'ParseFilePipe qo‘yildi',
        'Unikal fayl nomi strategiyasi yozildi',
      ],
    },
    quiz: [
      {
        id: 'd26-q1',
        question: 'Fayl yuklashda HTTP Content-Type qanday bo‘ladi?',
        options: ['application/json', 'multipart/form-data', 'text/plain', 'application/xml'],
        correctIndex: 1,
        explanation: 'Binar fayllar multipart/form-data formatida yuboriladi.',
      },
      {
        id: 'd26-q2',
        question: 'Bitta faylni qabul qilish uchun qaysi interceptor ishlatiladi?',
        options: ['UploadInterceptor', 'FileInterceptor', 'MulterGuard', 'FilesPipe'],
        correctIndex: 1,
        explanation: 'Bitta fayl uchun `FileInterceptor`, bir nechta fayl uchun `FilesInterceptor` ishlatiladi.',
      },
      {
        id: 'd26-q3',
        question: 'Yuklangan fayl obyektini metod parametrida olish dekoratori qaysi?',
        options: ['@Body()', '@UploadedFile()', '@File()', '@Param()'],
        correctIndex: 1,
        explanation: '@UploadedFile() dekoratori Multer fayl obyektini beradi.',
      },
      {
        id: 'd26-q4',
        question: 'Fayl hajmini cheklash uchun NestJS qaysi validatorni beradi?',
        options: ['FileLimitValidator', 'MaxFileSizeValidator', 'SizePipe', 'ByteValidator'],
        correctIndex: 1,
        explanation: 'ParseFilePipe ichida `MaxFileSizeValidator` ishlatiladi.',
      },
      {
        id: 'd26-q5',
        question: 'Production ilovalarda fayllarni qayerga saqlash tavsiya etiladi?',
        options: [
          'src/ papkasiga',
          'Cloud Object Storage (AWS S3, R2) ga',
          'localStorage ga',
          'package.json ga',
        ],
        correctIndex: 1,
        explanation: 'Cloud storage server xotirasini to‘ldirmaydi va kengaytirishga (scaling) xalaqit bermaydi.',
      },
    ],
    summary: [
      'FileInterceptor va ParseFilePipe yordamida xavfsiz fayl yuklash oson tashkil qilinadi.',
      'Production tizimlarda Cloud Storage (S3/R2) dan foydalanish eng yaxshi amaliyotdir.',
    ],
  },
  {
    dayNumber: 27,
    week: 4,
    title: 'Testing',
    subtitle: 'Unit Testing, Integration, E2E Testing, Jest va Mocking Dependencies',
    learningObjectives: [
      'Unit, Integration va E2E (End-to-End) testlar farqini bilish',
      'NestJS da `Test.createTestingModule()` dan foydalanish',
      'Jest yordamida Service larni va bog‘liqliklarni Mock qilish',
    ],
    estimatedTime: '75 daqiqa',
    requiredKnowledge: ['10-kun (DI & Services)', '24-kun (CRUD)'],
    theorySections: [
      {
        id: 'testing-types',
        title: 'Testlash turlari va Jest',
        content: [
          "NestJS standart sifatida **Jest** testlash freymvorki va **Supertest** (E2E uchun) bilan birga keladi.",
          "**Unit Test** — bitta klass yoki funksiyani (masalan, `UsersService`) tashqi bog'liqliklarsiz (bazani mock qilib) alohida tekshiradi. **E2E Test** esa haqiqiy HTTP so'rov yuborib, butun ilova oqimini tekshiradi.",
        ],
        keyPoints: [
          '`npm run test` — barcha `.spec.ts` unit testlarni ishga tushiradi.',
          '`npm run test:e2e` — `test/*.e2e-spec.ts` fayllarini ishga tushiradi.',
          'Mocking — haqiqiy PrismaService o‘rniga soxta `jest.fn()` obyektini berish.',
        ],
      },
    ],
    codeExamples: [
      {
        id: 'd27-ex1',
        title: 'UsersService uchun Jest Unit Test',
        filename: 'src/users/users.service.spec.ts',
        language: 'typescript',
        code: `import { Test, TestingModule } from '@nestjs/testing';
import { UsersService } from './users.service';
import { PrismaService } from '../prisma/prisma.service';
import { NotFoundException } from '@nestjs/common';

describe('UsersService', () => {
  let service: UsersService;

  const mockPrisma = {
    user: {
      findUnique: jest.fn(),
    },
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UsersService,
        { provide: PrismaService, useValue: mockPrisma },
      ],
    }).compile();

    service = module.get<UsersService>(UsersService);
  });

  it('foydalanuvchi topilmasa NotFoundException otishi kerak', async () => {
    mockPrisma.user.findUnique.mockResolvedValue(null);
    await expect(service.findOne(999)).rejects.toThrow(NotFoundException);
  });
});`,
        lineExplanations: [
          {
            lineRange: '9-13-qator',
            codeSnippet: 'const mockPrisma = { user: { findUnique: jest.fn() } };',
            explanation: 'Haqiqiy ma’lumotlar bazasiga ulanmaslik uchun PrismaService ning soxta (mock) nusxasini yaratamiz.',
          },
          {
            lineRange: '19-qator',
            codeSnippet: '{ provide: PrismaService, useValue: mockPrisma }',
            explanation: 'NestJS DI tizimiga PrismaService so‘ralganda mockPrisma ni berishni aytamiz.',
          },
          {
            lineRange: '26-29-qator',
            codeSnippet: 'expect(service.findOne(999)).rejects.toThrow(NotFoundException)',
            explanation: 'Baza null qaytarganda servisimiz NotFoundException otishini tekshiramiz.',
          },
        ],
      },
    ],
    realWorldExamples: [
      {
        title: 'CI/CD da avtomatik testlar',
        domain: 'DevOps / QA',
        description:
          'GitHub Actions da har bir Pull Request ochilganda `npm run test` avtomatik ishga tushadi; agar bitta test yiqilsa, kod main branch ga qo‘shilmaydi.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Unit testda haqiqiy bazaga ulanish',
        whyWrong: 'Unit testlar sekinlashadi va tashqi bazaga bog‘liq bo‘lib qoladi.',
        solution: 'Unit testda doimo PrismaService ni `useValue` bilan mock qiling.',
      },
    ],
    practicalExercises: [
      {
        id: 'd27-p1',
        title: 'Muvaffaqiyatli holat uchun test yozish',
        description: 'mockPrisma.user.findUnique.mockResolvedValue({ id: 1, name: "Ali" }) holati uchun test qo‘shing.',
        steps: [
          '`expect(await service.findOne(1)).toEqual({ id: 1, name: "Ali" })` yozing.',
        ],
      },
    ],
    homework: {
      title: 'UsersService uchun to‘liq testlar',
      description: 'UsersService ning `create`, `findAll` va `findOne` metodlari uchun kamida 4 ta Jest unit test yozing.',
      difficulty: "O'rta",
      requirements: [
        'Test.createTestingModule() dan foydalanish.',
        'PrismaService ni mock qilish.',
        'Ham ijobiy (success), ham xato (NotFoundException) holatlarini tekshirish.',
      ],
      expectedResult: 'Barcha testlari yashil (PASS) chiqadigan `.spec.ts` fayl.',
      checklist: [
        'Mock obyekt yaratildi',
        'beforeEach sozlandi',
        'Kamida 4 ta it() bloki yozildi',
      ],
    },
    quiz: [
      {
        id: 'd27-q1',
        question: 'NestJS da standart testlash freymvorki qaysi?',
        options: ['Mocha', 'Jest', 'Jasmine', 'Cypress'],
        correctIndex: 1,
        explanation: 'NestJS loyihalarida Jest standart sifatida sozlangan bo‘ladi.',
      },
      {
        id: 'd27-q2',
        question: 'Test muhitida modul yaratish uchun qaysi klass ishlatiladi?',
        options: ['NestFactory', 'Test.createTestingModule()', 'ModuleBuilder', 'MockFactory'],
        correctIndex: 1,
        explanation: '@nestjs/testing dan `Test.createTestingModule()` ishlatiladi.',
      },
      {
        id: 'd27-q3',
        question: 'Unit testda haqiqiy servis o‘rniga soxta obyekt berish uchun qaysi kalit ishlatiladi?',
        options: ['useMock', 'useValue', 'useFake', 'replaceWith'],
        correctIndex: 1,
        explanation: '`{ provide: RealService, useValue: mockObject }` ko‘rinishida beriladi.',
      },
      {
        id: 'd27-q4',
        question: 'Asinxron funksiya xato otishini Jest da qanday tekshiramiz?',
        options: [
          'expect(fn()).toThrow()',
          'await expect(fn()).rejects.toThrow()',
          'expect(fn()).error()',
          'try/catch bilan',
        ],
        correctIndex: 1,
        explanation: 'Promise rad etilishini tekshirish uchun `.rejects.toThrow(...)` ishlatiladi.',
      },
      {
        id: 'd27-q5',
        question: 'E2E (End-to-End) testlar nimani tekshiradi?',
        options: [
          'Faqat bitta funksiyani',
          'Haqiqiy HTTP so‘rov yuborib, butun ilova (Routing, Guard, Pipe, Service) ishlashini',
          'Faqat CSS ni',
          'Faqat Docker faylini',
        ],
        correctIndex: 1,
        explanation: 'E2E testlar tizimni foydalanuvchi ko‘zi bilan to‘liq tekshiradi.',
      },
    ],
    summary: [
      'Unit testlar kod sifatini va refaktoring paytida xavfsizlikni ta’minlaydi.',
      'NestJS ning DI arxitekturasi bog‘liqliklarni mock qilishni juda osonlashtiradi.',
    ],
  },
  {
    dayNumber: 28,
    week: 4,
    title: 'Docker and Deployment',
    subtitle: 'Docker Images, Containers, Dockerfile, Docker Compose va CI/CD asoslari',
    learningObjectives: [
      'Docker nima ekanligi va "Mening kompyuterimda ishlayapti" muammosini qanday hal qilishini tushunish',
      'NestJS ilovasi uchun multi-stage Dockerfile yozish',
      'NestJS + PostgreSQL ni Docker Compose bilan birga ishga tushirish',
      'Production deployment va CI/CD asosiy tushunchalarini bilish',
    ],
    estimatedTime: '70 daqiqa',
    requiredKnowledge: ['25-kun (Environment)', '22-kun (PostgreSQL)'],
    theorySections: [
      {
        id: 'docker-basics',
        title: 'Docker: Image, Container va Multi-stage Build',
        content: [
          "**Docker** — ilovani va uning barcha bog'liqliklarini (Node.js versiyasi, kutubxonalar) bitta izolyatsiyalangan **Container** ichiga qadoqlash vositasi. **Image** — bu shablon (klass kabi), **Container** esa o'sha shablondan ishga tushirilgan nusxa (obyekt kabi).",
          "NestJS ni production ga tayyorlashda **Multi-stage Dockerfile** ishlatiladi: 1-bosqichda TypeScript `dist/` papkaga kompilyatsiya qilinadi, 2-bosqichda esa faqat `dist/` va production kutubxonalar olinadi — bu image hajmini bir necha barobar kichraytiradi.",
        ],
      },
    ],
    codeExamples: [
      {
        id: 'd28-ex1',
        title: 'NestJS uchun Multi-stage Dockerfile',
        filename: 'Dockerfile',
        language: 'docker',
        code: `# 1-bosqich: Build
FROM node:22-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# 2-bosqich: Production
FROM node:22-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev
COPY --from=builder /app/dist ./dist
EXPOSE 3000
CMD ["node", "dist/main.js"]`,
        lineExplanations: [
          {
            lineRange: '2-7-qator',
            codeSnippet: 'FROM node:22-alpine AS builder ... RUN npm run build',
            explanation: 'TypeScript kodini JavaScript ga (dist/) kompilyatsiya qiladi.',
          },
          {
            lineRange: '10-16-qator',
            codeSnippet: 'COPY --from=builder /app/dist ./dist',
            explanation: 'Faqat tayyor kompilyatsiya qilingan kodni oladi va `node dist/main.js` bilan ishga tushiradi.',
          },
        ],
      },
      {
        id: 'd28-ex2',
        title: 'Docker Compose (NestJS + PostgreSQL)',
        filename: 'docker-compose.yml',
        language: 'yaml',
        code: `services:
  postgres:
    image: postgres:16-alpine
    environment:
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: secret
      POSTGRES_DB: blog_db
    ports:
      - "5432:5432"

  api:
    build: .
    ports:
      - "3000:3000"
    depends_on:
      - postgres
    environment:
      DATABASE_URL: postgresql://postgres:secret@postgres:5432/blog_db`,
        lineExplanations: [
          {
            lineRange: '2-9-qator',
            codeSnippet: 'postgres: image: postgres:16-alpine',
            explanation: 'PostgreSQL ma’lumotlar bazasi konteynerini ko‘taradi.',
          },
          {
            lineRange: '18-qator',
            codeSnippet: '@postgres:5432',
            explanation: 'Docker tarmog‘ida localhost emas, servis nomi (`postgres`) host sifatida ishlatiladi.',
          },
        ],
      },
    ],
    realWorldExamples: [
      {
        title: 'Bir buyruq bilan ishga tushirish',
        domain: 'DevOps',
        description:
          '`docker compose up -d` buyrug‘i orqali yangi dasturchi kompyuteriga PostgreSQL ni alohida o‘rnatmasdan butun loyihani 10 soniyada ishga tushira oladi.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Docker Compose ichida DATABASE_URL da `localhost` yozish',
        whyWrong: 'Konteyner ichidagi `localhost` uning o‘ziga ishora qiladi, PostgreSQL konteyneriga emas.',
        solution: 'Servis nomidan foydalaning: `@postgres:5432`.',
      },
    ],
    practicalExercises: [
      {
        id: 'd28-p1',
        title: '.dockerignore yaratish',
        description: '`node_modules`, `.git`, `.env`, `dist` papkalarini Docker build kontekstidan chiqarib tashlang.',
        steps: [
          'Loyiha ildizida `.dockerignore` faylini oching va keraksiz papkalarni yozing.',
        ],
      },
    ],
    homework: {
      title: 'Deployment arxitekturasi',
      description: 'NestJS + PostgreSQL loyihasi uchun Dockerfile, docker-compose.yml va CI/CD (GitHub Actions) bosqichlarini yozing.',
      difficulty: "O'rta",
      requirements: [
        'Multi-stage Dockerfile.',
        'docker-compose.yml (postgres + api).',
        'CI/CD bosqichlari: Lint -> Test -> Build -> Deploy.',
      ],
      expectedResult: 'Production ga tayyor konteynerlashtirish rejasi.',
      checklist: [
        'Multi-stage Dockerfile yozildi',
        'Docker Compose da servis nomi ishlatildi',
        'CI/CD ketma-ketligi tasvirlandi',
      ],
    },
    quiz: [
      {
        id: 'd28-q1',
        question: 'Docker da `Image` va `Container` o‘rtasidagi farq nima?',
        options: [
          'Image — o‘zgarmas shablon, Container — o‘sha shablondan ishga tushgan nusxa',
          'Ikkalasi bir xil',
          'Container faqat Windows da ishlaydi',
          'Image faqat rasm saqlaydi',
        ],
        correctIndex: 0,
        explanation: 'Image klassga, Container esa klassdan olingan obyektga o‘xshaydi.',
      },
      {
        id: 'd28-q2',
        question: 'Multi-stage Dockerfile ning asosiy foydasi nimada?',
        options: [
          'Yakuniy image hajmini kichraytirish va dev-kutubxonalarni olib tashlash',
          'Kodni sekinlashtirish',
          'PostgreSQL ni o‘chirish',
          'Portlarni yopish',
        ],
        correctIndex: 0,
        explanation: 'Production image da faqat kerakli `dist/` va runtime kutubxonalar qoladi.',
      },
      {
        id: 'd28-q3',
        question: 'Docker Compose da ikkita konteyner bir-biri bilan qanday manzil orqali bog‘lanadi?',
        options: ['127.0.0.1', 'Servis nomi (masalan, `postgres`) orqali', 'localhost', 'MAC manzil orqali'],
        correctIndex: 1,
        explanation: 'Docker Compose umumiy tarmoq yaratadi va servis nomlari DNS sifatida ishlaydi.',
      },
      {
        id: 'd28-q4',
        question: '`node_modules` ni Docker build paytida nusxalamaslik uchun qaysi fayl ishlatiladi?',
        options: ['.gitignore', '.dockerignore', '.npmignore', 'tsconfig.json'],
        correctIndex: 1,
        explanation: '.dockerignore fayli Docker kontekstidan keraksiz papkalarni chiqarib tashlaydi.',
      },
      {
        id: 'd28-q5',
        question: 'CI/CD da `CI` (Continuous Integration) nimani anglatadi?',
        options: [
          'Har bir kod o‘zgarishida avtomatik build va testlarni ishga tushirish',
          'Serverni qo‘lda o‘chirish',
          'Dizayn chizish',
          'Bazani qo‘lda tozalash',
        ],
        correctIndex: 0,
        explanation: 'CI kod sifatini avtomatik tekshirish jarayonidir.',
      },
    ],
    summary: [
      'Docker ilovani istalgan serverda bir xil muhitda ishga tushirishni kafolatlaydi.',
      'Docker Compose bir nechta servislarni (NestJS + PostgreSQL) bitta buyruq bilan boshqaradi.',
    ],
  },
  {
    dayNumber: 29,
    week: 4,
    title: 'Final Project Architecture: Blog Management System',
    subtitle: 'To‘liq Blog tizimi arxitekturasi, modullar, DB schema, API va Xavfsizlik',
    isFinalProjectDay: true,
    learningObjectives: [
      '30 kunlik bilimlarni bitta yirik loyiha arxitekturasida birlashtirish',
      'Blog Management System ning modullari, Prisma sxemasi va endpointlarini loyihalash',
      'Authentication, RBAC, Validation, File Upload va Error Handling oqimlarini rejalashtirish',
    ],
    estimatedTime: '90 daqiqa',
    requiredKnowledge: ['1–28-kunlarning barchasi'],
    theorySections: [
      {
        id: 'fp-overview',
        title: 'Yakuniy Loyiha: Blog Management System',
        content: [
          "Bugun biz barcha o'rgangan texnologiyalarimizni birlashtiruvchi **Blog Management System** backend arxitekturasini loyihalaymiz. Bu loyiha Junior/Middle Backend dasturchi portfoliosi uchun ideal namuna hisoblanadi.",
        ],
        table: {
          headers: ['Modul', 'Vazifasi', 'Asosiy Endpointlar'],
          rows: [
            ['AuthModule', 'Register, Login, JWT Access/Refresh', 'POST /auth/register, /auth/login'],
            ['UsersModule', 'Profil, Foydalanuvchilar boshqaruvi (Admin)', 'GET /users/me, PATCH /users/:id'],
            ['PostsModule', 'Maqolalar CRUD, Pagination, Search', 'GET/POST /posts, PATCH/DELETE /posts/:id'],
            ['CategoriesModule', 'Kategoriyalar (Admin)', 'GET/POST /categories'],
            ['CommentsModule', 'Maqolalarga izoh qoldirish', 'POST /posts/:id/comments'],
            ['FilesModule', 'Maqola rasmini yuklash', 'POST /files/upload'],
          ],
        },
      },
    ],
    codeExamples: [
      {
        id: 'd29-ex1',
        title: 'Blog Management System — Papka strukturasi',
        filename: 'project-structure.txt',
        language: 'bash',
        code: `src/
├── main.ts
├── app.module.ts
├── common/
│   ├── decorators/ (current-user.decorator.ts, roles.decorator.ts)
│   ├── filters/    (http-exception.filter.ts)
│   ├── guards/     (jwt-auth.guard.ts, roles.guard.ts)
│   └── interceptors/ (transform.interceptor.ts)
├── prisma/         (prisma.module.ts, prisma.service.ts)
├── auth/           (auth.module.ts, auth.controller.ts, auth.service.ts, dto/)
├── users/          (users.module.ts, users.controller.ts, users.service.ts, dto/)
├── posts/          (posts.module.ts, posts.controller.ts, posts.service.ts, dto/)
├── categories/     (categories.module.ts, ...)
├── comments/       (comments.module.ts, ...)
└── files/          (files.module.ts, files.controller.ts)`,
        lineExplanations: [
          {
            lineRange: '4-8-qator',
            codeSnippet: 'common/',
            explanation: 'Butun loyihada qayta ishlatiladigan Guard, Filter, Interceptor va Decoratorlar.',
          },
          {
            lineRange: '10-15-qator',
            codeSnippet: 'auth/, users/, posts/, categories/, comments/, files/',
            explanation: 'Har bir biznes sohasi mustaqil Feature Module sifatida ajratilgan.',
          },
        ],
      },
    ],
    realWorldExamples: [
      {
        title: 'Resource Ownership tekshiruvi',
        domain: 'Authorization',
        description:
          'Oddiy foydalanuvchi faqat O‘ZI yozgan maqolani tahrirlashi yoki o‘chirishi mumkin (`post.authorId === currentUser.id || currentUser.role === "ADMIN"`).',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Barcha endpointlarni ochiq qoldirish yoki ownership tekshirmaslik',
        whyWrong: 'Bitta foydalanuvchi boshqa foydalanuvchining maqolasini o‘chirib yuborishi mumkin.',
        solution: 'Service da `post.authorId !== userId` bo‘lsa `ForbiddenException` oting.',
      },
    ],
    practicalExercises: [
      {
        id: 'd29-p1',
        title: 'API va DB dizaynini yakunlash',
        description: 'Yakuniy Loyiha sahifasidagi barcha talablarni ko‘rib chiqib, o‘z loyihangiz rejasini tuzing.',
        steps: [
          'Prisma schema da User, Post, Category, Comment modellarini yozing.',
          'Har bir endpoint uchun kerakli Guard va DTO larni belgilang.',
        ],
      },
    ],
    homework: {
      title: 'Blog Management System Arxitektura Hujjati',
      description: 'Yakuniy loyiha uchun to‘liq module diagrammasi, Prisma schema, API ro‘yxati va Dockerfile tayyorlang.',
      difficulty: 'Qiyin',
      requirements: [
        '6 ta modul strukturasi.',
        'To‘liq Prisma schema.',
        'Auth + Roles + Ownership xavfsizlik qoidalari.',
        'Dockerfile va docker-compose.yml.',
      ],
      expectedResult: 'Amalga oshirishga 100% tayyor loyiha arxitekturasi.',
      checklist: [
        'Modullar aniq ajratildi',
        'DB bog‘lanishlari to‘g‘ri',
        'Xavfsizlik qatlamlari rejalashtirildi',
      ],
    },
    quiz: [
      {
        id: 'd29-q1',
        question: 'Foydalanuvchi faqat o‘zining maqolasini o‘chira olishini tekshirish nima deyiladi?',
        options: ['Authentication', 'Resource Ownership (Authorization)', 'Validation', 'Serialization'],
        correctIndex: 1,
        explanation: 'Foydalanuvchi resurs egasi ekanligini tekshirish authorization ning muhim qismidir.',
      },
      {
        id: 'd29-q2',
        question: 'Loyiha bo‘ylab umumiy Guard va Filterlar odatda qaysi papkada saqlanadi?',
        options: ['src/common/', 'src/public/', 'src/assets/', 'test/'],
        correctIndex: 0,
        explanation: 'NestJS loyihalarida umumiy yordamchi qatlamlar `src/common/` da saqlanadi.',
      },
      {
        id: 'd29-q3',
        question: 'Blog tizimida Post va Category o‘rtasida 1:N bog‘lanish bo‘lsa, `categoryId` qaysi jadvalda turadi?',
        options: ['Category jadvalida', 'Post jadvalida', 'User jadvalida', 'Comment jadvalida'],
        correctIndex: 1,
        explanation: 'One-to-Many bog‘lanishda Foreign Key "Many" tomonida (Post da) saqlanadi.',
      },
      {
        id: 'd29-q4',
        question: 'Maqolalarni qidirish va sahifalash uchun qaysi HTTP metod va parametr ishlatiladi?',
        options: ['POST + @Body()', 'GET + @Query()', 'PUT + @Param()', 'DELETE + @Headers()'],
        correctIndex: 1,
        explanation: 'Qidiruv va pagination GET so‘rovida @Query() orqali yuboriladi.',
      },
      {
        id: 'd29-q5',
        question: 'Parolni DTO dan qaytayotgan User javobidan olib tashlash uchun Prisma da nima ishlatiladi?',
        options: ['select (parolsiz maydonlarni tanlash)', 'delete user.password har safar qo‘lda', 'encrypt', 'hide()'],
        correctIndex: 0,
        explanation: 'Prisma `select` orqali bazadan parolni umuman olib kelmaslik eng toza va xavfsiz usul.',
      },
    ],
    summary: [
      'Siz 29-kunda to‘liq real-world Blog Management System arxitekturasini loyihaladingiz.',
      'Ertaga — 30-kunda yakuniy imtihon va bitiruv hisoboti!',
    ],
  },
  {
    dayNumber: 30,
    week: 4,
    title: 'YAKUNIY IMTIHON (Final Assessment)',
    subtitle: '30 ta nazariy va amaliy savol, yakuniy loyiha tekshiruvi va bitiruv hisoboti',
    isFinalAssessmentDay: true,
    learningObjectives: [
      '30 kunlik barcha NestJS, TypeScript, Database, Auth va Docker bilimlarini yakuniy sinovdan o‘tkazish',
      '30 ta yakuniy test savolida kamida 80% natija qayd etish',
      'Shaxsiy yakuniy o‘zlashtirish hisobotini (Final Learning Report) olish',
    ],
    estimatedTime: '120 daqiqa',
    requiredKnowledge: ['1–29-kunlarning barchasi'],
    theorySections: [
      {
        id: 'final-overview',
        title: 'Tabriklaymiz! 30-kunga yetib keldingiz',
        content: [
          "Siz 30 kun davomida Node.js va TypeScript asoslaridan boshlab, NestJS ning barcha qatlamlari (Modules, Controllers, Services, DI, DTO, Middleware, Pipes, Guards, Interceptors, Exception Filters), JWT Authentication, PostgreSQL, Prisma ORM, Jest Testing va Docker gacha bo'lgan yo'lni bosib o'tdingiz.",
          "Quyidagi 30 ta savoldan iborat Yakuniy Imtihonni topshiring va 'Yakuniy Loyiha' bo'limidan o'zingizning bitiruv hisobotingizni ko'ring!",
        ],
      },
    ],
    codeExamples: [
      {
        id: 'd30-ex1',
        title: 'Production-ready main.ts namunasi',
        filename: 'src/main.ts',
        language: 'typescript',
        code: `import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { AppModule } from './app.module';
import { HttpExceptionFilter } from './common/filters/http-exception.filter';
import { TransformInterceptor } from './common/interceptors/transform.interceptor';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.setGlobalPrefix('api/v1');
  app.enableCors();
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );
  app.useGlobalFilters(new HttpExceptionFilter());
  app.useGlobalInterceptors(new TransformInterceptor());

  const config = app.get(ConfigService);
  const port = config.get<number>('PORT') ?? 3000;
  await app.listen(port);
}
bootstrap();`,
        lineExplanations: [
          {
            lineRange: '11-12-qator',
            codeSnippet: "app.setGlobalPrefix('api/v1'); app.enableCors();",
            explanation: 'Barcha endpointlarga `/api/v1` prefiksini qo‘shadi va Frontend uchun CORS ni yoqadi.',
          },
          {
            lineRange: '13-21-qator',
            codeSnippet: 'useGlobalPipes, useGlobalFilters, useGlobalInterceptors',
            explanation: 'Validatsiya, Xatolarni ushlash va Javoblarni standartlashtirishni global darajada yoqadi.',
          },
        ],
      },
    ],
    realWorldExamples: [
      {
        title: 'Keyingi qadamlar (Roadmap dan keyin)',
        domain: 'Career Growth',
        description:
          'Endi siz Swagger (OpenAPI), Redis Caching, BullMQ (Queues), WebSockets (Socket.io) va Microservices mavzularini osonlik bilan o‘rganishingiz mumkin.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'O‘qishni yakunlagandan keyin amaliyotni to‘xtatib qo‘yish',
        whyWrong: 'Dasturlash faqat real kod yozish orqali mustahkamlanadi.',
        solution: '29-kundagi Blog Management System loyihasini o‘z kompyuteringizda noldan oxirigacha yozib chiqing.',
      },
    ],
    practicalExercises: [
      {
        id: 'd30-p1',
        title: '10 ta amaliy kodlash savoli',
        description: 'Quyidagi 10 ta amaliy vazifani mustaqil kodda yozib tekshiring:',
        steps: [
          '1. Generic `ApiResponse<T>` interfeysini yozing.',
          '2. `@Controller("books")` uchun GET/POST/PATCH/DELETE yozing.',
          '3. `CreateBookDto` ni `class-validator` bilan yozing.',
          '4. `LoggerMiddleware` ni yozib `AppModule` ga ulang.',
          '5. `PositiveIntPipe` yozing.',
          '6. `RolesGuard` ni `Reflector` bilan yozing.',
          '7. `TransformInterceptor` ni RxJS `map` bilan yozing.',
          '8. `HttpExceptionFilter` yozing.',
          '9. `PrismaService` da `User` va `Post` uchun pagination so‘rov yozing.',
          '10. Multi-stage `Dockerfile` yozing.',
        ],
      },
    ],
    homework: {
      title: 'Blog Management System ni GitHub ga joylash',
      description: 'Yakuniy loyihani yakunlab, README.md, .env.example va Dockerfile bilan GitHub repositoriesiga joylang.',
      difficulty: 'Qiyin',
      requirements: [
        'Barcha 6 ta modul ishlashi.',
        'Kamida 5 ta Jest unit test.',
        'Docker Compose bilan ishga tushishi.',
      ],
      expectedResult: 'Portfolio uchun tayyor professional NestJS backend loyihasi.',
      checklist: [
        '30 ta yakuniy test topshirildi',
        '10 ta amaliy kodlash mashqi bajarildi',
        'Yakuniy hisobot tekshirildi',
      ],
    },
    quiz: [
      {
        id: 'd30-q1',
        question: 'NestJS ilovasining kirish nuqtasi (entry point) qaysi fayl?',
        options: ['app.module.ts', 'main.ts', 'index.js', 'nest-cli.json'],
        correctIndex: 1,
        explanation: 'src/main.ts da NestFactory.create(AppModule) chaqiriladi.',
        category: 'Fundamentals',
      },
      {
        id: 'd30-q2',
        question: 'TypeScript da `interface` va `class` ning DTO da asosiy farqi nimada?',
        options: [
          'Interface runtime da saqlanmaydi, class esa saqlanadi (ValidationPipe uchun shart)',
          'Class faqat Frontend da ishlaydi',
          'Interface tezroq ishlaydi',
          'Farqi yo‘q',
        ],
        correctIndex: 0,
        explanation: 'class-validator metadata ni runtime da o‘qishi uchun DTO albatta `class` bo‘lishi kerak.',
        category: 'TypeScript',
      },
      {
        id: 'd30-q3',
        question: 'Bir modulning servisini boshqa modulda ishlatish uchun nima qilish kerak?',
        options: [
          'Servisni `exports` ga qo‘shib, modulni `imports` qilish',
          'Servisni har ikki modulning `providers` ga qo‘shish',
          'main.ts da chaqirish',
          'Controller ga yozish',
        ],
        correctIndex: 0,
        explanation: 'Modullar inkapsulyatsiyalangan: `exports` + `imports` qoidasi amal qiladi.',
        category: 'Modules',
      },
      {
        id: 'd30-q4',
        question: 'Dependency Injection NestJS da qanday amalga oshiriladi?',
        options: [
          'Constructor parametrlari orqali',
          'Global window obyekti orqali',
          'new Service() yozish orqali',
          'HTML atributlari orqali',
        ],
        correctIndex: 0,
        explanation: 'Constructor injection orqali IoC konteyner bog‘liqliklarni uzatadi.',
        category: 'DI',
      },
      {
        id: 'd30-q5',
        question: 'REST API da qisman yangilash uchun qaysi HTTP metod ishlatiladi?',
        options: ['PUT', 'PATCH', 'POST', 'UPDATE'],
        correctIndex: 1,
        explanation: 'PATCH qisman yangilash, PUT esa to‘liq almashtirish uchun.',
        category: 'HTTP',
      },
      {
        id: 'd30-q6',
        question: 'ValidationPipe da `whitelist: true` nima vazifa bajaradi?',
        options: [
          'DTO da yo‘q maydonlarni request body dan olib tashlaydi',
          'Faqat adminlarni o‘tkazadi',
          'Parolni tekshiradi',
          'CORS ni yoqadi',
        ],
        correctIndex: 0,
        explanation: 'whitelist ortiqcha maydonlarni avtomatik tozalaydi.',
        category: 'Validation',
      },
      {
        id: 'd30-q7',
        question: 'Query parametrlarini (`?page=1`) DTO da songa aylantirish uchun nima ishlatiladi?',
        options: ['@Type(() => Number)', '@IsString()', '@Param()', '@Body()'],
        correctIndex: 0,
        explanation: 'class-transformer dan `@Type(() => Number)` ishlatiladi.',
        category: 'DTO',
      },
      {
        id: 'd30-q8',
        question: 'Request Lifecycle da Middleware dan keyin qaysi qatlam ishlaydi?',
        options: ['Pipes', 'Guards', 'Interceptors (after)', 'Exception Filters'],
        correctIndex: 1,
        explanation: 'Tartib: Middleware -> Guards -> Interceptors -> Pipes -> Handler.',
        category: 'Lifecycle',
      },
      {
        id: 'd30-q9',
        question: 'Middleware ichida `next()` chaqirilmasa nima bo‘ladi?',
        options: [
          'So‘rov osilib qoladi',
          'Avtomatik 200 qaytadi',
          'Guard ishga tushadi',
          'Server o‘chadi',
        ],
        correctIndex: 0,
        explanation: 'next() keyingi qatlamga o‘tish uchun majburiy.',
        category: 'Middleware',
      },
      {
        id: 'd30-q10',
        question: 'Guard `CanActivate` interfeysida qanday qiymat qaytaradi?',
        options: ['string', 'boolean | Promise<boolean> | Observable<boolean>', 'number', 'void'],
        correctIndex: 1,
        explanation: 'true — ruxsat, false — 403 Forbidden.',
        category: 'Guards',
      },
      {
        id: 'd30-q11',
        question: 'Pipe ning ikkita asosiy vazifasi qaysilar?',
        options: ['Transformation va Validation', 'Auth va Logging', 'Caching va Routing', 'SQL va Docker'],
        correctIndex: 0,
        explanation: 'Pipe ma’lumotni o‘zgartiradi va tekshiradi.',
        category: 'Pipes',
      },
      {
        id: 'd30-q12',
        question: 'Interceptor da Controller metodi natijasini o‘zgartirish uchun qaysi RxJS operatori ishlatiladi?',
        options: ['tap', 'map', 'filter', 'delay'],
        correctIndex: 1,
        explanation: 'map() oqimdagi javobni transformatsiya qiladi.',
        category: 'Interceptors',
      },
      {
        id: 'd30-q13',
        question: 'Custom Exception Filter da barcha xatolarni ushlash uchun qanday yoziladi?',
        options: ['@Catch(*)', '@Catch()', '@Catch(Error)', '@FilterAll()'],
        correctIndex: 1,
        explanation: 'Argumentsiz `@Catch()` barcha tutilmagan xatolarni ushlaydi.',
        category: 'Filters',
      },
      {
        id: 'd30-q14',
        question: 'Parametr dekoratori (`@CurrentUser()`) yaratish funksiyasi qaysi?',
        options: ['createParamDecorator', 'SetMetadata', 'applyDecorators', 'Reflector'],
        correctIndex: 0,
        explanation: 'createParamDecorator @nestjs/common dan import qilinadi.',
        category: 'Decorators',
      },
      {
        id: 'd30-q15',
        question: 'SetMetadata bilan qo‘yilgan rollarni Guard ichida nima o‘qiydi?',
        options: ['Reflector', 'ConfigService', 'PrismaService', 'CallHandler'],
        correctIndex: 0,
        explanation: 'Reflector metadata qiymatlarini olish uchun ishlatiladi.',
        category: 'Decorators',
      },
      {
        id: 'd30-q16',
        question: 'Parollarni bazada saqlashdan oldin qaysi kutubxona bilan xeshlash kerak?',
        options: ['jwt', 'bcrypt', 'dotenv', 'multer'],
        correctIndex: 1,
        explanation: 'bcrypt parollarni xavfsiz tuz (salt) bilan xeshlaydi.',
        category: 'Auth',
      },
      {
        id: 'd30-q17',
        question: 'JWT tokenning 3 ta qismi qaysilar?',
        options: [
          'Header, Payload, Signature',
          'User, Password, Role',
          'Key, Value, Hash',
          'Token, Refresh, Secret',
        ],
        correctIndex: 0,
        explanation: 'JWT nuqta bilan ajratilgan Header.Payload.Signature dan iborat.',
        category: 'Auth',
      },
      {
        id: 'd30-q18',
        question: '401 va 403 status kodlari farqi nimada?',
        options: [
          '401 — tizimga kirmagan (Unauthenticated), 403 — huquqi yetarli emas (Forbidden)',
          'Farqi yo‘q',
          '401 — topilmadi, 403 — server xatosi',
          '403 — parol xato',
        ],
        correctIndex: 0,
        explanation: '401 autentifikatsiya, 403 avtorizatsiya xatosidir.',
        category: 'HTTP',
      },
      {
        id: 'd30-q19',
        question: 'PostgreSQL da ikki jadvalni bog‘lovchi kalit nima deyiladi?',
        options: ['Primary Key', 'Foreign Key', 'Unique Key', 'Super Key'],
        correctIndex: 1,
        explanation: 'Foreign Key boshqa jadvalning Primary Key siga ishora qiladi.',
        category: 'Database',
      },
      {
        id: 'd30-q20',
        question: 'Many-to-Many bog‘lanish relyatsion bazada qanday quriladi?',
        options: [
          'Oraliq jadval (junction table) orqali',
          'Massiv ustuni bilan',
          'Foreign Key siz',
          'Faqat NoSQL da bo‘ladi',
        ],
        correctIndex: 0,
        explanation: 'Oraliq jadval ikkita 1:N bog‘lanishni birlashtiradi.',
        category: 'Database',
      },
      {
        id: 'd30-q21',
        question: 'Prisma da sxemani bazaga qo‘llash va migratsiya yaratish buyrug‘i qaysi?',
        options: ['npx prisma migrate dev', 'npx prisma build', 'npx prisma start', 'npx prisma sync'],
        correctIndex: 0,
        explanation: 'migrate dev migratsiya faylini yaratadi va DB ni yangilaydi.',
        category: 'Prisma',
      },
      {
        id: 'd30-q22',
        question: 'Prisma da parol kabi maxfiy ustunlarni qaytarmaslik uchun nima ishlatiladi?',
        options: ['select', 'exclude', 'omitAll', 'hide'],
        correctIndex: 0,
        explanation: '`select` faqat kerakli ustunlarni bazadan oladi.',
        category: 'Prisma',
      },
      {
        id: 'd30-q23',
        question: 'Pagination da `page=4` va `limit=15` bo‘lsa, `skip` nechaga teng?',
        options: ['60', '45', '15', '30'],
        correctIndex: 1,
        explanation: '(4 - 1) * 15 = 45.',
        category: 'CRUD',
      },
      {
        id: 'd30-q24',
        question: '`.env` o‘zgaruvchilarini NestJS da o‘qish uchun qaysi servis ishlatiladi?',
        options: ['EnvService', 'ConfigService', 'SecretService', 'AppService'],
        correctIndex: 1,
        explanation: '@nestjs/config paketidagi ConfigService ishlatiladi.',
        category: 'Config',
      },
      {
        id: 'd30-q25',
        question: 'Fayl yuklashda bitta faylni qabul qiluvchi interceptor qaysi?',
        options: ['FileInterceptor', 'UploadPipe', 'MulterFilter', 'BodyInterceptor'],
        correctIndex: 0,
        explanation: '@UseInterceptors(FileInterceptor("file")) ishlatiladi.',
        category: 'Files',
      },
      {
        id: 'd30-q26',
        question: 'Fayl hajmini cheklash validator klassi qaysi?',
        options: ['MaxFileSizeValidator', 'FileLengthPipe', 'SizeGuard', 'LimitFilter'],
        correctIndex: 0,
        explanation: 'ParseFilePipe ichida MaxFileSizeValidator ishlatiladi.',
        category: 'Files',
      },
      {
        id: 'd30-q27',
        question: 'Jest unit testda haqiqiy servisni soxta obyekt bilan almashtirish usuli qaysi?',
        options: [
          '{ provide: Service, useValue: mock }',
          '{ replace: Service, with: mock }',
          'new MockService()',
          'Service.mock()',
        ],
        correctIndex: 0,
        explanation: 'Test.createTestingModule() da `useValue` orqali mock beriladi.',
        category: 'Testing',
      },
      {
        id: 'd30-q28',
        question: 'Multi-stage Dockerfile da ikkinchi bosqichga birinchi bosqichdan nima ko‘chiriladi?',
        options: ['dist/ papkasi', 'src/ papkasi', 'test/ papkasi', '.git papkasi'],
        correctIndex: 0,
        explanation: 'Kompilyatsiya qilingan tayyor `dist/` papkasi ko‘chiriladi.',
        category: 'Docker',
      },
      {
        id: 'd30-q29',
        question: 'Docker Compose da NestJS konteyneri Postgres konteyneriga qaysi host nomi bilan ulanadi?',
        options: ['localhost', 'docker-compose.yml dagi servis nomi (masalan, `postgres`)', '192.168.1.1', 'host.local'],
        correctIndex: 1,
        explanation: 'Docker Compose servis nomini ichki DNS sifatida ishlatadi.',
        category: 'Docker',
      },
      {
        id: 'd30-q30',
        question: 'Barcha endpointlarga avtomatik `/api/v1` prefiksini qo‘shish uchun main.ts da nima chaqiriladi?',
        options: [
          "app.setGlobalPrefix('api/v1')",
          "app.usePrefix('api/v1')",
          "@Controller('api/v1')",
          "app.routePrefix('api/v1')",
        ],
        correctIndex: 0,
        explanation: 'app.setGlobalPrefix() barcha route lar oldiga umumiy prefiks qo‘shadi.',
        category: 'Architecture',
      },
    ],
    summary: [
      'Tabriklaymiz! Siz 30 kunlik "NestJS Darsliklari" dasturini to‘liq yakunladingiz!',
      'Endi siz mustaqil ravishda xavfsiz, kengaytiriladigan va production-ready NestJS backend ilovalarini yarata olasiz.',
    ],
  },
];
