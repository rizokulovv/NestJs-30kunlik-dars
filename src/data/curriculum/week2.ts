import type { DayLesson } from '../../types/curriculum';

export const week2Days: DayLesson[] = [
  {
    dayNumber: 8,
    week: 2,
    title: 'Modules',
    subtitle: 'Module konsepsiyasi, Root Module, Feature Modules, Imports va Exports',
    learningObjectives: [
      'NestJS da Module tushunchasini va nima uchun kerakligini anglash',
      'Root Module (AppModule) va Feature Modules farqini bilish',
      '@Module() dekoratori metama’lumotlari: imports, controllers, providers, exports',
      'Modullar o‘rtasida servislarni ulashish (exports/imports) ni o‘rganish',
    ],
    estimatedTime: '60 daqiqa',
    requiredKnowledge: ['1-Hafta bilimlari (TypeScript, Decorators)'],
    theorySections: [
      {
        id: 'module-concept',
        title: 'NestJS da Module nima?',
        content: [
          "Module — bu `@Module()` dekoratori bilan belgilangan klass bo'lib, ilovaning bir-biriga yaqin qismlarini (masalan, Users, Products, Auth) mantiqiy bloklarga ajratadi.",
          "Har bir NestJS ilovasida kamida bitta ildiz modul — `AppModule` bo'ladi. Ilova kengaygani sari har bir biznes sohasi uchun alohida Feature Module (masalan, `UsersModule`, `ProductsModule`) yaratiladi.",
        ],
        table: {
          headers: ['Metadata maydoni', 'Vazifasi'],
          rows: [
            ['controllers', 'Ushbu modulga tegishli Controller klasslari ro‘yxati.'],
            ['providers', 'NestJS Injector tomonidan yaratiladigan va shu modulda ishlatiladigan Service/Provider lar.'],
            ['imports', 'Boshqa modullardan eksport qilingan providerlardan foydalanish uchun ulanadigan modullar.'],
            ['exports', 'Ushbu modulning boshqa modullar ham ishlata olishi uchun ochib berilgan providerlari.'],
          ],
        },
      },
    ],
    codeExamples: [
      {
        id: 'd8-ex1',
        title: 'UsersModule va AppModule da ulash',
        filename: 'src/users/users.module.ts',
        language: 'typescript',
        code: `import { Module } from '@nestjs/common';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';

@Module({
  controllers: [UsersController],
  providers: [UsersService],
  exports: [UsersService], // Boshqa modullar ham UsersService dan foydalanishi uchun
})
export class UsersModule {}

// src/app.module.ts
import { Module } from '@nestjs/common';
import { UsersModule } from './users/users.module';
import { ProductsModule } from './products/products.module';

@Module({
  imports: [UsersModule, ProductsModule],
})
export class AppModule {}`,
        lineExplanations: [
          {
            lineRange: '5-9-qator',
            codeSnippet: '@Module({ controllers, providers, exports })',
            explanation: 'UsersModule o‘z controlleri va servisini ro‘yxatdan o‘tkazadi hamda UsersService ni tashqariga eksport qiladi.',
          },
          {
            lineRange: '18-qator',
            codeSnippet: 'imports: [UsersModule, ProductsModule]',
            explanation: 'AppModule barcha feature modullarni birlashtiradi.',
          },
        ],
      },
    ],
    realWorldExamples: [
      {
        title: 'AuthModule va UsersModule bog‘lanishi',
        domain: 'Enterprise NestJS',
        description:
          'AuthModule foydalanuvchini tekshirish uchun UsersService ga muhtoj bo‘ladi. Buning uchun UsersModule da `exports: [UsersService]`, AuthModule da esa `imports: [UsersModule]` yoziladi.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Boshqa modulning servisini to‘g‘ridan-to‘g‘ri providers ga qo‘shish',
        whyWrong: 'Bu servisning yangi alohida nusxasini yaratadi va xotira/holat muammolariga olib keladi.',
        solution: 'Servisni o‘z modulida `exports` qiling va kerakli modulga o‘sha modulni `imports` qiling.',
      },
    ],
    practicalExercises: [
      {
        id: 'd8-p1',
        title: 'UsersModule va ProductsModule yaratish',
        description: 'CLI yordamida ikkita modul yarating va AppModule ga ulang.',
        steps: [
          '`nest g module users` buyrug‘ini bajaring.',
          '`nest g module products` buyrug‘ini bajaring.',
          'AppModule imports massivida ikkala modul paydo bo‘lganini tekshiring.',
        ],
      },
    ],
    homework: {
      title: 'Modulli arxitektura yaratish',
      description: 'Onlayn ta’lim platformasi uchun AuthModule, CoursesModule va EnrollmentsModule tuzilmasini loyihalang.',
      difficulty: 'Oson',
      requirements: [
        'Har bir modul uchun @Module() strukturasini yozing.',
        'CoursesModule dan CoursesService ni eksport qiling va EnrollmentsModule ga import qiling.',
      ],
      expectedResult: 'Toza modulli arxitektura kodi va bog‘liqliklar izohi.',
      checklist: [
        '3 ta feature module yozildi',
        'exports va imports to‘g‘ri bog‘landi',
        'AppModule da barcha modullar jamlandi',
      ],
    },
    quiz: [
      {
        id: 'd8-q1',
        question: 'NestJS ilovasida ildiz modul odatda qanday nomlanadi?',
        options: ['MainModule', 'AppModule', 'RootModule', 'CoreModule'],
        correctIndex: 1,
        explanation: 'Standart NestJS loyihasida ildiz modul AppModule deb nomlanadi.',
      },
      {
        id: 'd8-q2',
        question: 'Bir modul ichidagi servisni boshqa modulda ishlatish uchun nima qilish kerak?',
        options: [
          'Servisni `exports` massiviga qo‘shish va modulni boshqa modulga `imports` qilish',
          'Servisni main.ts da e’lon qilish',
          'Servisni global o‘zgaruvchi qilish',
          'Controller ga import qilish',
        ],
        correctIndex: 0,
        explanation: 'Modullar inkapsulyatsiyalangan: servis tashqarida ko‘rinishi uchun `exports` qilinishi shart.',
      },
      {
        id: 'd8-q3',
        question: 'CLI orqali `users` modulini yaratish buyrug‘i qaysi?',
        options: ['nest new module users', 'nest g module users', 'nest create users', 'npm run module users'],
        correctIndex: 1,
        explanation: '`nest g module <nomi>` (generate) buyrug‘i yangi modul yaratadi.',
      },
      {
        id: 'd8-q4',
        question: '@Module() dekoratoridagi `controllers` massivi nimani saqlaydi?',
        options: [
          'Ma’lumotlar bazasi jadvallarini',
          'Ushbu modulga tegishli HTTP controller klasslarini',
          'CSS fayllarni',
          'Test fayllarini',
        ],
        correctIndex: 1,
        explanation: 'controllers massivi shu modulda faollashadigan controllerlarni ro‘yxatga oladi.',
      },
      {
        id: 'd8-q5',
        question: 'Modullararo aylanma bog‘liqlik (Circular Dependency) nima?',
        options: [
          'Module A Module B ni, Module B esa Module A ni import qilishi',
          'Bitta modulda 2 ta servis bo‘lishi',
          'AppModule bo‘sh bo‘lishi',
          'Controller da metod yo‘qligi',
        ],
        correctIndex: 0,
        explanation: 'Ikki modul bir-birini o‘zaro import qilganda circular dependency yuzaga keladi (uni `forwardRef` yoki arxitekturani ajratish bilan hal qilinadi).',
      },
    ],
    summary: [
      'Modullar NestJS ilovasini mantiqiy va mustaqil bo‘laklarga ajratadi.',
      'exports va imports orqali modullararo xavfsiz hamkorlik yo‘lga qo‘yiladi.',
    ],
  },
  {
    dayNumber: 9,
    week: 2,
    title: 'Controllers',
    subtitle: 'Routing, @Controller(), @Get(), @Post(), @Put(), @Patch(), @Delete() va Parametrlar',
    learningObjectives: [
      'Controller vazifasi va Routing mexanizmini tushunish',
      'HTTP metod dekoratorlari (@Get, @Post, @Put, @Patch, @Delete) ni qo‘llash',
      'Route parameters (@Param) va Query parameters (@Query) bilan ishlash',
      'To‘liq CRUD endpointlarini tashkil qilish',
    ],
    estimatedTime: '65 daqiqa',
    requiredKnowledge: ['6-kun (HTTP/REST)', '8-kun (Modules)'],
    theorySections: [
      {
        id: 'controller-role',
        title: 'Controller nima vazifani bajaradi?',
        content: [
          "Controller kiruvchi HTTP so'rovlarni qabul qilish va mijozga javob (Response) qaytarish uchun javobgar. Muhim qoida: Controller ichida og'ir biznes mantiq yozilmaydi — u faqat so'rovni qabul qilib, Service ga uzatadi.",
          "`@Controller('users')` dekoratori ushbu klassdagi barcha route lar `/users` prefiksi bilan boshlanishini bildiradi.",
        ],
        keyPoints: [
          "`@Get(':id')` — dinamik route parametri (masalan `/users/42`).",
          "`@Query('page')` — URL query string dan qiymat oladi (masalan `/users?page=2`).",
          "`@HttpCode(201)` — kerak bo'lganda javob status kodini o'zgartirish uchun ishlatiladi.",
        ],
      },
    ],
    codeExamples: [
      {
        id: 'd9-ex1',
        title: 'UsersController — CRUD Routing',
        filename: 'src/users/users.controller.ts',
        language: 'typescript',
        isSimplified: true,
        simplifiedNote: "Bu yerda Service ulanishidan oldingi soddalashtirilgan Controller ko'rsatilgan.",
        code: `import { Controller, Get, Post, Patch, Delete, Param, Query, Body } from '@nestjs/common';

@Controller('users')
export class UsersController {
  @Get()
  findAll(@Query('role') role?: string) {
    return { message: 'Barcha foydalanuvchilar', filterRole: role ?? 'all' };
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return { message: \`ID=\${id} bo'yicha foydalanuvchi\` };
  }

  @Post()
  create(@Body() body: { name: string; email: string }) {
    return { message: 'Yangi foydalanuvchi yaratildi', data: body };
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() body: { name?: string }) {
    return { message: \`ID=\${id} yangilandi\`, changes: body };
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return { message: \`ID=\${id} o'chirildi\` };
  }
}`,
        lineExplanations: [
          {
            lineRange: '3-qator',
            codeSnippet: "@Controller('users')",
            explanation: 'Barcha metodlar `/users` asosiy yo‘li ostida ishlaydi.',
          },
          {
            lineRange: '5-8-qator',
            codeSnippet: "@Get() findAll(@Query('role') role?: string)",
            explanation: 'GET /users?role=ADMIN kabi query parametrni qabul qiladi.',
          },
          {
            lineRange: '10-13-qator',
            codeSnippet: "@Get(':id') findOne(@Param('id') id: string)",
            explanation: 'GET /users/15 so‘rovida `15` qiymatini `id` parametriga oladi.',
          },
          {
            lineRange: '15-18-qator',
            codeSnippet: '@Post() create(@Body() body: ...)',
            explanation: 'POST so‘rovining JSON tanasini (Body) qabul qiladi.',
          },
        ],
      },
    ],
    realWorldExamples: [
      {
        title: 'Route tartibi muammosi',
        domain: 'NestJS Routing',
        description:
          "Agar `@Get('profile')` route i `@Get(':id')` dan keyin yozilsa, `/users/profile` so'rovi `:id = 'profile'` deb tushuniladi. Shuning uchun statik route lar doimo dinamik `:id` dan oldin yoziladi.",
      },
    ],
    commonMistakes: [
      {
        mistake: 'Dinamik `:id` route ini statik route dan oldin yozish',
        whyWrong: 'Express/NestJS route larni yuqoridan pastga tekshiradi va `:id` har qanday matnni ushlab qoladi.',
        solution: "Statik route larni (`@Get('active')`, `@Get('me')`) doimo `@Get(':id')` dan yuqoriga qo'ying.",
      },
    ],
    practicalExercises: [
      {
        id: 'd9-p1',
        title: 'UsersController CRUD endpointlari',
        description: 'UsersController yarating va barcha 5 ta CRUD endpointni Postman/Thunder Client da sinab ko‘ring.',
        steps: [
          '`nest g controller users` buyrug‘ini bering.',
          'GET, POST, PATCH, DELETE metodlarini yozing.',
          'Query va Param qiymatlarini javobda qaytaring.',
        ],
      },
    ],
    homework: {
      title: 'ProductsController yaratish',
      description: 'Mahsulotlar uchun to‘liq CRUD ProductsController yarating.',
      difficulty: 'Oson',
      requirements: [
        'GET /products (category va minPrice query parametrlari bilan).',
        'GET /products/:id, POST /products, PATCH /products/:id, DELETE /products/:id.',
      ],
      expectedResult: 'To‘liq ishlaydigan ProductsController klassi.',
      checklist: [
        '@Controller("products") qo‘yildi',
        'Query va Param dekoratorlari ishlatildi',
        'Statik va dinamik route lar tartibi to‘g‘ri',
      ],
    },
    quiz: [
      {
        id: 'd9-q1',
        question: 'Controller klassini belgilash uchun qaysi dekorator ishlatiladi?',
        options: ['@Route()', '@Controller()', '@Endpoint()', '@Injectable()'],
        correctIndex: 1,
        explanation: '@Controller() dekoratori klassni HTTP so‘rovlarini boshqaruvchi sifatida belgilaydi.',
      },
      {
        id: 'd9-q2',
        question: 'URL manzildagi `/users/25` dan `25` ni olish uchun qaysi dekorator kerak?',
        options: ['@Query("id")', '@Body("id")', '@Param("id")', '@Headers("id")'],
        correctIndex: 2,
        explanation: 'Route parametrlari `@Param()` dekoratori bilan olinadi.',
      },
      {
        id: 'd9-q3',
        question: '`/products?page=2&limit=10` dan `page` ni olish uchun qaysi dekorator ishlatiladi?',
        options: ['@Param("page")', '@Query("page")', '@Body("page")', '@Get("page")'],
        correctIndex: 1,
        explanation: 'So‘roq belgisidan keyingi parametrlar `@Query()` orqali olinadi.',
      },
      {
        id: 'd9-q4',
        question: '@Get("me") va @Get(":id") bitta controllerda bo‘lsa, qaysi biri yuqorida turishi kerak?',
        options: ['@Get(":id")', '@Get("me")', 'Farqi yo‘q', 'Ikkalasini yozib bo‘lmaydi'],
        correctIndex: 1,
        explanation: 'Statik route (@Get("me")) doimo dinamik route (@Get(":id")) dan oldin turishi kerak.',
      },
      {
        id: 'd9-q5',
        question: 'POST so‘rovi muvaffaqiyatli bo‘lganda NestJS standart holatda qaysi status kodni qaytaradi?',
        options: ['200', '201', '204', '400'],
        correctIndex: 1,
        explanation: 'NestJS da @Post() standart sifatida 201 Created status kodini qaytaradi (qolganlari 200 OK).',
      },
    ],
    summary: [
      'Controller faqat HTTP so‘rovni qabul qilish va javob qaytarish uchun javobgar.',
      '@Param(), @Query() va @Body() ma’lumotlarni qabul qilishning asosiy vositalaridir.',
    ],
  },
  {
    dayNumber: 10,
    week: 2,
    title: 'Providers and Services',
    subtitle: '@Injectable(), Dependency Injection va Service arxitekturasi',
    learningObjectives: [
      'Provider va Service tushunchalarini farqlash',
      '@Injectable() dekoratorining vazifasini bilish',
      'Dependency Injection (DI) va Constructor Injection qanday ishlashini tushunish',
      'Controller va Service o‘rtasida toza aloqa o‘rnatish',
    ],
    estimatedTime: '70 daqiqa',
    requiredKnowledge: ['8-kun (Modules)', '9-kun (Controllers)'],
    theorySections: [
      {
        id: 'providers-di',
        title: 'Providers, Services va Dependency Injection',
        content: [
          "Provider — bu NestJS ning asosiy tushunchasi. Ko'plab asosiy NestJS klasslari (Services, Repositories, Factories, Helpers) provider sifatida qaralishi mumkin. Provider ning asosiy g'oyasi — u boshqa klasslarga bog'liqlik sifatida 'inject' (kiritilishi) mumkin.",
          "Dependency Injection (DI) — bu dizayn patterni bo'lib, klass o'ziga kerakli obyektni o'zi `new UsersService()` deb yaratmaydi, balki NestJS IoC (Inversion of Control) konteyneri uni konstruktor orqali tayyor holda beradi.",
        ],
        keyPoints: [
          "`@Injectable()` dekoratori klassni NestJS DI konteyneri boshqarishi mumkinligini bildiradi.",
          "Standart holatda NestJS providerlari Singleton hisoblanadi — butun ilova bo'ylab bitta nusxa ishlatiladi.",
          "Constructor injection: `constructor(private readonly usersService: UsersService) {}`.",
        ],
      },
    ],
    codeExamples: [
      {
        id: 'd10-ex1',
        title: 'UsersService va UsersController bog‘lanishi',
        filename: 'src/users/users.service.ts',
        language: 'typescript',
        code: `import { Injectable, NotFoundException } from '@nestjs/common';

export interface User {
  id: number;
  name: string;
  email: string;
}

@Injectable()
export class UsersService {
  private users: User[] = [
    { id: 1, name: 'Ali', email: 'ali@mail.uz' },
  ];

  findAll(): User[] {
    return this.users;
  }

  findOne(id: number): User {
    const user = this.users.find((u) => u.id === id);
    if (!user) {
      throw new NotFoundException(\`ID=\${id} foydalanuvchi topilmadi\`);
    }
    return user;
  }

  create(data: Omit<User, 'id'>): User {
    const newUser: User = { id: Date.now(), ...data };
    this.users.push(newUser);
    return newUser;
  }
}`,
        lineExplanations: [
          {
            lineRange: '9-qator',
            codeSnippet: '@Injectable()',
            explanation: 'UsersService ni NestJS DI tizimi tomonidan boshqariladigan providerga aylantiradi.',
          },
          {
            lineRange: '22-qator',
            codeSnippet: 'throw new NotFoundException(...)',
            explanation: 'Foydalanuvchi topilmasa avtomatik 404 JSON xatosini qaytaradi.',
          },
        ],
      },
      {
        id: 'd10-ex2',
        title: 'Controller da Constructor Injection',
        filename: 'src/users/users.controller.ts',
        language: 'typescript',
        code: `import { Controller, Get, Param, ParseIntPipe } from '@nestjs/common';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  findAll() {
    return this.usersService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.usersService.findOne(id);
  }
}`,
        lineExplanations: [
          {
            lineRange: '6-qator',
            codeSnippet: 'constructor(private readonly usersService: UsersService) {}',
            explanation: 'NestJS avtomatik ravishda UsersService instansiyasini Controller ga uzatadi.',
          },
        ],
      },
    ],
    realWorldExamples: [
      {
        title: 'Testlashdagi qulaylik',
        domain: 'Unit Testing',
        description:
          "Dependency Injection tufayli Controller ni test qilishda haqiqiy bazaga ulanadigan UsersService o'rniga soxta (Mock) UsersService berib yuborish juda oson.",
      },
    ],
    commonMistakes: [
      {
        mistake: 'Service ni modulning `providers` massiviga qo‘shishni unutish',
        whyWrong: 'NestJS `Nest can\'t resolve dependencies of the UsersController` xatosini beradi.',
        solution: 'Har bir @Injectable() servisni o‘z modulining `providers: [...]` ro‘yxatiga qo‘shing.',
      },
    ],
    practicalExercises: [
      {
        id: 'd10-p1',
        title: 'UsersService ni ulash',
        description: 'UsersService yarating va UsersController ichiga inject qiling.',
        steps: [
          '`nest g service users` buyrug‘ini bering.',
          'findAll, findOne, create metodlarini yozing.',
          'UsersController konstruktoriga inject qilib, endpointlardan chaqiring.',
        ],
      },
    ],
    homework: {
      title: 'ProductService yaratish',
      description: 'In-memory massiv bilan ishlaydigan to‘liq ProductService va ProductsController bog‘lanishini yarating.',
      difficulty: 'Oson',
      requirements: [
        'Product interfeysi (id, title, price, stock).',
        'findAll, findOne, create, update, remove metodlari.',
        'Mahsulot topilmaganda NotFoundException otish.',
      ],
      expectedResult: 'Controller va Service vazifalari aniq ajratilgan modul.',
      checklist: [
        '@Injectable() qo‘yildi',
        'ProductsModule providers ga qo‘shildi',
        'Controller da constructor injection ishlatildi',
      ],
    },
    quiz: [
      {
        id: 'd10-q1',
        question: 'Klassni NestJS DI konteynerida Provider sifatida belgilash uchun qaysi dekorator ishlatiladi?',
        options: ['@Provider()', '@Injectable()', '@Service()', '@InjectMe()'],
        correctIndex: 1,
        explanation: '@Injectable() dekoratori klassni NestJS IoC konteyneriga kiritadi.',
      },
      {
        id: 'd10-q2',
        question: 'Dependency Injection ning asosiy afzalligi nima?',
        options: [
          'Kodni bo‘shliq (loose coupling) bilan yozish va testlashni osonlashtirish',
          'HTML sahifa chizish',
          'Server portini o‘zgartirish',
          'Fayl hajmini kattalashtirish',
        ],
        correctIndex: 0,
        explanation: 'DI komponentlar orasidagi qattiq bog‘liqlikni yo‘qotadi va mock bilan testlashni osonlashtiradi.',
      },
      {
        id: 'd10-q3',
        question: 'Agar Service ni modulning `providers` massiviga qo‘shmasak nima bo‘ladi?',
        options: [
          'Hech narsa, o‘zi ishlayveradi',
          'NestJS bog‘liqlikni topa olmay xato beradi',
          'Faqat GET so‘rovlari ishlaydi',
          'TypeScript xato bermaydi va server tezroq ishlaydi',
        ],
        correctIndex: 1,
        explanation: 'DI konteyner providerni yaratishi uchun u modulning `providers` ro‘yxatida bo‘lishi shart.',
      },
      {
        id: 'd10-q4',
        question: 'Biznes mantiq (hisob-kitoblar, DB so‘rovlari) qayerda yozilishi kerak?',
        options: ['main.ts da', 'Controller da', 'Service da', 'DTO da'],
        correctIndex: 2,
        explanation: 'Controller faqat routing uchun, barcha biznes mantiq Service da yoziladi.',
      },
      {
        id: 'd10-q5',
        question: 'Standart holatda NestJS providerlari qanday scope da yaratiladi?',
        options: ['Har so‘rovda yangi (Request)', 'Butun ilova bo‘ylab bitta nusxa (Singleton)', 'Har 5 daqiqada yangi', 'Transient'],
        correctIndex: 1,
        explanation: 'Standart scope Singleton bo‘lib, bitta instansiya butun ilova bo‘ylab ulashiladi.',
      },
    ],
    summary: [
      'Services biznes mantiqni saqlaydi, Controllers esa HTTP qatlamini boshqaradi.',
      'Dependency Injection orqali NestJS bog‘liqliklarni avtomatik yaratib beradi.',
    ],
  },
  {
    dayNumber: 11,
    week: 2,
    title: 'DTO and Validation',
    subtitle: 'Data Transfer Objects, class-validator, class-transformer va ValidationPipe',
    learningObjectives: [
      'DTO (Data Transfer Object) nima uchun kerakligini tushunish',
      'class-validator va class-transformer kutubxonalarini sozlash',
      'ValidationPipe ni global yoqish (whitelist, forbidNonWhitelisted)',
      'CreateUserDto va UpdateUserDto (PartialType) yaratish',
    ],
    estimatedTime: '75 daqiqa',
    requiredKnowledge: ['9–10-kunlar', 'TypeScript klasslari'],
    theorySections: [
      {
        id: 'dto-concept',
        title: 'DTO nima va nima uchun Interface emas, Class ishlatiladi?',
        content: [
          "DTO (Data Transfer Object) — bu tarmoq orqali (masalan, POST body da) keladigan ma'lumotlar shaklini belgilovchi obyekt.",
          "Muhim savol: Nima uchun DTO uchun TypeScript `interface` o'rniga `class` ishlatamiz? Chunki TypeScript interfeyslari JavaScript ga kompilyatsiya bo'lganda o'chib ketadi (runtime da mavjud bo'lmaydi). `class` esa runtime da ham saqlanib qoladi, bu esa `ValidationPipe` ga kelgan ma'lumotni tekshirish imkonini beradi.",
        ],
        keyPoints: [
          '`npm i class-validator class-transformer` kutubxonalari o‘rnatiladi.',
          '`@IsString()`, `@IsEmail()`, `@IsInt()`, `@MinLength()` kabi dekoratorlar bilan tekshiruv yoziladi.',
          '`whitelist: true` — DTO da ko‘rsatilmagan ortiqcha maydonlarni avtomatik olib tashlaydi.',
        ],
      },
    ],
    codeExamples: [
      {
        id: 'd11-ex1',
        title: 'CreateUserDto va Global ValidationPipe',
        filename: 'src/users/dto/create-user.dto.ts',
        language: 'typescript',
        code: `import { IsEmail, IsNotEmpty, IsOptional, IsString, MinLength } from 'class-validator';

export class CreateUserDto {
  @IsString({ message: "Ism matn ko'rinishida bo'lishi kerak" })
  @IsNotEmpty({ message: "Ism bo'sh bo'lmasligi kerak" })
  name: string;

  @IsEmail({}, { message: "Email formati noto'g'ri" })
  email: string;

  @IsString()
  @MinLength(6, { message: "Parol kamida 6 ta belgidan iborat bo'lsin" })
  password: string;

  @IsOptional()
  @IsString()
  bio?: string;
}

// src/main.ts ichida global yoqish:
// app.useGlobalPipes(new ValidationPipe({
//   whitelist: true,
//   forbidNonWhitelisted: true,
//   transform: true,
// }));`,
        lineExplanations: [
          {
            lineRange: '3-18-qator',
            codeSnippet: 'export class CreateUserDto',
            explanation: 'DTO klass sifatida yoziladi, shunda class-validator runtime da tekshira oladi.',
          },
          {
            lineRange: '15-17-qator',
            codeSnippet: '@IsOptional() bio?: string;',
            explanation: 'Agar bio yuborilmasa xato bermaydi, yuborilsa string ekanligini tekshiradi.',
          },
          {
            lineRange: '21-25-qator',
            codeSnippet: 'whitelist: true, transform: true',
            explanation: 'Ortiqcha maydonlarni tozalaydi va turlarni avtomatik konvertatsiya qiladi.',
          },
        ],
      },
    ],
    realWorldExamples: [
      {
        title: 'Mass Assignment hujumidan himoya',
        domain: 'Backend Security',
        description:
          "Agar foydalanuvchi ro'yxatdan o'tishda Body ichida `role: 'ADMIN'` qo'shib yuborsa, `whitelist: true` bu maydonni avtomatik olib tashlaydi va tizim xavfsizligini saqlaydi.",
      },
    ],
    commonMistakes: [
      {
        mistake: 'DTO ni interface bilan yozish',
        whyWrong: 'ValidationPipe runtime da interface ni ko‘ra olmaydi va validatsiya ishlamay qoladi.',
        solution: 'DTO uchun har doim `export class ...` ishlating.',
      },
    ],
    practicalExercises: [
      {
        id: 'd11-p1',
        title: 'UpdateUserDto yaratish',
        description: '`@nestjs/mapped-types` dan `PartialType` yordamida UpdateUserDto yarating.',
        steps: [
          '`export class UpdateUserDto extends PartialType(CreateUserDto) {}` yozing.',
          'Barcha maydonlar avtomatik optional bo‘lganini tekshiring.',
        ],
      },
    ],
    homework: {
      title: 'Product DTO va Validation',
      description: 'CreateProductDto va UpdateProductDto klasslarini barcha validatsiya qoidalari bilan yozing.',
      difficulty: "O'rta",
      requirements: [
        'title (@IsString, @MinLength(3)), price (@IsNumber, @Min(0)), category (@IsString).',
        'description (@IsOptional, @IsString).',
        'main.ts da global ValidationPipe sozlamasi.',
      ],
      expectedResult: 'Noto‘g‘ri ma’lumot yuborilganda 400 Bad Request qaytaruvchi API.',
      checklist: [
        'class-validator va class-transformer ishlatildi',
        'PartialType bilan UpdateProductDto yaratildi',
        'whitelist: true yoqildi',
      ],
    },
    quiz: [
      {
        id: 'd11-q1',
        question: 'Nima uchun DTO lar `interface` emas, `class` sifatida yoziladi?',
        options: [
          'Class qisqaroq yoziladi',
          'Interface lar JS ga kompilyatsiyada o‘chib ketadi, class esa runtime da qoladi',
          'TypeScript interfeyslarni qo‘llamaydi',
          'Class tezroq ishlaydi',
        ],
        correctIndex: 1,
        explanation: 'ValidationPipe runtime da decorator metadatani o‘qishi uchun class kerak.',
      },
      {
        id: 'd11-q2',
        question: 'ValidationPipe dagi `whitelist: true` opsiyasi nima qiladi?',
        options: [
          'Barcha so‘rovlarga ruxsat beradi',
          'DTO da ko‘rsatilmagan ortiqcha maydonlarni avtomatik olib tashlaydi',
          'Parolni shifrlaydi',
          'Faqat adminlarga ruxsat beradi',
        ],
        correctIndex: 1,
        explanation: 'whitelist: true DTO da aniqlanmagan maydonlarni request body dan tozalaydi.',
      },
      {
        id: 'd11-q3',
        question: 'Validatsiya xatosi yuz berganda NestJS qaysi HTTP status kodini qaytaradi?',
        options: ['404 Not Found', '400 Bad Request', '401 Unauthorized', '500 Internal Server Error'],
        correctIndex: 1,
        explanation: 'ValidationPipe kiruvchi ma’lumot xato bo‘lsa 400 Bad Request qaytaradi.',
      },
      {
        id: 'd11-q4',
        question: 'CreateDto dagi barcha maydonlarni ixtiyoriy qilib UpdateDto yaratish uchun qaysi helper ishlatiladi?',
        options: ['OptionalType()', 'PartialType()', 'UpdateType()', 'PickType()'],
        correctIndex: 1,
        explanation: '@nestjs/mapped-types dagi PartialType() barcha maydonlarni optional qiladi.',
      },
      {
        id: 'd11-q5',
        question: 'Maydon bo‘lishi shart emas, lekin yuborilsa tekshirilishi uchun qaysi dekorator qo‘yiladi?',
        options: ['@IsRequired()', '@IsOptional()', '@AllowNull()', '@Skip()'],
        correctIndex: 1,
        explanation: '@IsOptional() qiymat undefined/null bo‘lganda boshqa validatorlarni o‘tkazib yuboradi.',
      },
    ],
    summary: [
      'DTO — ma’lumotlar shaklini belgilash va validatsiya qilish uchun klassdir.',
      'ValidationPipe + class-validator kiruvchi ma’lumotlarni avtomatik tekshiradi.',
    ],
  },
  {
    dayNumber: 12,
    week: 2,
    title: 'Request Handling',
    subtitle: '@Body(), @Param(), @Query(), @Headers(), @Req(), @Res() va Custom Decorators',
    learningObjectives: [
      'HTTP so‘rovning turli qismlaridan ma’lumot olish usullarini bilish',
      '@Headers(), @Ip(), @Req() va @Res() dan to‘g‘ri foydalanish',
      'Pagination va Filtering uchun Query DTO yaratish',
      '@Res() ishlatganda nimalarga e’tibor berish kerakligini tushunish',
    ],
    estimatedTime: '60 daqiqa',
    requiredKnowledge: ['9–11-kunlar'],
    theorySections: [
      {
        id: 'req-decorators',
        title: 'So‘rov ma’lumotlarini qabul qilish dekoratorlari',
        content: [
          "NestJS da Express `req` obyektiga to'g'ridan-to'g'ri murojaat qilish shart emas. Har bir ma'lumot qismi uchun alohida toza dekoratorlar mavjud.",
          "`@Res()` dekoratoridan foydalanganda ehtiyot bo'lish kerak: u yoqilganda NestJS ning standart javob qaytarish mexanizmi o'chadi va `res.json()` ni qo'lda chaqirishga to'g'ri keladi (yoki `@Res({ passthrough: true })` ishlatiladi).",
        ],
        table: {
          headers: ['Dekorator', 'Express ekvivalenti', 'Maqsadi'],
          rows: [
            ['@Body()', 'req.body', 'POST/PATCH JSON ma’lumotlari'],
            ['@Param("id")', 'req.params.id', 'URL yo‘lidagi dinamik parametr'],
            ['@Query()', 'req.query', 'URL ?key=value parametrlari'],
            ['@Headers("authorization")', 'req.headers', 'HTTP sarlavhalari (Headers)'],
            ['@Req()', 'req', 'To‘liq Express Request obyekti'],
          ],
        },
      },
    ],
    codeExamples: [
      {
        id: 'd12-ex1',
        title: 'Pagination va Search Query bilan ishlash',
        filename: 'src/products/dto/query-product.dto.ts',
        language: 'typescript',
        code: `import { IsInt, IsOptional, IsString, Min } from 'class-validator';
import { Type } from 'class-transformer';

export class QueryProductDto {
  @IsOptional()
  @IsString()
  search?: string;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page?: number = 1;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  limit?: number = 10;
}

// Controller da ishlatilishi:
// @Get()
// findAll(@Query() query: QueryProductDto, @Headers('accept-language') lang: string) {
//   return { query, lang };
// }`,
        lineExplanations: [
          {
            lineRange: '9-12-qator',
            codeSnippet: '@Type(() => Number)',
            explanation: 'URL query parametrlari har doim string bo‘lib keladi; @Type(() => Number) ularni songa aylantiradi.',
          },
          {
            lineRange: '13-qator',
            codeSnippet: 'page?: number = 1;',
            explanation: 'Agar mijoz page yubormasa, standart 1 qiymati olinadi.',
          },
        ],
      },
    ],
    realWorldExamples: [
      {
        title: 'Tilni Header orqali aniqlash',
        domain: 'i18n (Ko‘p tillilik)',
        description:
          "`@Headers('accept-language')` orqali mijoz o'zbek, rus yoki ingliz tilini so'rayotganini aniqlab, shunga mos javob qaytarish mumkin.",
      },
    ],
    commonMistakes: [
      {
        mistake: 'Query parametridagi sonni konvertatsiyasiz @IsInt() bilan tekshirish',
        whyWrong: 'URL dan `?page=2` kelganda `"2"` matn (string) bo‘ladi va @IsInt() xato beradi.',
        solution: '`@Type(() => Number)` yoki ValidationPipe da `transformOptions: { enableImplicitConversion: true }` ishlating.',
      },
    ],
    practicalExercises: [
      {
        id: 'd12-p1',
        title: 'Headers va Query ni o‘qish',
        description: 'Controller metodida user-agent headerini va search query ni qaytaruvchi endpoint yozing.',
        steps: [
          '`@Headers("user-agent") ua: string` parametrini qo‘shing.',
          '`@Query() query: QueryProductDto` ni ulang.',
        ],
      },
    ],
    homework: {
      title: 'Search va Pagination endpointini loyihalash',
      description: 'Maqolalar (Posts) ro‘yxati uchun qidiruv, sahifalash va saralash (sortBy, order) imkoniyatiga ega QueryDto va Controller yozing.',
      difficulty: "O'rta",
      requirements: [
        'QueryPostsDto: search, page, limit, sortBy ("createdAt" | "title").',
        'Controller da slice() yordamida in-memory pagination qaytarish.',
      ],
      expectedResult: '`/posts?search=nest&page=1&limit=5` so‘roviga to‘g‘ri sahifalangan javob.',
      checklist: [
        'Query DTO yaratildi',
        '@Type(() => Number) qo‘llandi',
        'Pagination mantiqi yozildi',
      ],
    },
    quiz: [
      {
        id: 'd12-q1',
        question: 'HTTP sarlavhasidan `Authorization` qiymatini olish uchun qaysi dekorator ishlatiladi?',
        options: ['@Query("authorization")', '@Headers("authorization")', '@Param("authorization")', '@Body("authorization")'],
        correctIndex: 1,
        explanation: 'HTTP headers qiymatlari `@Headers()` dekoratori bilan olinadi.',
      },
      {
        id: 'd12-q2',
        question: 'URL query dan kelgan `"10"` matnini `number` ga aylantirish uchun class-transformer ning qaysi dekoratori ishlatiladi?',
        options: ['@ToInt()', '@Type(() => Number)', '@ParseNumber()', '@TransformInt()'],
        correctIndex: 1,
        explanation: '@Type(() => Number) class-transformer orqali qiymatni Number ga o‘giradi.',
      },
      {
        id: 'd12-q3',
        question: '@Res() dekoratorini oddiy holatda ishlatganda nima sodir bo‘ladi?',
        options: [
          'NestJS ning avtomatik JSON qaytarishi to‘xtaydi, res.send/json chaqirish kerak bo‘ladi',
          'Server o‘chadi',
          'Hech narsa o‘zgarmaydi',
          'Faqat XML qaytadi',
        ],
        correctIndex: 0,
        explanation: '@Res() ishlatilganda NestJS javob boshqaruvini kutubxonaga (Express) topshiradi; avtomatik rejimni saqlash uchun `passthrough: true` beriladi.',
      },
      {
        id: 'd12-q4',
        question: 'GET so‘rovida odatda `@Body()` ishlatiladimi?',
        options: ['Ha, har doim', 'Yo‘q, GET so‘rovlarida ma’lumot @Query yoki @Param orqali uzatiladi', 'Faqat JSON uchun', 'Faqat NestJS da'],
        correctIndex: 1,
        explanation: 'HTTP standartiga ko‘ra GET so‘rovlarida tana (Body) bo‘lmaydi.',
      },
      {
        id: 'd12-q5',
        question: 'Barcha query parametrlarini bitta obyekt sifatida olish uchun qanday yoziladi?',
        options: ['@Query() query: MyDto', '@Query("*") query: MyDto', '@Params() query: MyDto', '@AllQuery()'],
        correctIndex: 0,
        explanation: '@Query() ga argument berilmasa, barcha query parametrlar obyekt ko‘rinishida keladi.',
      },
    ],
    summary: [
      '@Body, @Param, @Query va @Headers so‘rovning barcha qismlarini toza ajratib olishga yordam beradi.',
      'Query parametrlari har doim string kelishi sababli ularni DTO da Number ga transform qilish muhim.',
    ],
  },
  {
    dayNumber: 13,
    week: 2,
    title: 'Middleware',
    subtitle: 'MiddlewareConsumer, Class vs Functional Middleware va Request Logging',
    learningObjectives: [
      'Middleware nima ekanligi va Request Lifecycle dagi o‘rnini bilish',
      'NestMiddleware interfeysi yordamida Class Middleware yozish',
      'Functional Middleware yozish va qachon ishlatilishini tushunish',
      'MiddlewareConsumer orqali route larga middleware biriktirish',
    ],
    estimatedTime: '60 daqiqa',
    requiredKnowledge: ['8-kun (Modules)', '12-kun (Request Handling)'],
    theorySections: [
      {
        id: 'middleware-concept',
        title: 'Middleware nima?',
        content: [
          "Middleware — bu route handler (Controller metodi) ishga tushishidan OLDIN chaqiriladigan funksiya. U `req`, `res` va `next()` funksiyasiga kirish huquqiga ega.",
          "Express middleware lari bilan 100% mos keladi. Odatda so'rovlarni log qilish (logging), CORS, compression yoki request ID qo'shish kabi vazifalar uchun ishlatiladi.",
        ],
        keyPoints: [
          "`next()` funksiyasi chaqirilmasa, so'rov osilib qoladi va Controller ga yetib bormaydi!",
          "Class middleware `NestMiddleware` ni implement qiladi va DI dan foydalana oladi.",
          "Functional middleware esa oddiy funksiya bo'lib, DI kerak bo'lmagan oddiy holatlarda ishlatiladi.",
        ],
      },
    ],
    codeExamples: [
      {
        id: 'd13-ex1',
        title: 'LoggerMiddleware va AppModule da ulash',
        filename: 'src/common/middleware/logger.middleware.ts',
        language: 'typescript',
        code: `import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';

@Injectable()
export class LoggerMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    const start = Date.now();
    res.on('finish', () => {
      const duration = Date.now() - start;
      console.log(\`[\${req.method}] \${req.originalUrl} - \${res.statusCode} (\${duration}ms)\`);
    });
    next();
  }
}

// AppModule da ulash:
// export class AppModule implements NestModule {
//   configure(consumer: MiddlewareConsumer) {
//     consumer.apply(LoggerMiddleware).forRoutes('*');
//   }
// }`,
        lineExplanations: [
          {
            lineRange: '5-6-qator',
            codeSnippet: 'export class LoggerMiddleware implements NestMiddleware',
            explanation: 'NestMiddleware interfeysi `use(req, res, next)` metodini yozishni talab qiladi.',
          },
          {
            lineRange: '12-qator',
            codeSnippet: 'next();',
            explanation: 'So‘rovni navbatdagi bosqichga (keyingi middleware yoki Controllerga) o‘tkazadi.',
          },
          {
            lineRange: '19-qator',
            codeSnippet: "consumer.apply(LoggerMiddleware).forRoutes('*');",
            explanation: 'Barcha route lar uchun LoggerMiddleware ni faollashtiradi.',
          },
        ],
      },
    ],
    realWorldExamples: [
      {
        title: 'Request Tracing va Audit Log',
        domain: 'Monitoring',
        description:
          'Har bir kiruvchi HTTP so‘rovning metodi, URL manzili, status kodi va necha millisekundda bajarilganini terminal yoki log faylga yozib borish.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Middleware ichida `next()` ni chaqirishni unutish',
        whyWrong: 'So‘rov hech qachon Controllerga yetib bormaydi va mijozda timeout yuz beradi.',
        solution: 'Javobni o‘zingiz qaytarmasangiz, albatta `next()` ni chaqiring.',
      },
    ],
    practicalExercises: [
      {
        id: 'd13-p1',
        title: 'LoggerMiddleware ni ishga tushirish',
        description: 'LoggerMiddleware yarating va faqat `users` route lari uchun ulang.',
        steps: [
          'LoggerMiddleware klassini yozing.',
          'AppModule da `NestModule` ni implement qilib `.forRoutes("users")` bilan ulang.',
        ],
      },
    ],
    homework: {
      title: 'Request Logging tizimini loyihalash',
      description: 'Functional va Class middleware dan foydalanib, so‘rov vaqtini va x-request-id headerini qo‘shuvchi middleware yozing.',
      difficulty: "O'rta",
      requirements: [
        'LoggerMiddleware (metod, url, vaqt).',
        'exclude() metodi orqali `/health` route ini logdan chiqarib tashlash.',
      ],
      expectedResult: 'Barcha API so‘rovlarni konsolga chiroyli formatda chiqaruvchi middleware.',
      checklist: [
        'NestMiddleware implement qilindi',
        'next() chaqirildi',
        'MiddlewareConsumer orqali ulandi',
      ],
    },
    quiz: [
      {
        id: 'd13-q1',
        question: 'Middleware qachon ishga tushadi?',
        options: [
          'Controller metodi tugagandan keyin',
          'Route handler (Controller) ishga tushishidan oldin',
          'Faqat xato chiqqanda',
          'Faqat server o‘chayotganda',
        ],
        correctIndex: 1,
        explanation: 'Middleware so‘rov Controllerga yetib borishidan oldin bajariladi.',
      },
      {
        id: 'd13-q2',
        question: 'Middleware ichida `next()` chaqirilmasa nima bo‘ladi?',
        options: [
          'So‘rov osilib qoladi va Controllerga o‘tmaydi',
          'Avtomatik 200 OK qaytadi',
          'Server qayta ishga tushadi',
          'Hech narsa bo‘lmaydi',
        ],
        correctIndex: 0,
        explanation: 'next() chaqirilmasa, keyingi bosqichga o‘tilmaydi.',
      },
      {
        id: 'd13-q3',
        question: 'Modulda middleware ni ulash uchun qaysi interfeys implement qilinadi?',
        options: ['OnModuleInit', 'NestModule', 'CanActivate', 'NestInterceptor'],
        correctIndex: 1,
        explanation: 'Modulda `configure(consumer: MiddlewareConsumer)` metodini yozish uchun `NestModule` implement qilinadi.',
      },
      {
        id: 'd13-q4',
        question: 'Barcha route larga middleware qo‘llash uchun nima yoziladi?',
        options: [".forRoutes('*')", '.forAll()', '.applyAll()', '.useEverywhere()'],
        correctIndex: 0,
        explanation: "`.forRoutes('*')` wildcard orqali barcha route larni qamrab oladi.",
      },
      {
        id: 'd13-q5',
        question: 'Qaysi holatda Functional Middleware afzalroq?',
        options: [
          'Boshqa servislarni inject qilish kerak bo‘lganda',
          'Hech qanday tashqi bog‘liqlik (DI) kerak bo‘lmagan oddiy funksiyada',
          'Ma’lumotlar bazasini yaratishda',
          'Faqat Guard o‘rniga',
        ],
        correctIndex: 1,
        explanation: 'Functional middleware oddiy va DI talab qilmaydigan vazifalar uchun qulay.',
      },
    ],
    summary: [
      'Middleware — so‘rovlarni Controllerga kirishdan oldin qayta ishlovchi qatlam.',
      'NestModule va MiddlewareConsumer orqali qaysi route larga qo‘llanilishi boshqariladi.',
    ],
  },
  {
    dayNumber: 14,
    week: 2,
    title: '2-Hafta Yakuniy Takrorlash va Mini Loyiha',
    subtitle: 'Modules, Controllers, Services, DTO va Middleware — 20 ta test',
    isReviewDay: true,
    learningObjectives: [
      '2-haftada o‘rganilgan NestJS Core tushunchalarini mustahkamlash',
      'Modules, Controllers, Services va DTO larni bitta mini loyihada birlashtirish',
      '20 ta nazariy testdan o‘tish',
    ],
    estimatedTime: '90 daqiqa',
    requiredKnowledge: ['8–13-kunlarning barchasi'],
    theorySections: [
      {
        id: 'w2-review',
        title: '2-Hafta xulosasi: NestJS Core Arxitekturasi',
        content: [
          "2-haftada biz NestJS ning asosiy ustunlarini o'rgandik: Modullar kodni ajratadi, Controllerlar HTTP so'rovlarni qabul qiladi, Services biznes mantiqni bajaradi, DTO va ValidationPipe kiruvchi ma'lumotlarni himoya qiladi, Middleware esa so'rovlarni dastlabki bosqichda qayta ishlaydi.",
        ],
        keyPoints: [
          'So‘rov oqimi: Middleware -> Controller -> ValidationPipe -> Service -> Response.',
          'Har bir feature o‘z moduliga ega bo‘lishi kerak.',
        ],
      },
    ],
    codeExamples: [
      {
        id: 'd14-ex1',
        title: 'In-memory User Management API strukturasi',
        filename: 'src/users/users.controller.ts',
        language: 'typescript',
        isSimplified: true,
        simplifiedNote: "2-hafta mini loyihasi uchun asosiy Controller + Service + DTO integratsiyasi.",
        code: `@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post()
  create(@Body() createUserDto: CreateUserDto) {
    return this.usersService.create(createUserDto);
  }

  @Get()
  findAll() {
    return this.usersService.findAll();
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateUserDto) {
    return this.usersService.update(id, dto);
  }
}`,
        lineExplanations: [
          {
            lineRange: '3-qator',
            codeSnippet: 'constructor(private readonly usersService: UsersService)',
            explanation: 'Dependency Injection orqali Service ulanmoqda.',
          },
          {
            lineRange: '16-qator',
            codeSnippet: "@Param('id', ParseIntPipe) id: number",
            explanation: 'URL dan kelgan id ni avtomatik number ga o‘giradi va tekshiradi.',
          },
        ],
      },
    ],
    realWorldExamples: [
      {
        title: 'MVP Backend yaratish',
        domain: 'Startup Architecture',
        description:
          'Haqiqiy ma’lumotlar bazasini ulashdan oldin in-memory massivlar bilan to‘liq API kontraktini qurib, Frontend jamoasiga topshirish keng tarqalgan amaliyotdir.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Mini loyihada barcha kodni AppController va AppService ga yozib tashlash',
        whyWrong: 'Modulli arxitektura buziladi va kodni kengaytirish qiyinlashadi.',
        solution: 'Har doim alohida `UsersModule` yarating.',
      },
    ],
    practicalExercises: [
      {
        id: 'd14-p1',
        title: 'Mini Loyiha: In-Memory User Management API',
        description: 'Foydalanuvchilarni boshqaruvchi to‘liq CRUD API yarating (ma’lumotlar massivda saqlanadi).',
        steps: [
          'UsersModule, UsersController, UsersService yarating.',
          'CreateUserDto va UpdateUserDto ni class-validator bilan yozing.',
          'LoggerMiddleware ni ulang.',
          'Barcha endpointlarni tekshiring.',
        ],
      },
    ],
    homework: {
      title: 'In-Memory User Management API ni yakunlash',
      description: 'Email takrorlanmasligini (ConflictException) tekshiruvchi mantiq qo‘shilgan to‘liq User Management API.',
      difficulty: "O'rta",
      requirements: [
        'Bir xil email bilan 2-marta ro‘yxatdan o‘tilsa 409 Conflict qaytarish.',
        'GET /users?search=... qidiruvi.',
        'LoggerMiddleware ishlashi.',
      ],
      expectedResult: '2-haftaning barcha mavzularini qamrab olgan mukammal mini loyiha.',
      checklist: [
        'CRUD to‘liq ishlaydi',
        'ValidationPipe xatolarni ushlaydi',
        'LoggerMiddleware har bir so‘rovni log qiladi',
      ],
    },
    quiz: [
      {
        id: 'd14-q1',
        question: '@Module() dekoratorida boshqa moduldan kelgan servisni ishlatish uchun qaysi maydon ishlatiladi?',
        options: ['exports', 'imports', 'providers', 'controllers'],
        correctIndex: 1,
        explanation: 'Boshqa modulni ulash uchun `imports` ishlatiladi.',
      },
      {
        id: 'd14-q2',
        question: 'Qaysi dekorator klassni NestJS DI konteyneriga kiritadi?',
        options: ['@Controller()', '@Module()', '@Injectable()', '@Body()'],
        correctIndex: 2,
        explanation: '@Injectable() providerlarni belgilash uchun ishlatiladi.',
      },
      {
        id: 'd14-q3',
        question: 'DTO da `@IsEmail()` ishlatish uchun qaysi kutubxona kerak?',
        options: ['class-validator', 'express', 'rxjs', 'prisma'],
        correctIndex: 0,
        explanation: 'class-validator barcha validatsiya dekoratorlarini taqdim etadi.',
      },
      {
        id: 'd14-q4',
        question: 'ValidationPipe da `forbidNonWhitelisted: true` nima qiladi?',
        options: [
          'Ortiqcha maydonlarni jimgina o‘chiradi',
          'Ortiqcha maydon yuborilsa 400 Bad Request xatosini qaytaradi',
          'Barcha maydonlarni majburiy qiladi',
          'Validatsiyani o‘chiradi',
        ],
        correctIndex: 1,
        explanation: 'forbidNonWhitelisted ortiqcha maydonlar uchun xato qaytaradi.',
      },
      {
        id: 'd14-q5',
        question: 'Controller konstruktorida `private readonly` ishlatish nimani beradi?',
        options: [
          'Servisni sinf ichida o‘zgarmas xususiyat sifatida saqlashni',
          'Servisni global qilishni',
          'HTTP portni o‘zgartirishni',
          'Route ni yashirishni',
        ],
        correctIndex: 0,
        explanation: 'Bu TypeScript da property yaratib, unga qayta qiymat berilishining oldini oladi.',
      },
      {
        id: 'd14-q6',
        question: 'URL dan `/orders/123` kelganda `123` ni olish uchun qaysi dekorator ishlatiladi?',
        options: ['@Query("id")', '@Param("id")', '@Body("id")', '@Headers("id")'],
        correctIndex: 1,
        explanation: 'Dinamik URL segmenti `@Param()` bilan olinadi.',
      },
      {
        id: 'd14-q7',
        question: 'PartialType(CreateUserDto) nima vazifa bajaradi?',
        options: [
          'Barcha maydonlarni majburiy qiladi',
          'Barcha maydonlarni ixtiyoriy (optional) qilib nusxa oladi',
          'DTO ni o‘chiradi',
          'Parolni shifrlaydi',
        ],
        correctIndex: 1,
        explanation: 'Update DTO lar uchun juda qulay vosita.',
      },
      {
        id: 'd14-q8',
        question: 'Middleware qaysi funksiyani chaqirmasa so‘rov to‘xtab qoladi?',
        options: ['done()', 'next()', 'finish()', 'send()'],
        correctIndex: 1,
        explanation: 'next() keyingi handler ga o‘tish uchun shart.',
      },
      {
        id: 'd14-q9',
        question: 'NestJS da `NotFoundException` qaysi status kodni qaytaradi?',
        options: ['400', '401', '403', '404'],
        correctIndex: 3,
        explanation: 'NotFoundException 404 Not Found status kodini qaytaradi.',
      },
      {
        id: 'd14-q10',
        question: 'Query string `/items?sort=asc` ni olish uchun qaysi dekorator ishlatiladi?',
        options: ['@Param("sort")', '@Query("sort")', '@Body("sort")', '@Req("sort")'],
        correctIndex: 1,
        explanation: 'Query parametrlari `@Query()` bilan olinadi.',
      },
      {
        id: 'd14-q11',
        question: 'Class Middleware qaysi interfeysni implement qiladi?',
        options: ['NestModule', 'NestMiddleware', 'CanActivate', 'PipeTransform'],
        correctIndex: 1,
        explanation: 'NestMiddleware `use(req, res, next)` metodini talab qiladi.',
      },
      {
        id: 'd14-q12',
        question: 'ConflictException qaysi HTTP status kodiga mos keladi?',
        options: ['400', '404', '409', '500'],
        correctIndex: 2,
        explanation: '409 Conflict — masalan, email allaqachon band bo‘lganda.',
      },
      {
        id: 'd14-q13',
        question: '`nest g resource products` buyrug‘i nima yaratadi?',
        options: [
          'Faqat modul',
          'Module, Controller, Service, DTO va Entity larni birdaniga',
          'Faqat test fayli',
          'Docker fayli',
        ],
        correctIndex: 1,
        explanation: 'resource generatori to‘liq CRUD shablonini yaratib beradi.',
      },
      {
        id: 'd14-q14',
        question: 'Bitta modul ichidagi servisni boshqa moduldan yashirish uchun nima qilish kerak?',
        options: [
          'Uni `exports` massiviga qo‘shmaslik kifoya',
          'private class deb yozish',
          'main.ts dan o‘chirish',
          'Mumkin emas',
        ],
        correctIndex: 0,
        explanation: 'Standart holatda barcha providerlar faqat o‘z modulida ko‘rinadi.',
      },
      {
        id: 'd14-q15',
        question: '@Headers() dekoratori nima qaytaradi?',
        options: ['URL parametrlarini', 'HTTP request headerlarini', 'JSON body ni', 'Cookies ni avtomatik shifrlab'],
        correctIndex: 1,
        explanation: '@Headers() so‘rov sarlavhalariga kirish imkonini beradi.',
      },
      {
        id: 'd14-q16',
        question: 'ValidationPipe ni butun ilovaga qo‘llash uchun qaysi metod ishlatiladi?',
        options: ['app.useGlobalPipes()', 'app.enableValidation()', 'app.setPipe()', 'Module.pipes()'],
        correctIndex: 0,
        explanation: 'main.ts da `app.useGlobalPipes(new ValidationPipe())` chaqiriladi.',
      },
      {
        id: 'd14-q17',
        question: 'ParseIntPipe nima vazifa bajaradi?',
        options: [
          'String ni number ga aylantiradi va son bo‘lmasa 400 xato beradi',
          'Parolni tekshiradi',
          'JSON ni XML ga o‘giradi',
          'Serverni to‘xtatadi',
        ],
        correctIndex: 0,
        explanation: 'ParseIntPipe URL parametrini butun songa aylantiradi.',
      },
      {
        id: 'd14-q18',
        question: 'MiddlewareConsumer da ma’lum bir route ni istisno qilish metodi qaysi?',
        options: ['ignore()', 'exclude()', 'skip()', 'without()'],
        correctIndex: 1,
        explanation: '`.exclude(...)` metodi ko‘rsatilgan route larni middleware dan ozod qiladi.',
      },
      {
        id: 'd14-q19',
        question: 'Controller da `@Put()` va `@Patch()` ning asosiy farqi nimada?',
        options: [
          'Put to‘liq almashtirish, Patch qisman yangilash uchun',
          'Farqi yo‘q',
          'Patch faqat o‘chirish uchun',
          'Put faqat fayl yuklash uchun',
        ],
        correctIndex: 0,
        explanation: 'REST standartiga ko‘ra PUT to‘liq, PATCH qisman yangilashdir.',
      },
      {
        id: 'd14-q20',
        question: 'NestJS da Singleton provider degani nima?',
        options: [
          'Ilovada faqat 1 ta Controller bo‘lishi',
          'Servisdan bitta instansiya yaratilib, hamma joyda o‘sha ishlatilishi',
          'Faqat 1 ta foydalanuvchi kira olishi',
          'Server 1 ta portda ishlashi',
        ],
        correctIndex: 1,
        explanation: 'Singleton — xotirani tejash va holatni ulashish uchun bitta obyekt nusxasidan foydalanish.',
      },
    ],
    summary: [
      '2-hafta yakunlandi! Siz NestJS ning barcha asosiy bloklarini o‘zlashtirdingiz.',
      'Keyingi haftada Pipes, Guards, Interceptors, Exception Filters va JWT Authentication o‘rganiladi.',
    ],
  },
];
