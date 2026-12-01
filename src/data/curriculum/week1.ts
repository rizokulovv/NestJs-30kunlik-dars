import type { DayLesson } from '../../types/curriculum';

export const week1Days: DayLesson[] = [
  {
    dayNumber: 1,
    week: 1,
    title: 'Backend va NestJS bilan tanishuv',
    subtitle: 'Web arxitekturasi, Node.js, Express va NestJS asoslari',
    learningObjectives: [
      'Frontend va Backend o‘rtasidagi asosiy farqlarni tushunish',
      'Node.js va uning event-driven arxitekturasini bilish',
      'NestJS nima ekanligi va nima uchun Express o‘rniga tanlanishini anglash',
      'NestJS modulli arxitekturasining asosiy g‘oyasini tushunish',
    ],
    estimatedTime: '60 daqiqa',
    requiredKnowledge: ['Dasturlash asoslari', 'JavaScript boshlang‘ich tushunchalari'],
    theorySections: [
      {
        id: 'fe-vs-be',
        title: 'Frontend va Backend farqi',
        content: [
          "Har qanday zamonaviy web-ilova ikkita asosiy qismdan iborat: foydalanuvchi ko'radigan va bevosita ishlaydigan qism (Frontend) hamda server tomonda ma'lumotlarni qayta ishlovchi, saqlovchi va xavfsizlikni ta'minlovchi qism (Backend).",
          "Frontend brauzerda ishlaydi (HTML, CSS, JavaScript, React) va foydalanuvchi interfeysini (UI) chizadi. Backend esa serverda ishlaydi, ma'lumotlar bazasi (PostgreSQL, MongoDB) bilan bog'lanadi, autentifikatsiyani tekshiradi va Frontendga JSON ko'rinishida javob qaytaradi.",
        ],
        table: {
          headers: ['Mezon', 'Frontend', 'Backend'],
          rows: [
            ['Qayerda ishlaydi?', 'Foydalanuvchi brauzeri (Client)', 'Server (Cloud, VPS, Docker)'],
            ['Asosiy vazifasi', 'UI/UX ko‘rsatish va hodisalarni ushlash', 'Biznes mantiq, DB, xavfsizlik, API'],
            ['Texnologiyalar', 'React, TypeScript, Tailwind CSS', 'NestJS, Node.js, PostgreSQL, Prisma'],
            ['Kirish huquqi', 'Foydalanuvchi kodni ko‘ra oladi', 'Kod va sirli kalitlar yopiq saqlanadi'],
          ],
        },
      },
      {
        id: 'nodejs-nestjs',
        title: 'Node.js va NestJS nima?',
        content: [
          "Node.js — bu JavaScript kodini brauzerdan tashqarida, serverda ishga tushirish imkonini beruvchi runtime muhit (Chrome V8 dvigateliga asoslangan). U single-threaded, non-blocking I/O modelida ishlaydi, bu esa bir vaqtning o'zida minglab so'rovlarni tez qayta ishlashga yordam beradi.",
          "NestJS — bu TypeScript asosida qurilgan, samarali va kengaytiriladigan (scalable) server-side ilovalar yaratish uchun mo'ljallangan progressiv Node.js framework. U Angular arxitekturasidan ilhomlangan bo'lib, OOP (Object-Oriented Programming), FP (Functional Programming) va FRP (Functional Reactive Programming) elementlarini birlashtiradi.",
        ],
        keyPoints: [
          "NestJS ichki qismida standart sifatida Express (yoki Fastify) HTTP serveridan foydalanadi.",
          "TypeScript birinchi darajali (first-class) qo'llab-quvvatlanadi.",
          'Aniq arxitektura: Modules, Controllers, Services, Pipes, Guards.',
          "Katta jamoalar va enterprise loyihalar uchun standart tuzilma beradi.",
        ],
      },
      {
        id: 'nestjs-vs-express',
        title: 'NestJS va Express farqi',
        content: [
          "Express.js — minimalistik va erkin framework. Unda loyiha tuzilmasini dasturchining o'zi belgilaydi. Kichik loyihalar uchun juda tez, ammo loyiha kattalashganda tartibsizlik (spaghetti code) yuzaga kelishi mumkin.",
          "NestJS esa 'opinionated' (aniq qoida va tuzilmaga ega) framework. Har bir faylning o'z vazifasi bor: Controller so'rovni qabul qiladi, Service biznes mantiqni bajaradi, Module esa ularni birlashtiradi.",
        ],
      },
    ],
    codeExamples: [
      {
        id: 'd1-ex1',
        title: 'Express vs NestJS yondashuvi',
        filename: 'app.controller.ts',
        language: 'typescript',
        isSimplified: true,
        simplifiedNote: "Bu misol NestJS controller tuzilishini ko'rsatish uchun soddalashtirilgan.",
        code: `import { Controller, Get } from '@nestjs/common';

@Controller('salom')
export class SalomController {
  @Get()
  getSalom(): { xabar: string; platforma: string } {
    return {
      xabar: 'Assalomu alaykum, NestJS olamiga xush kelibsiz!',
      platforma: 'NestJS Darsliklari',
    };
  }
}`,
        lineExplanations: [
          {
            lineRange: '1-qator',
            codeSnippet: "import { Controller, Get } from '@nestjs/common';",
            explanation: "NestJS asosiy kutubxonasidan @Controller va @Get decoratorlarini import qilamiz.",
          },
          {
            lineRange: '3-qator',
            codeSnippet: "@Controller('salom')",
            explanation: "Ushbu klass '/salom' URL manziliga kelgan HTTP so'rovlarni boshqarishini bildiradi.",
          },
          {
            lineRange: '5-qator',
            codeSnippet: '@Get()',
            explanation: "HTTP GET so'rovini ushbu metodga bog'laydi (GET /salom).",
          },
          {
            lineRange: '6-11-qator',
            codeSnippet: 'getSalom(): { xabar: string; platforma: string }',
            explanation: "NestJS qaytarilgan TypeScript obyektini avtomatik ravishda JSON formatiga o'girib mijozga yuboradi.",
          },
        ],
      },
    ],
    realWorldExamples: [
      {
        title: 'E-commerce va FinTech tizimlari',
        domain: 'Enterprise Backend',
        description:
          "Adidas, Roche, Capgemini va ko'plab FinTech startaplar mikroservislar, to'lov shlyuzlari va yuqori yuklamali REST/GraphQL API larni qurishda NestJS dan foydalanadi.",
      },
    ],
    commonMistakes: [
      {
        mistake: "NestJS ni alohida dasturlash tili yoki Node.js o'rnini bosuvchi deb o'ylash",
        whyWrong: "NestJS bu Node.js ustida ishlovchi framework bo'lib, TypeScript/JavaScript dan foydalanadi.",
        solution: "Avval Node.js va TypeScript asoslarini tushunib, so'ng NestJS arxitekturasini o'rganing.",
      },
    ],
    practicalExercises: [
      {
        id: 'd1-p1',
        title: 'Arxitektura tahlili',
        description: "O'zingiz tez-tez ishlatadigan bitta ilovani (masalan, Telegram yoki Uzum Market) tanlab, uning Frontend va Backend qismlarini ajrating.",
        steps: [
          "Ilovadagi 3 ta asosiy ekranni yozing (Frontend).",
          "Har bir ekran uchun Backend qanday ma'lumot yuborishi kerakligini aniqlang.",
          "Ma'lumotlar bazasida qanday jadvallar bo'lishini taxmin qiling.",
        ],
      },
    ],
    homework: {
      title: 'Backend va Frontend farqlarini tahlil qilish',
      description: "Backend va Frontend o'rtasidagi farqlarni real hayotiy misol (restoran oshxonasi va ofitsiant/zal) orqali yozma tushuntiring.",
      difficulty: 'Oson',
      requirements: [
        "Kamida 5 ta texnik farqni ro'yxat qiling.",
        "Node.js va NestJS ning rolini alohida izohlang.",
        "Express va NestJS o'rtasidagi 3 ta farqni yozing.",
      ],
      expectedResult: "O'z so'zlaringiz bilan yozilgan qisqa arxitektura eslatmasi (Markdown yoki matn ko'rinishida).",
      checklist: [
        "Frontend va Backend farqini yozdim",
        "Node.js nima ekanligini tushuntirdim",
        "NestJS ning Express dan ustunligini qayd etdim",
      ],
    },
    quiz: [
      {
        id: 'd1-q1',
        question: 'NestJS qaysi dasturlash tilini asosiy (first-class) til sifatida ishlatadi?',
        options: ['Python', 'TypeScript', 'PHP', 'Go'],
        correctIndex: 1,
        explanation: "NestJS to'liq TypeScript bilan qurilgan va TypeScript ni birinchi darajali til sifatida qo'llab-quvvatlaydi.",
      },
      {
        id: 'd1-q2',
        question: 'NestJS ichki qismida standart (default) HTTP server sifatida nimadan foydalanadi?',
        options: ['Apache', 'Nginx', 'Express', 'Django'],
        correctIndex: 2,
        explanation: "NestJS standart holatda Express ustida ishlaydi (xohishga ko'ra Fastify ga o'tkazish mumkin).",
      },
      {
        id: 'd1-q3',
        question: 'Node.js qaysi JavaScript dvigatelida ishlaydi?',
        options: ['SpiderMonkey', 'V8', 'JavaScriptCore', 'Chakra'],
        correctIndex: 1,
        explanation: 'Node.js Google Chrome ning V8 JavaScript dvigateli asosida yaratilgan.',
      },
      {
        id: 'd1-q4',
        question: 'Quyidagilardan qaysi biri Backend vazifasiga kirmaydi?',
        options: [
          "Ma'lumotlar bazasi bilan ishlash",
          'Foydalanuvchi parolini tekshirish',
          'CSS animatsiyalarini chizish',
          'JSON API javobini qaytarish',
        ],
        correctIndex: 2,
        explanation: 'CSS animatsiyalarini chizish Frontend (brauzer) vazifasidir.',
      },
      {
        id: 'd1-q5',
        question: 'NestJS arxitekturasi qaysi mashhur Frontend frameworkdan ilhomlangan?',
        options: ['jQuery', 'Angular', 'Svelte', 'Bootstrap'],
        correctIndex: 1,
        explanation: 'NestJS modullar, servislar va Dependency Injection g‘oyalarini Angular dan olgan.',
      },
    ],
    summary: [
      'Frontend foydalanuvchi interfeysi uchun, Backend esa biznes mantiq va ma’lumotlar bazasi uchun javobgar.',
      'NestJS — bu TypeScript asosidagi, tartibli arxitekturaga ega kuchli Node.js frameworki.',
      'Express ga nisbatan NestJS katta loyihalarda kodni modulli va boshqariluvchan saqlashga yordam beradi.',
    ],
  },
  {
    dayNumber: 2,
    week: 1,
    title: 'Environment Setup',
    subtitle: 'Node.js, npm/pnpm, NestJS CLI va birinchi loyiha tuzilmasi',
    learningObjectives: [
      "Node.js va paket menejerlarini (npm, pnpm) o'rnatish va tekshirish",
      "NestJS CLI ni global o'rnatish",
      'Yangi NestJS loyihasini yaratish va ishga tushirish',
      'Loyiha papkalari va asosiy fayllar vazifasini tushunish',
    ],
    estimatedTime: '60 daqiqa',
    requiredKnowledge: ['1-kun mavzusi', 'Terminal/Command Line boshlang‘ich ko‘nikmalari'],
    theorySections: [
      {
        id: 'env-tools',
        title: "Kerakli vositalar: Node.js, npm/pnpm va NestJS CLI",
        content: [
          "NestJS bilan ishlash uchun kompyuterda Node.js (LTS versiyasi tavsiya etiladi, masalan v20 yoki v22) o'rnatilgan bo'lishi kerak. Node.js bilan birga npm (Node Package Manager) avtomatik o'rnatiladi. Shuningdek, tezroq va diskdan tejamkor foydalanadigan pnpm dan ham foydalanish mumkin.",
          "NestJS CLI (@nestjs/cli) — bu terminal orqali loyiha yaratish, yangi modul, controller va service fayllarini avtomatik generatsiya qilish uchun rasmiy buyruqlar qatori vositasi.",
        ],
      },
      {
        id: 'project-structure',
        title: 'Birinchi NestJS loyihasi tuzilmasi',
        content: [
          "Yangi loyiha yaratilganda src/ papkasi ichida asosiy fayllar paydo bo'ladi. Har bir faylning qat'iy belgilangan vazifasi bor.",
        ],
        table: {
          headers: ['Fayl / Papka', 'Vazifasi'],
          rows: [
            ['src/main.ts', "Ilovaning kirish nuqtasi (entry point). NestFactory.create() orqali serverni ishga tushiradi."],
            ['src/app.module.ts', "Ilovaning ildiz moduli (Root Module). Barcha boshqa modullar shu yerda birlashadi."],
            ['src/app.controller.ts', 'Asosiy HTTP route larni boshqaruvchi controller.'],
            ['src/app.service.ts', 'Controller ga biznes mantiq taqdim etuvchi service.'],
            ['package.json', "Loyiha kutubxonalari (dependencies) va skriptlar ro'yxati."],
            ['tsconfig.json', 'TypeScript kompilyator sozlamalari.'],
          ],
        },
      },
    ],
    codeExamples: [
      {
        id: 'd2-ex1',
        title: 'NestJS CLI orqali loyiha yaratish',
        language: 'bash',
        code: `# 1. Node.js versiyasini tekshirish
node -v

# 2. NestJS CLI ni global o'rnatish
npm install -g @nestjs/cli

# 3. Yangi loyiha yaratish
nest new my-first-app

# 4. Loyihani ishga tushirish (development rejimi)
cd my-first-app
npm run start:dev`,
        lineExplanations: [
          {
            lineRange: '2-qator',
            codeSnippet: 'node -v',
            explanation: "Kompyuterda o'rnatilgan Node.js versiyasini ko'rsatadi.",
          },
          {
            lineRange: '5-qator',
            codeSnippet: 'npm install -g @nestjs/cli',
            explanation: "NestJS CLI ni tizimga global tarzda o'rnatadi, shunda 'nest' buyrug'i hamma joyda ishlaydi.",
          },
          {
            lineRange: '8-qator',
            codeSnippet: 'nest new my-first-app',
            explanation: "my-first-app nomli yangi NestJS loyiha shablonini yaratadi.",
          },
          {
            lineRange: '12-qator',
            codeSnippet: 'npm run start:dev',
            explanation: "Loyihani watch rejimida ishga tushiradi — fayllar o'zgarganda server avtomatik qayta yuklanadi.",
          },
        ],
      },
      {
        id: 'd2-ex2',
        title: 'src/main.ts — Ilovaning kirish nuqtasi',
        filename: 'src/main.ts',
        language: 'typescript',
        code: `import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  await app.listen(3000);
}
bootstrap();`,
        lineExplanations: [
          {
            lineRange: '1-qator',
            codeSnippet: "import { NestFactory } from '@nestjs/core';",
            explanation: 'NestJS ilova obyektini yaratuvchi maxsus fabrika klassini import qiladi.',
          },
          {
            lineRange: '5-qator',
            codeSnippet: 'const app = await NestFactory.create(AppModule);',
            explanation: 'AppModule asosida NestJS ilova instansiyasini yaratadi.',
          },
          {
            lineRange: '6-qator',
            codeSnippet: 'await app.listen(3000);',
            explanation: 'HTTP serverni 3000-portda tinglashni boshlaydi.',
          },
        ],
      },
    ],
    realWorldExamples: [
      {
        title: 'CLI generatsiya tezligi',
        domain: 'Jamoaviy ishlab chiqish',
        description:
          "Katta jamoalarda yangi modul qo'shishda qo'lda fayl ochish o'rniga `nest g resource users` buyrug'i ishlatiladi, bu esa xatosiz standart fayllarni 1 soniyada yaratadi.",
      },
    ],
    commonMistakes: [
      {
        mistake: 'npm run start bilan start:dev ni adashtirish',
        whyWrong: 'npm run start o‘zgarishlarni kuzatmaydi, har safar qo‘lda qayta ishga tushirishga to‘g‘ri keladi.',
        solution: "Ishlab chiqish jarayonida doimo `npm run start:dev` dan foydalaning.",
      },
    ],
    practicalExercises: [
      {
        id: 'd2-p1',
        title: 'Birinchi NestJS serverini ishga tushirish',
        description: "Terminalda NestJS CLI ni o'rnating va 'hello-nest' loyihasini ishga tushiring.",
        steps: [
          '`npm install -g @nestjs/cli` buyrug‘ini bajaring.',
          '`nest new hello-nest` orqali loyiha yarating.',
          '`npm run start:dev` ni ishga tushiring va brauzerda `http://localhost:3000` ni oching.',
        ],
      },
    ],
    homework: {
      title: 'Loyiha papkalari va fayllarini hujjatlashtirish',
      description: "Yaratilgan NestJS loyihasidagi barcha asosiy fayllarning vazifasini o'z so'zingiz bilan tushuntirib yozing.",
      difficulty: 'Oson',
      requirements: [
        'main.ts, app.module.ts, app.controller.ts, app.service.ts fayllarini tahlil qiling.',
        'package.json ichidagi scripts bo‘limini tushuntiring.',
      ],
      expectedResult: 'Har bir faylning vazifasi aniq yozilgan qisqa qo‘llanma.',
      checklist: [
        "NestJS CLI o'rnatildi",
        'Birinchi loyiha yaratildi va 3000-portda ochildi',
        'Asosiy fayllar vazifasi yozildi',
      ],
    },
    quiz: [
      {
        id: 'd2-q1',
        question: 'Yangi NestJS loyihasini yaratish uchun qaysi CLI buyrug‘i ishlatiladi?',
        options: ['nest init', 'nest new', 'nest create-app', 'npm nest'],
        correctIndex: 1,
        explanation: 'Yangi loyiha yaratish uchun `nest new <loyiha-nomi>` buyrug‘i ishlatiladi.',
      },
      {
        id: 'd2-q2',
        question: 'NestJS ilovasining kirish nuqtasi (entry point) qaysi fayl hisoblanadi?',
        options: ['src/app.module.ts', 'src/index.ts', 'src/main.ts', 'package.json'],
        correctIndex: 2,
        explanation: 'src/main.ts faylida bootstrap() funksiyasi orqali NestFactory.create() chaqiriladi.',
      },
      {
        id: 'd2-q3',
        question: 'Fayllardagi o‘zgarishlarni avtomatik kuzatib serverni qayta ishga tushiruvchi skript qaysi?',
        options: ['npm run build', 'npm run start:dev', 'npm run test', 'npm run lint'],
        correctIndex: 1,
        explanation: 'start:dev skripti --watch bayrog‘i bilan ishlaydi.',
      },
      {
        id: 'd2-q4',
        question: 'NestFactory.create() metodiga birinchi argument sifatida nima beriladi?',
        options: ['AppController', 'AppService', 'AppModule', 'Port raqami'],
        correctIndex: 2,
        explanation: 'NestFactory.create(AppModule) ildiz modulni qabul qiladi.',
      },
      {
        id: 'd2-q5',
        question: 'tsconfig.json fayli nima uchun xizmat qiladi?',
        options: [
          'Ma’lumotlar bazasini ulash uchun',
          'TypeScript kompilyator sozlamalari uchun',
          'CSS stillarini yozish uchun',
          'Docker konteyner yaratish uchun',
        ],
        correctIndex: 1,
        explanation: 'tsconfig.json TypeScript ning qanday kompilyatsiya qilinishini belgilaydi.',
      },
    ],
    summary: [
      'NestJS CLI loyiha yaratish va kod generatsiyasini keskin tezlashtiradi.',
      'src/main.ts ilovani ishga tushiradi, AppModule esa barcha modullarni bog‘laydi.',
      'Development jarayonida `npm run start:dev` dan foydalanish eng qulay usuldir.',
    ],
  },
  {
    dayNumber: 3,
    week: 1,
    title: 'TypeScript Fundamentals I',
    subtitle: 'Variables, Data types, Arrays, Objects, Functions va Type inference',
    learningObjectives: [
      "TypeScript ning asosiy ma'lumot turlarini (string, number, boolean) qo'llash",
      'Massivlar (Arrays) va Obyektlar (Objects) ga tip berish',
      'Funksiyalar, parametr turlari va optional parametrlarni yozish',
      'Type inference mexanizmini tushunish',
    ],
    estimatedTime: '60 daqiqa',
    requiredKnowledge: ['JavaScript asoslari', '2-kun mavzusi'],
    theorySections: [
      {
        id: 'ts-types',
        title: "O'zgaruvchilar va asosiy turlar (Data Types)",
        content: [
          "TypeScript JavaScript ga statik tiplarni (static typing) qo'shadi. Bu kodni ishga tushirishdan oldin (compile time) xatolarni topish imkonini beradi.",
          "Asosiy primitiv turlar: `string` (matn), `number` (son), `boolean` (mantiqiy true/false). Agar o'zgaruvchiga boshlang'ich qiymat berilsa, TypeScript uning turini o'zi avtomatik aniqlaydi — bu `Type Inference` deyiladi.",
        ],
        keyPoints: [
          "`let` va `const` bilan o'zgaruvchi e'lon qilinadi.",
          "`any` turidan iloji boricha qochish kerak, chunki u TypeScript himoyasini o'chirib qo'yadi.",
          "Funksiyada `?` belgisi optional (ixtiyoriy) parametrni bildiradi.",
        ],
      },
      {
        id: 'ts-arrays-funcs',
        title: 'Massivlar, Obyektlar va Funksiyalar',
        content: [
          "Massivlarni `string[]` yoki `Array<number>` ko'rinishida yozish mumkin. Obyektlarda esa har bir maydonning turi ko'rsatiladi.",
          "Funksiyalarda ham kiruvchi parametrlar turi, ham qaytuvchi qiymat turi (`: string`, `: void`) aniq ko'rsatilishi NestJS da juda muhim.",
        ],
      },
    ],
    codeExamples: [
      {
        id: 'd3-ex1',
        title: 'TypeScript asosiy turlari va funksiyalar',
        filename: 'basics.ts',
        language: 'typescript',
        code: `// Primitiv turlar va Type Inference
const ism: string = 'Azizbek';
let yosh = 24; // TypeScript avtomatik number deb aniqlaydi
const faolmi: boolean = true;

// Massivlar
const tillar: string[] = ['TypeScript', 'NestJS', 'SQL'];
const ballar: number[] = [90, 85, 100];

// Obyekt tipi
const talaba: { id: number; ism: string; kurs: string } = {
  id: 1,
  ism: 'Azizbek',
  kurs: 'NestJS',
};

// Optional parametrli funksiya
function salomBer(ism: string, unvon?: string): string {
  if (unvon) {
    return \`Assalomu alaykum, \${unvon} \${ism}!\`;
  }
  return \`Assalomu alaykum, \${ism}!\`;
}`,
        lineExplanations: [
          {
            lineRange: '2-4-qator',
            codeSnippet: "const ism: string = 'Azizbek'; let yosh = 24;",
            explanation: "Aniq tip berish (: string) va Type Inference (yosh = 24 -> number) namunalari.",
          },
          {
            lineRange: '7-8-qator',
            codeSnippet: "const tillar: string[] = [...];",
            explanation: "Faqat matnlardan tashkil topgan massiv e'lon qilinmoqda.",
          },
          {
            lineRange: '18-qator',
            codeSnippet: 'function salomBer(ism: string, unvon?: string): string',
            explanation: "unvon? ixtiyoriy parametr bo'lib, berilmasa undefined bo'ladi. Funksiya string qaytaradi.",
          },
        ],
      },
    ],
    realWorldExamples: [
      {
        title: 'API javoblarida xatolarning oldini olish',
        domain: 'Backend Development',
        description:
          "Foydalanuvchi yoshini string o'rniga number sifatida qat'iy belgilash hisob-kitoblarda `NaN` kabi kutilmagan xatolarni oldini oladi.",
      },
    ],
    commonMistakes: [
      {
        mistake: "Hamma joyda `any` tipidan foydalanish",
        whyWrong: "any tipi TypeScript ning barcha afzalliklarini yo'qqa chiqaradi va runtime xatolarga olib keladi.",
        solution: "Har doim aniq tip (string, number, obyekt yoki interface) ko'rsating.",
      },
    ],
    practicalExercises: [
      {
        id: 'd3-p1',
        title: 'Mahsulot hisoblagich funksiyasi',
        description: "Mahsulot narxi, soni va ixtiyoriy chegirma (%) qabul qilib umumiy summani qaytaruvchi funksiya yozing.",
        steps: [
          '`narx: number`, `soni: number`, `chegirma?: number` parametrlarini belgilang.',
          'Agar chegirma berilgan bo‘lsa, umumiy summadan ayiring.',
          'Qaytuvchi turni `number` deb ko‘rsating.',
        ],
      },
    ],
    homework: {
      title: '10 ta TypeScript mashqi',
      description: "Primitiv turlar, massivlar, obyektlar va funksiyalar bo'yicha 10 ta kichik mashqni TypeScript da bajaring.",
      difficulty: 'Oson',
      requirements: [
        'Kamida 3 ta typed obyekt yarating (User, Product, Order).',
        'Optional va default parametrli 4 ta funksiya yozing.',
        'Massiv metodlari (map, filter) bilan 3 ta tipga ega misol yozing.',
      ],
      expectedResult: 'Hech qanday TypeScript xatosiz kompilyatsiya bo‘ladigan .ts fayl.',
      checklist: [
        'Barcha o‘zgaruvchilarga aniq tip berildi',
        'any ishlatilmadi',
        'Optional parametrlar to‘g‘ri qo‘llandi',
      ],
    },
    quiz: [
      {
        id: 'd3-q1',
        question: 'TypeScript da `let son = 42;` yozilganda, `son` ning turi qanday aniqlanadi?',
        options: ['any', 'number (Type Inference orqali)', 'unknown', 'string'],
        correctIndex: 1,
        explanation: 'Type Inference orqali TypeScript boshlang‘ich qiymatga qarab number turini beradi.',
      },
      {
        id: 'd3-q2',
        question: 'Funksiyada ixtiyoriy (optional) parametr qaysi belgi bilan ko‘rsatiladi?',
        options: ['!', '*', '?', '&'],
        correctIndex: 2,
        explanation: 'Parametr nomidan keyin `?` qo‘yilishi uni ixtiyoriy qiladi.',
      },
      {
        id: 'd3-q3',
        question: 'Faqat sonlardan iborat massiv qanday e’lon qilinadi?',
        options: ['number()', 'number[]', '[number]', 'array:number'],
        correctIndex: 1,
        explanation: 'TypeScript da massivlar `type[]` yoki `Array<type>` shaklida yoziladi.',
      },
      {
        id: 'd3-q4',
        question: 'Hech narsa qaytarmaydigan funksiyaning qaytish turi qanday belgilanadi?',
        options: ['null', 'empty', 'void', 'none'],
        correctIndex: 2,
        explanation: 'Qiymat qaytarmaydigan funksiyalar `: void` qaytish turiga ega bo‘ladi.',
      },
      {
        id: 'd3-q5',
        question: 'Nima uchun `any` tipidan foydalanish tavsiya etilmaydi?',
        options: [
          'Kompilyatsiya sekinlashadi',
          'Tip tekshiruvini o‘chirib qo‘yadi',
          'Node.js uni qo‘llamaydi',
          'Sintaksis xato beradi',
        ],
        correctIndex: 1,
        explanation: '`any` tipi statik tip tekshiruvini bekor qiladi.',
      },
    ],
    summary: [
      'TypeScript statik tiplar orqali kod sifatini va xavfsizligini oshiradi.',
      'Type inference ortiqcha kod yozmasdan turlarni avtomatik aniqlashga yordam beradi.',
      'Optional parametrlar (?) funksiyalarni moslashuvchan qiladi.',
    ],
  },
  {
    dayNumber: 4,
    week: 1,
    title: 'TypeScript Fundamentals II',
    subtitle: 'Interfaces, Type aliases, Union, Intersection, Enums va Generics',
    learningObjectives: [
      'Interface va Type alias o‘rtasidagi farqni va qo‘llanilishini bilish',
      'Union (|) va Intersection (&) tiplardan foydalanish',
      'Enum lar yordamida konstantalar to‘plamini yaratish',
      'Generics (<T>) yordamida qayta ishlatiluvchi funksiyalar va tiplar yozish',
    ],
    estimatedTime: '75 daqiqa',
    requiredKnowledge: ['3-kun mavzusi'],
    theorySections: [
      {
        id: 'interface-type',
        title: 'Interfaces va Type Aliases',
        content: [
          "`interface` — obyektlarning shaklini (strukturasi) belgilash uchun eng asosiy vosita. NestJS da DTO, Service javoblari va konfiguratsiyalarda keng qo'llaniladi.",
          "`type` esa nafaqat obyektlar, balki primitivlar, union va tuple tiplariga nom berish uchun ham ishlatiladi.",
        ],
      },
      {
        id: 'union-enum-generics',
        title: 'Union, Intersection, Enum va Generics',
        content: [
          "Union type (`string | number`) o'zgaruvchi bir nechta turlardan birini qabul qilishini bildiradi. Intersection (`A & B`) esa ikkita tipni birlashtiradi.",
          "Enum (Enumeration) — nomlangan konstantalar to'plami (masalan, foydalanuvchi rollari: `ADMIN`, `USER`).",
          "Generics (`<T>`) — bir xil mantiqni turli xil ma'lumot turlari bilan xavfsiz ishlatish imkonini beruvchi shablon tizimidir.",
        ],
      },
    ],
    codeExamples: [
      {
        id: 'd4-ex1',
        title: 'Interface, Enum va Generic funksiya',
        filename: 'advanced-types.ts',
        language: 'typescript',
        code: `enum UserRole {
  ADMIN = 'ADMIN',
  USER = 'USER',
  MODERATOR = 'MODERATOR',
}

interface User {
  id: number;
  name: string;
  email: string;
  role: UserRole;
}

// Union type
type IdType = string | number;

// Generic API javob interfeysi
interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

function wrapResponse<T>(data: T, message?: string): ApiResponse<T> {
  return {
    success: true,
    data,
    message,
  };
}`,
        lineExplanations: [
          {
            lineRange: '1-5-qator',
            codeSnippet: 'enum UserRole { ... }',
            explanation: "Foydalanuvchi rollarini qat'iy konstantalar sifatida e'lon qiladi.",
          },
          {
            lineRange: '7-12-qator',
            codeSnippet: 'interface User { ... }',
            explanation: 'User obyektida bo‘lishi shart bo‘lgan maydonlar va ularning tiplarini belgilaydi.',
          },
          {
            lineRange: '18-22-qator',
            codeSnippet: 'interface ApiResponse<T>',
            explanation: 'Generic T parametri orqali istalgan turdagi data ni o‘rab oluvchi umumiy javob shabloni.',
          },
          {
            lineRange: '24-30-qator',
            codeSnippet: 'function wrapResponse<T>(data: T)',
            explanation: 'Kiritilgan data turini saqlab qolgan holda ApiResponse<T> qaytaradi.',
          },
        ],
      },
    ],
    realWorldExamples: [
      {
        title: 'Umumiy Pagination javobi',
        domain: 'REST API Design',
        description:
          "Haqiqiy NestJS loyihalarida `PaginatedResult<T>` generic interfeysi yaratilib, `PaginatedResult<User>` yoki `PaginatedResult<Post>` sifatida qayta ishlatiladi.",
      },
    ],
    commonMistakes: [
      {
        mistake: 'Generics o‘rniga any ishlatish',
        whyWrong: 'any ishlatilganda qaytgan ma’lumotning ichki maydonlariga autocomplete ishlamaydi.',
        solution: '<T> generic parametridan foydalaning.',
      },
    ],
    practicalExercises: [
      {
        id: 'd4-p1',
        title: 'Generic getFirstElement funksiyasi',
        description: 'Istalgan turdagi massivni qabul qilib, uning birinchi elementini qaytaruvchi generic funksiya yozing.',
        steps: [
          '`function getFirst<T>(items: T[]): T | undefined` ko‘rinishida yozing.',
          'String va number massivlari bilan sinab ko‘ring.',
        ],
      },
    ],
    homework: {
      title: 'Kichik User Management modeli',
      description: 'TypeScript yordamida User, Role Enum, CreateUserInput va Generic Repository interfeysini yarating.',
      difficulty: "O'rta",
      requirements: [
        'UserRole enum (ADMIN, AUTHOR, READER).',
        'User interface (id, fullName, email, role, createdAt).',
        'Generic Repository<T> interface (findAll, findById, create metodlari bilan).',
      ],
      expectedResult: 'Toza tipizatsiya qilingan model fayli.',
      checklist: [
        'Enum yaratildi',
        'Interface lar aniq yozildi',
        'Generic Repository interfeysi qo‘shildi',
      ],
    },
    quiz: [
      {
        id: 'd4-q1',
        question: 'Qaysi belgi Union type yaratish uchun ishlatiladi?',
        options: ['&', '|', '&&', '||'],
        correctIndex: 1,
        explanation: 'TypeScript da `|` belgisi Union (yoki u, yoki bu tip) uchun ishlatiladi.',
      },
      {
        id: 'd4-q2',
        question: 'Generics (<T>) ning asosiy maqsadi nima?',
        options: [
          'Kodni qisqartirish uchun tiplarni o‘chirish',
          'Tip xavfsizligini saqlagan holda qayta ishlatiluvchi komponentlar yaratish',
          'Faqat massivlar bilan ishlash',
          'CSS stillarini boshqarish',
        ],
        correctIndex: 1,
        explanation: 'Generics har xil turlar bilan bir xil mantiqni tip xavfsizligi bilan ishlatish imkonini beradi.',
      },
      {
        id: 'd4-q3',
        question: 'Ikkita interfeys yoki tipni birlashtirish (Intersection) uchun qaysi belgi ishlatiladi?',
        options: ['|', '&', '+', '::'],
        correctIndex: 1,
        explanation: '`&` belgisi ikkita tipning barcha maydonlarini birlashtiradi.',
      },
      {
        id: 'd4-q4',
        question: 'Enum nima uchun qulay?',
        options: [
          'Nomlangan o‘zgarmas qiymatlar to‘plamini yaratish uchun',
          'HTTP so‘rov yuborish uchun',
          'Tsikl yaratish uchun',
          'Fayl o‘qish uchun',
        ],
        correctIndex: 0,
        explanation: 'Enum cheklangan va aniq qiymatlar ro‘yxatini (masalan, Status, Role) ifodalash uchun qulay.',
      },
      {
        id: 'd4-q5',
        question: 'Obyekt strukturasini belgilashda NestJS da ko‘proq qaysi kalit so‘z ishlatiladi?',
        options: ['struct', 'interface', 'model', 'schema'],
        correctIndex: 1,
        explanation: 'TypeScript va NestJS da obyekt kontraktlari uchun `interface` (yoki klasslar) ishlatiladi.',
      },
    ],
    summary: [
      'Interface obyekt shaklini, Type alias esa murakkab tiplarni nomlashda qo‘llaniladi.',
      'Union (|) va Intersection (&) tiplarni moslashuvchan kombinatsiya qilish imkonini beradi.',
      'Generics (<T>) — professional TypeScript va NestJS kodining ajralmas qismidir.',
    ],
  },
  {
    dayNumber: 5,
    week: 1,
    title: 'OOP va Decorators',
    subtitle: 'Classes, Constructors, Inheritance, Access modifiers va Decorators',
    learningObjectives: [
      'TypeScript da Class va Constructor yaratish',
      'Access modifiers (public, private, protected, readonly) ni to‘g‘ri qo‘llash',
      'Inheritance (meros olish) va Abstract class larni tushunish',
      'Decoratorlar nima ekanligi va NestJS da qanday ishlashini anglash',
    ],
    estimatedTime: '75 daqiqa',
    requiredKnowledge: ['4-kun mavzusi'],
    theorySections: [
      {
        id: 'oop-basics',
        title: 'OOP asoslari: Class, Encapsulation va Access Modifiers',
        content: [
          "NestJS to'liq Object-Oriented Programming (OOP) tamoyillariga tayanadi: Controller, Service, Module, Guard — bularning barchasi TypeScript klasslaridir.",
          "Encapsulation (inkapsulyatsiya) — klass ichidagi ma'lumotlarni tashqi ta'sirdan himoya qilish. Buning uchun `private`, `protected`, `public` va `readonly` modifikatorlari ishlatiladi.",
        ],
        keyPoints: [
          '`public` — hamma joydan ochiq (standart holat).',
          '`private` — faqat shu klass ichida ko‘rinadi.',
          '`protected` — shu klass va undan meros olgan (extends) klasslarda ko‘rinadi.',
          '`abstract class` — to‘g‘ridan-to‘g‘ri obyekt yaratib bo‘lmaydigan, faqat meros olish uchun mo‘ljallangan asosiy klass.',
        ],
      },
      {
        id: 'decorators-intro',
        title: 'Decorators nima?',
        content: [
          "Decorator — bu klass, metod, xususiyat (property) yoki parametrga `@` belgisi bilan biriktiriladigan maxsus funksiya bo'lib, unga qo'shimcha metadata yoki xatti-harakat qo'shadi.",
          "NestJS da `@Controller()`, `@Injectable()`, `@Get()`, `@Body()` kabi barcha asosiy mexanizmlar aynan Decoratorlar yordamida ishlaydi.",
        ],
      },
    ],
    codeExamples: [
      {
        id: 'd5-ex1',
        title: 'OOP klassi va oddiy Custom Decorator',
        filename: 'oop-decorators.ts',
        language: 'typescript',
        isSimplified: true,
        simplifiedNote: "Custom decoratorning asosiy ishlash prinsipini ko'rsatuvchi soddalashtirilgan namuna.",
        code: `// Oddiy Class Decorator
function LogClass(constructor: Function) {
  console.log('Klass yuklandi:', constructor.name);
}

abstract class BaseEntity {
  constructor(public readonly id: number) {}
  abstract getInfo(): string;
}

@LogClass
class Product extends BaseEntity {
  private price: number;

  constructor(id: number, public name: string, price: number) {
    super(id);
    this.price = price;
  }

  getInfo(): string {
    return \`\${this.name} — \${this.price} so'm\`;
  }
}`,
        lineExplanations: [
          {
            lineRange: '2-4-qator',
            codeSnippet: 'function LogClass(constructor: Function)',
            explanation: "Klassga biriktirilganda uning nomini konsolga chiqaruvchi oddiy decorator.",
          },
          {
            lineRange: '6-9-qator',
            codeSnippet: 'abstract class BaseEntity',
            explanation: "Meros olish uchun umumiy asosiy klass. abstract metod bola klassda majburiy yoziladi.",
          },
          {
            lineRange: '11-12-qator',
            codeSnippet: '@LogClass class Product extends BaseEntity',
            explanation: "Product klassiga @LogClass decoratori qo'llanmoqda va BaseEntity dan meros olinmoqda.",
          },
          {
            lineRange: '13-qator',
            codeSnippet: 'private price: number;',
            explanation: "price maydoni tashqaridan to'g'ridan-to'g'ri o'zgartirilmasligi uchun private qilingan.",
          },
        ],
      },
    ],
    realWorldExamples: [
      {
        title: 'NestJS Dependency Injection',
        domain: 'NestJS Core',
        description:
          "NestJS da konstruktor ichiga `constructor(private readonly usersService: UsersService) {}` deb yozilganda, TypeScript ning parameter property va decorator metadata mexanizmi ishga tushadi.",
      },
    ],
    commonMistakes: [
      {
        mistake: 'tsconfig.json da experimentalDecorators yoqilmagan bo‘lishi',
        whyWrong: 'TypeScript klassik decoratorlarni tushunishi uchun `experimentalDecorators: true` va `emitDecoratorMetadata: true` kerak.',
        solution: 'NestJS CLI yaratgan loyihada bu sozlamalar tayyor bo‘ladi, qo‘lda sozlasangiz ularni yoqishni unutmang.',
      },
    ],
    practicalExercises: [
      {
        id: 'd5-p1',
        title: 'BankAccount klassi',
        description: 'private balance maydoniga ega BankAccount klassini yarating.',
        steps: [
          '`deposit(amount: number)` va `withdraw(amount: number)` metodlarini yozing.',
          'Balansdan ko‘p pul yechishga ruxsat bermang.',
          '`getBalance()` metodi orqali balansni qaytaring.',
        ],
      },
    ],
    homework: {
      title: 'OOP asosida kichik kutubxona tizimi',
      description: 'Abstract Person klassidan Student va Librarian klasslarini meros qilib oling va Kitob berish mantiqini yozing.',
      difficulty: "O'rta",
      requirements: [
        'Abstract klass va kamida 2 ta voris klass.',
        'private va readonly modifikatorlaridan foydalanish.',
        'Kamida 1 ta oddiy class decorator yozib ko‘rish.',
      ],
      expectedResult: 'OOP tamoyillariga to‘liq javob beruvchi TypeScript kodi.',
      checklist: [
        'Abstract class yaratildi',
        'Access modifiers to‘g‘ri qo‘llandi',
        'Decorator sinab ko‘rildi',
      ],
    },
    quiz: [
      {
        id: 'd5-q1',
        question: 'Qaysi access modifier maydonni faqat o‘z klassi va voris klasslar ichida ko‘rinadigan qiladi?',
        options: ['private', 'public', 'protected', 'readonly'],
        correctIndex: 2,
        explanation: '`protected` maydonlar o‘z klassida va undan extends olgan voris klasslarda ko‘rinadi.',
      },
      {
        id: 'd5-q2',
        question: 'Abstract class dan to‘g‘ridan-to‘g‘ri `new` kalit so‘zi bilan obyekt yaratish mumkinmi?',
        options: ['Ha, har doim', 'Yo‘q, undan faqat meros olish mumkin', 'Faqat constructor bo‘lmasa', 'Faqat static metodlar bilan'],
        correctIndex: 1,
        explanation: 'Abstract klassdan to‘g‘ridan-to‘g‘ri instansiya yaratib bo‘lmaydi.',
      },
      {
        id: 'd5-q3',
        question: 'TypeScript da Decorator qaysi belgi bilan yoziladi?',
        options: ['#', '$', '@', '&'],
        correctIndex: 2,
        explanation: 'Decoratorlar `@DecoratorName` ko‘rinishida yoziladi.',
      },
      {
        id: 'd5-q4',
        question: 'Konstruktorda `constructor(private readonly id: number)` yozish nimani anglatadi?',
        options: [
          'id faqat o‘qish uchun va klass ichida private xususiyat sifatida saqlanadi',
          'id hamma joydan o‘zgartirilishi mumkin',
          'id funksiyadan tashqarida e’lon qilinadi',
          'Sintaksis xato',
        ],
        correctIndex: 0,
        explanation: 'Bu TypeScript ning qisqa parameter property sintaksisi bo‘lib, private va readonly maydon yaratadi.',
      },
      {
        id: 'd5-q5',
        question: 'Voris klassda ota klass konstruktorini chaqirish uchun nima ishlatiladi?',
        options: ['parent()', 'base()', 'super()', 'this()'],
        correctIndex: 2,
        explanation: 'Ota klass konstruktorini chaqirish uchun `super()` ishlatiladi.',
      },
    ],
    summary: [
      'NestJS da deyarli barcha komponentlar klasslar va decoratorlar orqali quriladi.',
      'Encapsulation (private/protected) kodni ishonchli va himoyalangan qiladi.',
      'Decoratorlar klass va metodlarga qo‘shimcha metadata biriktirish imkonini beradi.',
    ],
  },
  {
    dayNumber: 6,
    week: 1,
    title: 'HTTP va REST API',
    subtitle: 'HTTP metodlari, Status kodlar, Request/Response va REST tamoyillari',
    learningObjectives: [
      'HTTP protokoli va Client-Server muloqotini tushunish',
      'GET, POST, PUT, PATCH, DELETE metodlari farqini bilish',
      'Asosiy HTTP status kodlarini (200, 201, 400, 401, 403, 404, 500) ajrata olish',
      'REST API tamoyillari va JSON formatini o‘zlashtirish',
    ],
    estimatedTime: '60 daqiqa',
    requiredKnowledge: ['1-kun mavzusi'],
    theorySections: [
      {
        id: 'http-methods',
        title: 'HTTP metodlari (CRUD amallari)',
        content: [
          "HTTP (HyperText Transfer Protocol) — internetda Client (Frontend/Mobil ilova) va Server (Backend) o'rtasidagi muloqot qoidasidir. Har bir muloqot Request (So'rov) va Response (Javob) dan iborat.",
        ],
        table: {
          headers: ['HTTP Metod', 'Maqsadi', 'Misol Endpoint'],
          rows: [
            ['GET', "Ma'lumot olish (o'qish)", 'GET /users'],
            ['POST', "Yangi ma'lumot yaratish", 'POST /users'],
            ['PUT', "Ma'lumotni to'liq yangilash", 'PUT /users/1'],
            ['PATCH', "Ma'lumotni qisman yangilash", 'PATCH /users/1'],
            ['DELETE', "Ma'lumotni o'chirish", 'DELETE /users/1'],
          ],
        },
      },
      {
        id: 'status-codes',
        title: 'HTTP Status kodlar va REST tamoyillari',
        content: [
          "Server har bir javob bilan birga 3 xonali status kod qaytaradi. Bu mijozga so'rov muvaffaqiyatli bo'lganini yoki qanday xato yuz berganini bildiradi.",
          "REST (Representational State Transfer) — API loyihalash arxitektura uslubi. Unda resurslar otlar (nouns) bilan nomlanadi (`/products`, `/orders`), harakatlar esa HTTP metodlari orqali ifodalanadi.",
        ],
        keyPoints: [
          '200 OK — muvaffaqiyatli bajarildi.',
          '201 Created — yangi resurs yaratildi (POST).',
          "400 Bad Request — mijoz noto'g'ri ma'lumot yubordi.",
          '401 Unauthorized — autentifikatsiya talab qilinadi.',
          '403 Forbidden — kirish taqiqlangan (huquq yetarli emas).',
          '404 Not Found — resurs topilmadi.',
          '500 Internal Server Error — serverdagi kutilmagan xato.',
        ],
      },
    ],
    codeExamples: [
      {
        id: 'd6-ex1',
        title: 'HTTP Request va Response tuzilishi (JSON)',
        language: 'json',
        code: `// POST /api/users Request Body
{
  "name": "Dilshod",
  "email": "dilshod@example.com",
  "role": "USER"
}

// 201 Created Response Body
{
  "id": 101,
  "name": "Dilshod",
  "email": "dilshod@example.com",
  "role": "USER",
  "createdAt": "2026-11-29T10:00:00.000Z"
}`,
        lineExplanations: [
          {
            lineRange: '1-6-qator',
            codeSnippet: 'POST /api/users Request Body',
            explanation: "Mijoz serverga yangi foydalanuvchi yaratish uchun JSON formatida ma'lumot yubormoqda.",
          },
          {
            lineRange: '8-15-qator',
            codeSnippet: '201 Created Response Body',
            explanation: "Server yangi yozuvni yaratib, 201 status kodi bilan yaratilgan obyektni qaytarmoqda.",
          },
        ],
      },
    ],
    realWorldExamples: [
      {
        title: 'RESTful Endpoint nomlash',
        domain: 'API Design',
        description:
          "Yomon amaliyot: `POST /createUser` yoki `GET /getAllUsers`. To'g'ri RESTful amaliyot: `POST /users` va `GET /users`.",
      },
    ],
    commonMistakes: [
      {
        mistake: 'PUT va PATCH ni bir xil deb bilish',
        whyWrong: 'PUT butun resursni almashtiradi, PATCH esa faqat yuborilgan maydonlarni qisman yangilaydi.',
        solution: 'Faqat bitta maydonni (masalan, parol yoki ismni) yangilashda PATCH ishlating.',
      },
    ],
    practicalExercises: [
      {
        id: 'd6-p1',
        title: 'Status kodlarni moslashtirish',
        description: 'Quyidagi holatlar uchun to‘g‘ri HTTP metod va status kodni aniqlang:',
        steps: [
          'Foydalanuvchi bazada yo‘q ID bilan maqola so‘radi -> GET, 404 Not Found.',
          'Email kiritmasdan ro‘yxatdan o‘tishga urindi -> POST, 400 Bad Request.',
          'Token yubormasdan profil sahifasini so‘radi -> GET, 401 Unauthorized.',
        ],
      },
    ],
    homework: {
      title: 'REST API endpointlar loyihasi',
      description: 'Onlayn do‘kon (Products va Orders) uchun to‘liq REST API endpointlar jadvalini loyihalang.',
      difficulty: 'Oson',
      requirements: [
        'Kamida 8 ta endpoint (GET, POST, PATCH, DELETE).',
        'Har bir endpoint uchun kutilayotgan Request va Response JSON namunasi.',
        'Har bir holat uchun mos HTTP status kodlar.',
      ],
      expectedResult: 'Toza va REST standartlariga mos API spetsifikatsiyasi.',
      checklist: [
        'Endpoint nomlarida fe’llar ishlatilmadi (masalan /getProducts emas, /products)',
        'Status kodlar to‘g‘ri tanlandi',
        'JSON misollar yozildi',
      ],
    },
    quiz: [
      {
        id: 'd6-q1',
        question: 'Yangi ma’lumot muvaffaqiyatli yaratilganda qaysi HTTP status kodi qaytariladi?',
        options: ['200 OK', '201 Created', '204 No Content', '400 Bad Request'],
        correctIndex: 1,
        explanation: 'POST so‘rovi orqali yangi resurs yaratilganda 201 Created qaytarish standart hisoblanadi.',
      },
      {
        id: 'd6-q2',
        question: 'Ma’lumotni qisman (faqat ayrim maydonlarini) yangilash uchun qaysi HTTP metod ishlatiladi?',
        options: ['GET', 'POST', 'PATCH', 'DELETE'],
        correctIndex: 2,
        explanation: 'PATCH qisman yangilash uchun, PUT esa to‘liq almashtirish uchun mo‘ljallangan.',
      },
      {
        id: 'd6-q3',
        question: '403 Forbidden status kodi nimani anglatadi?',
        options: [
          'Sahifa topilmadi',
          'Server ishdan chiqdi',
          'Foydalanuvchi tizimga kirgan, lekin bu amal uchun huquqi yo‘q',
          'JSON xato formatda',
        ],
        correctIndex: 2,
        explanation: '401 autentifikatsiya yo‘qligini, 403 esa huquq (authorization) yetishmasligini bildiradi.',
      },
      {
        id: 'd6-q4',
        question: 'REST API da endpoint nomlari qanday bo‘lishi tavsiya etiladi?',
        options: [
          'Fe’llar bilan (masalan, /getUsers)',
          'Otlar (resurs nomlari) bilan (masalan, /users)',
          'Faqat katta harflarda',
          'Barcha so‘rovlar uchun faqat POST',
        ],
        correctIndex: 1,
        explanation: 'REST tamoyiliga ko‘ra URL resursni (otni) ifodalaydi, harakatni esa HTTP metod bildiradi.',
      },
      {
        id: 'd6-q5',
        question: 'Serverda kutilmagan ichki xatolik yuz berganda qaysi status kod qaytadi?',
        options: ['400', '404', '500', '301'],
        correctIndex: 2,
        explanation: '500 Internal Server Error — server tarafidagi kutilmagan xato.',
      },
    ],
    summary: [
      'HTTP metodlari (GET, POST, PUT, PATCH, DELETE) CRUD operatsiyalarini ifodalaydi.',
      'Status kodlar (2xx, 4xx, 5xx) so‘rov natijasini aniq bildiradi.',
      'REST API toza, bashorat qilinadigan va standartlashgan endpointlar qurish imkonini beradi.',
    ],
  },
  {
    dayNumber: 7,
    week: 1,
    title: '1-Hafta Yakuniy Takrorlash va Nazorat',
    subtitle: '1–6-kun mavzularini mustahkamlash, 20 ta test va amaliy topshiriqlar',
    isReviewDay: true,
    learningObjectives: [
      '1-haftada o‘tilgan barcha nazariy bilimlarni tizimlashtirish',
      'TypeScript tiplari, OOP va Decoratorlar bo‘yicha ko‘nikmalarni tekshirish',
      'HTTP va REST API tamoyillarini mustahkamlash',
      '20 ta nazariy testdan muvaffaqiyatli o‘tish',
    ],
    estimatedTime: '90 daqiqa',
    requiredKnowledge: ['1–6-kunlarning barchasi'],
    theorySections: [
      {
        id: 'w1-review',
        title: '1-Hafta xulosasi: Nimani o‘rgandik?',
        content: [
          "Birinchi hafta davomida biz zamonaviy Backend dasturlashning poydevorini qurdik: Frontend va Backend farqidan boshlab, Node.js, NestJS CLI, TypeScript ning barcha asosiy va ilg'or turlari, OOP, Decoratorlar hamda HTTP/REST API tamoyillarini o'rgandik.",
          "Keyingi haftada (2-hafta) biz bevosita NestJS ning yuragi bo'lgan Modules, Controllers, Services, Dependency Injection, DTO va Middleware lar bilan ishlaymiz.",
        ],
        keyPoints: [
          'NestJS = TypeScript + OOP + Modular Architecture + Express/Fastify.',
          'TypeScript da `interface`, `type`, `enum` va `generic (<T>)` lar kod xavfsizligini ta’minlaydi.',
          'REST API da URL resursni, HTTP metod esa amalni bildiradi.',
        ],
      },
    ],
    codeExamples: [
      {
        id: 'd7-ex1',
        title: '1-Hafta integratsiya namunasi: Typed REST Service modeli',
        filename: 'week1-review.ts',
        language: 'typescript',
        code: `enum TaskStatus {
  OPEN = 'OPEN',
  DONE = 'DONE',
}

interface Task {
  id: number;
  title: string;
  status: TaskStatus;
}

class TaskManager {
  private tasks: Task[] = [];

  addTask(title: string): Task {
    const newTask: Task = {
      id: this.tasks.length + 1,
      title,
      status: TaskStatus.OPEN,
    };
    this.tasks.push(newTask);
    return newTask;
  }

  getAll(): Task[] {
    return this.tasks;
  }
}`,
        lineExplanations: [
          {
            lineRange: '1-10-qator',
            codeSnippet: 'enum TaskStatus / interface Task',
            explanation: 'Vazifa holatlari uchun Enum va vazifa strukturasi uchun Interface.',
          },
          {
            lineRange: '12-28-qator',
            codeSnippet: 'class TaskManager',
            explanation: 'OOP inkapsulyatsiyasi (private tasks) orqali vazifalarni boshqaruvchi klass.',
          },
        ],
      },
    ],
    realWorldExamples: [
      {
        title: 'Backend intervyu tayyorgarligi',
        domain: 'Texnik suhbat',
        description:
          'Junior/Middle NestJS dasturchi suhbatlarida aynan TypeScript Generics, OOP access modifiers va HTTP status kodlar eng ko‘p so‘raladigan mavzulardandir.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'TypeScript asoslarini yaxshi tushunmasdan NestJS ga sakrash',
        whyWrong: 'NestJS decoratorlari va DI mexanizmi TypeScript tiplariga bevosita bog‘liq.',
        solution: 'Testdagi xato qilgan savollaringizga qaytib, 3–5-kun darslarini takrorlang.',
      },
    ],
    practicalExercises: [
      {
        id: 'd7-p1',
        title: '5 ta TypeScript amaliy mashqi',
        description: 'Quyidagi 5 ta kichik vazifani TypeScript da yozib chiqing:',
        steps: [
          '1. `Book` interfeysi va `Genre` enumini yarating.',
          '2. `filterByGenre<T extends { genre: string }>` generic funksiyasini yozing.',
          '3. `Library` klassini `private books` bilan yarating.',
          '4. `addBook` va `removeBook` metodlarini qo‘shing.',
          '5. Kitoblar ro‘yxati uchun REST API endpointlarini (GET, POST, DELETE) qog‘ozga chizing.',
        ],
      },
    ],
    homework: {
      title: '1-Hafta Mustaqil Topshirig‘i: In-Memory Todo Manager',
      description: 'TypeScript OOP va Generics dan foydalanib to‘liq tipizatsiyalangan Todo Manager modulini yozing.',
      difficulty: "O'rta",
      requirements: [
        'Todo interface va TodoStatus enum.',
        'BaseStorage<T> generic klassi.',
        'TodoService extends BaseStorage<Todo>.',
        'Kamida 4 ta CRUD metodi.',
      ],
      expectedResult: '2-hafta NestJS darslariga tayyor mustahkam TypeScript kodi.',
      checklist: [
        '20 ta nazariy test topshirildi',
        '5 ta amaliy mashq bajarildi',
        'Mustaqil Todo Manager kodi yozildi',
      ],
    },
    quiz: [
      {
        id: 'd7-q1',
        question: 'Frontend va Backend o‘rtasidagi asosiy muloqot formati odatda qaysi?',
        options: ['CSV', 'JSON', 'EXE', 'PSD'],
        correctIndex: 1,
        explanation: 'Zamonaviy REST API larda ma’lumot almashish uchun JSON formati ishlatiladi.',
        category: 'Asoslar',
      },
      {
        id: 'd7-q2',
        question: 'Node.js qaysi modelda ishlaydi?',
        options: ['Multi-threaded blocking', 'Single-threaded non-blocking I/O', 'Faqat sinxron', 'Brauzerga bog‘liq'],
        correctIndex: 1,
        explanation: 'Node.js Event Loop ga asoslangan single-threaded non-blocking I/O modelida ishlaydi.',
        category: 'Node.js',
      },
      {
        id: 'd7-q3',
        question: 'NestJS ning Express dan asosiy ustunligi nimada?',
        options: [
          'Aniq modulli arxitektura va TypeScript qo‘llab-quvvatlashi',
          'CSS ni avtomatik yozishi',
          'Internetga ulanmasdan ishlashi',
          'Faqat HTML qaytarishi',
        ],
        correctIndex: 0,
        explanation: 'NestJS tayyor arxitektura, DI va TypeScript bilan katta loyihalarni tartibli saqlaydi.',
        category: 'NestJS',
      },
      {
        id: 'd7-q4',
        question: 'NestJS loyihasida `nest new app` buyrug‘i nima qiladi?',
        options: ['Serverni o‘chiradi', 'Yangi NestJS loyiha shablonini yaratadi', 'Bazani tozalaydi', 'Test yozadi'],
        correctIndex: 1,
        explanation: 'nest new buyrug‘i yangi loyiha papkasi va boshlang‘ich fayllarini yaratadi.',
        category: 'CLI',
      },
      {
        id: 'd7-q5',
        question: 'src/main.ts faylida `app.listen(3000)` nimani anglatadi?',
        options: [
          '3000 ta foydalanuvchi yaratishni',
          'Serverni 3000-portda ishga tushirishni',
          '3000 soniya kutishni',
          '3000 ta fayl yuklashni',
        ],
        correctIndex: 1,
        explanation: 'app.listen(3000) HTTP serverni 3000-portda so‘rovlarni qabul qilishga tayyorlaydi.',
        category: 'CLI',
      },
      {
        id: 'd7-q6',
        question: 'TypeScript da Type Inference nima?',
        options: [
          'Boshlang‘ich qiymatga qarab tipni avtomatik aniqlash',
          'Kodni siqish',
          'Xatolarni yashirish',
          'Serverni tezlashtirish',
        ],
        correctIndex: 0,
        explanation: 'Masalan, `let x = 5` yozilganda TypeScript x ni avtomatik `number` deb belgilaydi.',
        category: 'TypeScript',
      },
      {
        id: 'd7-q7',
        question: 'Quyidagilardan qaysi biri to‘g‘ri optional parametr sintaksisi?',
        options: ['name!: string', 'name?: string', '?name: string', 'optional name: string'],
        correctIndex: 1,
        explanation: 'Parametr nomidan keyin `?` qo‘yiladi.',
        category: 'TypeScript',
      },
      {
        id: 'd7-q8',
        question: 'Funksiyadan qiymat qaytmasa qaysi tur ishlatiladi?',
        options: ['undefined', 'void', 'never', 'any'],
        correctIndex: 1,
        explanation: 'Qiymat qaytarmaydigan funksiyalar `: void` turiga ega bo‘ladi.',
        category: 'TypeScript',
      },
      {
        id: 'd7-q9',
        question: '`type ID = string | number;` qanday tur hisoblanadi?',
        options: ['Intersection type', 'Union type', 'Enum', 'Tuple'],
        correctIndex: 1,
        explanation: '`|` belgisi Union type ni bildiradi.',
        category: 'TypeScript',
      },
      {
        id: 'd7-q10',
        question: 'Generic `<T>` nima uchun kerak?',
        options: [
          'Tipni saqlab qolgan holda universal kod yozish uchun',
          'Faqat string uchun',
          'Tsikllarni to‘xtatish uchun',
          'Xotirani tozalash uchun',
        ],
        correctIndex: 0,
        explanation: 'Generics turli ma’lumot turlari bilan xavfsiz ishlash imkonini beradi.',
        category: 'TypeScript',
      },
      {
        id: 'd7-q11',
        question: 'Enum nimani ifodalaydi?',
        options: ['Massiv uzunligini', 'Nomlangan konstantalar to‘plamini', 'Asinxron funksiyani', 'HTTP xatosini'],
        correctIndex: 1,
        explanation: 'Enum aniq qiymatlar ro‘yxatini nomlash uchun ishlatiladi.',
        category: 'TypeScript',
      },
      {
        id: 'd7-q12',
        question: 'OOP da `private` modifikatori nimani ta’minlaydi?',
        options: [
          'Maydonni faqat o‘z klassi ichida ishlatishni',
          'Hamma joyda ko‘rinishini',
          'Voris klasslarda o‘zgartirishni',
          'JSON ga aylantirishni',
        ],
        correctIndex: 0,
        explanation: 'private maydonlarga tashqaridan murojaat qilib bo‘lmaydi.',
        category: 'OOP',
      },
      {
        id: 'd7-q13',
        question: 'Abstract klassdan `new` bilan obyekt yaratish mumkinmi?',
        options: ['Ha', 'Yo‘q', 'Faqat 1 marta', 'Faqat async bilan'],
        correctIndex: 1,
        explanation: 'Abstract klasslar faqat meros olish uchun mo‘ljallangan.',
        category: 'OOP',
      },
      {
        id: 'd7-q14',
        question: 'Decoratorlar TypeScript va NestJS da qanday vazifa bajaradi?',
        options: [
          'Klass va metodlarga metadata yoki qo‘shimcha mantiq qo‘shadi',
          'CSS ranglarini o‘zgartiradi',
          'Ma’lumotlar bazasini o‘chiradi',
          'Brauzer tarixini tozalaydi',
        ],
        correctIndex: 0,
        explanation: 'Decoratorlar `@` belgisi bilan yozilib, metaprogramming imkoniyatini beradi.',
        category: 'OOP',
      },
      {
        id: 'd7-q15',
        question: 'Qaysi HTTP metod mavjud resursni qisman yangilash uchun ishlatiladi?',
        options: ['POST', 'PUT', 'PATCH', 'GET'],
        correctIndex: 2,
        explanation: 'PATCH qisman yangilash uchun mo‘ljallangan.',
        category: 'HTTP',
      },
      {
        id: 'd7-q16',
        question: '401 Unauthorized nimani bildiradi?',
        options: [
          'Resurs topilmadi',
          'Foydalanuvchi autentifikatsiyadan o‘tmagan',
          'Server xatosi',
          'Muvaffaqiyatli yaratildi',
        ],
        correctIndex: 1,
        explanation: '401 — mijoz tizimga kirmagan (token yo‘q yoki yaroqsiz).',
        category: 'HTTP',
      },
      {
        id: 'd7-q17',
        question: '200 OK status kodi nimani anglatadi?',
        options: ['So‘rov muvaffaqiyatli bajarildi', 'Ruxsat yo‘q', 'Yangi sahifaga yo‘naltirildi', 'Server band'],
        correctIndex: 0,
        explanation: '200 OK — standart muvaffaqiyatli HTTP javob kodi.',
        category: 'HTTP',
      },
      {
        id: 'd7-q18',
        question: 'REST API da barcha mahsulotlarni olish uchun qaysi endpoint to‘g‘ri?',
        options: ['POST /getProducts', 'GET /products', 'GET /fetchAllProducts', 'DELETE /products'],
        correctIndex: 1,
        explanation: 'REST da resurs nomi ot bilan (`products`), amal esa HTTP metod (`GET`) bilan beriladi.',
        category: 'REST',
      },
      {
        id: 'd7-q19',
        question: '404 Not Found qachon qaytariladi?',
        options: [
          'So‘ralgan resurs mavjud bo‘lmaganda',
          'Parol xato bo‘lganda',
          'Server o‘chib qolganda',
          'Yangi yozuv yaratilganda',
        ],
        correctIndex: 0,
        explanation: '404 — so‘ralgan manzil yoki ma’lumot topilmadi.',
        category: 'HTTP',
      },
      {
        id: 'd7-q20',
        question: 'NestJS ilovasida barcha modullarni birlashtiruvchi asosiy modul qaysi?',
        options: ['MainModule', 'CoreModule', 'AppModule', 'RootController'],
        correctIndex: 2,
        explanation: 'AppModule (src/app.module.ts) ildiz modul hisoblanadi.',
        category: 'NestJS',
      },
    ],
    summary: [
      '1-hafta muvaffaqiyatli yakunlandi!',
      'Siz Backend, TypeScript, OOP, Decoratorlar va REST API asoslarini o‘zlashtirdingiz.',
      '2-haftada haqiqiy NestJS modullari, controllerlari va servislarini yaratishga o‘tasiz.',
    ],
  },
];
