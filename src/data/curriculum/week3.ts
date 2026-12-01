import type { DayLesson } from '../../types/curriculum';

export const week3Days: DayLesson[] = [
  {
    dayNumber: 15,
    week: 3,
    title: 'Pipes',
    subtitle: 'Built-in Pipes, ParseIntPipe, ParseBoolPipe, ValidationPipe va Custom Pipes',
    learningObjectives: [
      'NestJS da Pipe ning ikkita asosiy vazifasini (transformation va validation) tushunish',
      'Built-in Pipe lar (ParseIntPipe, ParseBoolPipe, ParseUUIDPipe, DefaultValuePipe) ni qo‘llash',
      'PipeTransform interfeysi yordamida Custom Pipe yozish',
    ],
    estimatedTime: '60 daqiqa',
    requiredKnowledge: ['2-Hafta bilimlari (Controllers, DTO)'],
    theorySections: [
      {
        id: 'pipes-intro',
        title: 'Pipes nima va qachon ishlaydi?',
        content: [
          "Pipe — bu `@Injectable()` dekoratori bilan belgilangan va `PipeTransform` interfeysini implement qiluvchi klass. Pipe lar ikkita asosiy maqsadda ishlatiladi:",
          "1. **Transformation (O'zgartirish):** Kiruvchi ma'lumotni kerakli turga o'tkazish (masalan, string `'15'` ni number `15` ga).",
          "2. **Validation (Tekshirish):** Kiruvchi ma'lumotni tekshirish — agar to'g'ri bo'lsa o'tkazib yuboradi, aks holda `BadRequestException` otadi.",
        ],
        keyPoints: [
          'Pipe lar Controller metodi chaqirilishidan DARHOL OLDIN ishlaydi.',
          'Built-in Pipe lar: `ValidationPipe`, `ParseIntPipe`, `ParseFloatPipe`, `ParseBoolPipe`, `ParseUUIDPipe`, `DefaultValuePipe`.',
        ],
      },
    ],
    codeExamples: [
      {
        id: 'd15-ex1',
        title: 'Custom SlugPipe va Built-in ParseIntPipe',
        filename: 'src/common/pipes/trim.pipe.ts',
        language: 'typescript',
        code: `import { PipeTransform, Injectable, BadRequestException } from '@nestjs/common';

@Injectable()
export class PositiveIntPipe implements PipeTransform<string, number> {
  transform(value: string): number {
    const num = Number(value);
    if (isNaN(num) || !Number.isInteger(num) || num <= 0) {
      throw new BadRequestException(\`"\${value}" musbat butun son bo'lishi kerak\`);
    }
    return num;
  }
}

// Controller da ishlatilishi:
// @Get(':id')
// findOne(@Param('id', PositiveIntPipe) id: number) {
//   return { id };
// }`,
        lineExplanations: [
          {
            lineRange: '4-5-qator',
            codeSnippet: 'implements PipeTransform<string, number>',
            explanation: 'PipeTransform<InputType, OutputType> kiruvchi va qaytuvchi turlarni belgilaydi.',
          },
          {
            lineRange: '7-9-qator',
            codeSnippet: 'if (isNaN(num) || num <= 0) throw new BadRequestException(...)',
            explanation: 'Agar qiymat musbat butun son bo‘lmasa, 400 Bad Request xatosini qaytaradi.',
          },
        ],
      },
    ],
    realWorldExamples: [
      {
        title: 'UUID va Pagination himoyasi',
        domain: 'API Stability',
        description:
          "`@Param('id', ParseUUIDPipe)` yordamida bazaga noto'g'ri formatdagi ID yuborilishining oldi olinadi va PostgreSQL xato bermasdan oldin 400 Bad Request qaytariladi.",
      },
    ],
    commonMistakes: [
      {
        mistake: 'Custom Pipe da transform() metodidan qiymat qaytarmaslik',
        whyWrong: 'transform() qaytargan qiymat Controller parametriga tushadi; return bo‘lmasa undefined keladi.',
        solution: 'Har doim o‘zgartirilgan yoki asl `value` ni `return` qiling.',
      },
    ],
    practicalExercises: [
      {
        id: 'd15-p1',
        title: 'DefaultValuePipe va ParseBoolPipe',
        description: '`/posts?published=true` query parametrini `DefaultValuePipe(false)` va `ParseBoolPipe` bilan qabul qiling.',
        steps: [
          '`@Query("published", new DefaultValuePipe(false), ParseBoolPipe) published: boolean` yozing.',
        ],
      },
    ],
    homework: {
      title: 'Custom Pipe yaratish',
      description: 'Matndagi ortiqcha bo‘shliqlarni olib tashlaydigan (TrimPipe) va bo‘sh matn bo‘lsa xato beradigan Custom Pipe yarating.',
      difficulty: "O'rta",
      requirements: [
        'PipeTransform interfeysini implement qilish.',
        'String bo‘lmasa yoki trim() dan keyin bo‘sh qolsa BadRequestException otish.',
      ],
      expectedResult: 'Tozalangan matn qaytaruvchi qayta ishlatiluvchi TrimPipe.',
      checklist: [
        'PipeTransform yozildi',
        'Controller da @Body yoki @Query da sinab ko‘rildi',
        'Xato holatlari tekshirildi',
      ],
    },
    quiz: [
      {
        id: 'd15-q1',
        question: 'NestJS da Pipe ning ikkita asosiy vazifasi nima?',
        options: [
          'Logging va Caching',
          'Transformation va Validation',
          'Routing va Authentication',
          'Database va Docker',
        ],
        correctIndex: 1,
        explanation: 'Pipe lar ma’lumotlarni kerakli turga o‘zgartiradi (transform) va tekshiradi (validate).',
      },
      {
        id: 'd15-q2',
        question: 'Custom Pipe qaysi interfeysni implement qilishi shart?',
        options: ['NestMiddleware', 'PipeTransform', 'CanActivate', 'NestInterceptor'],
        correctIndex: 1,
        explanation: 'Har bir Pipe `PipeTransform` interfeysidagi `transform(value, metadata)` metodini yozadi.',
      },
      {
        id: 'd15-q3',
        question: 'UUID formatini tekshiruvchi tayyor NestJS Pipe qaysi?',
        options: ['ParseIntPipe', 'ParseUUIDPipe', 'ParseBoolPipe', 'DefaultValuePipe'],
        correctIndex: 1,
        explanation: 'ParseUUIDPipe parametr to‘g‘ri UUID ekanligini tekshiradi.',
      },
      {
        id: 'd15-q4',
        question: 'Query parametr berilmaganda standart qiymat qo‘yish uchun qaysi Pipe ishlatiladi?',
        options: ['DefaultValuePipe', 'FallbackPipe', 'OptionalPipe', 'EmptyPipe'],
        correctIndex: 0,
        explanation: 'DefaultValuePipe qiymat undefined bo‘lganda standart qiymat beradi.',
      },
      {
        id: 'd15-q5',
        question: 'Pipe ichida validatsiya muvaffaqiyatsiz tugasa odatda qaysi xato otiladi?',
        options: ['NotFoundException', 'BadRequestException', 'ForbiddenException', 'ConflictException'],
        correctIndex: 1,
        explanation: 'Kiruvchi ma’lumot noto‘g‘ri bo‘lsa BadRequestException (400) otiladi.',
      },
    ],
    summary: [
      'Pipes kiruvchi ma’lumotlarni Controllerga kirishidan oldin tozalaydi va tekshiradi.',
      'Built-in Pipe lar ko‘p uchraydigan vazifalarni osonlashtiradi.',
    ],
  },
  {
    dayNumber: 16,
    week: 3,
    title: 'Guards',
    subtitle: 'CanActivate, ExecutionContext, Authentication va Role-based Authorization',
    learningObjectives: [
      'Guard ning vazifasi va Middleware dan farqini tushunish',
      'CanActivate interfeysi va ExecutionContext bilan ishlash',
      'Authentication Guard va Role-based Authorization Guard yozish',
    ],
    estimatedTime: '70 daqiqa',
    requiredKnowledge: ['13-kun (Middleware)', '15-kun (Pipes)'],
    theorySections: [
      {
        id: 'guards-concept',
        title: 'Guards nima va Middleware dan nimasi bilan farq qiladi?',
        content: [
          "Guard — bu `@Injectable()` klass bo'lib, `CanActivate` interfeysini implement qiladi. Uning yagona vazifasi: joriy so'rovni route handler ga o'tkazish (`true`) yoki rad etish (`false` -> 403 Forbidden).",
          "Middleware `next()` ni chaqiradi va qaysi Controller/metod ishlashini bilmaydi. Guard esa `ExecutionContext` orqali aynan qaysi Controller va qaysi metod chaqirilayotganini, hamda unga biriktirilgan `@Roles()` kabi metadatalarni ko'ra oladi!",
        ],
        keyPoints: [
          'Guard lar barcha Middleware lardan KEYIN, lekin Interceptor va Pipe lardan OLDIN ishlaydi.',
          '`canActivate(context: ExecutionContext): boolean | Promise<boolean>` qaytaradi.',
        ],
      },
    ],
    codeExamples: [
      {
        id: 'd16-ex1',
        title: 'AuthGuard va RolesGuard namunasi',
        filename: 'src/common/guards/roles.guard.ts',
        language: 'typescript',
        isSimplified: true,
        simplifiedNote: "Role-based tekshiruvni ko'rsatuvchi soddalashtirilgan namuna.",
        code: `import { Injectable, CanActivate, ExecutionContext, ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredRoles = this.reflector.getAllAndOverride<string[]>('roles', [
      context.getHandler(),
      context.getClass(),
    ]);
    if (!requiredRoles) {
      return true; // Agar @Roles() qo'yilmagan bo'lsa, hamma kira oladi
    }

    const request = context.switchToHttp().getRequest();
    const user = request.user; // AuthGuard tomonidan qo'yilgan deb faraz qilamiz

    if (!user || !requiredRoles.includes(user.role)) {
      throw new ForbiddenException("Sizda bu amal uchun yetarli huquq yo'q");
    }
    return true;
  }
}`,
        lineExplanations: [
          {
            lineRange: '6-qator',
            codeSnippet: 'constructor(private reflector: Reflector)',
            explanation: 'Reflector yordamida @SetMetadata yoki @Roles() dekoratoridagi qiymatlarni o‘qiymiz.',
          },
          {
            lineRange: '9-12-qator',
            codeSnippet: 'this.reflector.getAllAndOverride<string[]>(...)',
            explanation: 'Metod yoki Controller darajasida belgilangan rollarni oladi.',
          },
          {
            lineRange: '17-qator',
            codeSnippet: 'context.switchToHttp().getRequest()',
            explanation: 'ExecutionContext dan HTTP Request obyektini ajratib oladi.',
          },
        ],
      },
    ],
    realWorldExamples: [
      {
        title: 'Admin Panel himoyasi',
        domain: 'RBAC (Role-Based Access Control)',
        description:
          "`@UseGuards(JwtAuthGuard, RolesGuard)` va `@Roles('ADMIN')` kombinatsiyasi orqali oddiy foydalanuvchilarning o'chirish yoki statistika endpointlariga kirishi to'siladi.",
      },
    ],
    commonMistakes: [
      {
        mistake: 'RolesGuard ni AuthGuard dan oldin qo‘yish',
        whyWrong: 'AuthGuard hali `request.user` ni to‘ldirmagan bo‘ladi va RolesGuard `user` ni undefined topadi.',
        solution: '`@UseGuards(AuthGuard, RolesGuard)` tartibida yozing.',
      },
    ],
    practicalExercises: [
      {
        id: 'd16-p1',
        title: 'ApiKeyGuard yaratish',
        description: 'Header da `x-api-key: secret123` bor-yo‘qligini tekshiruvchi oddiy Guard yozing.',
        steps: [
          'CanActivate interfeysini implement qiling.',
          '`request.headers["x-api-key"] === "secret123"` bo‘lsa true, aks holda UnauthorizedException oting.',
        ],
      },
    ],
    homework: {
      title: 'Admin va User role tizimini loyihalash',
      description: 'AuthGuard va RolesGuard bilan himoyalangan Demo Controller yarating.',
      difficulty: "O'rta",
      requirements: [
        'ApiKeyGuard yoki MockAuthGuard (request.user ni biriktiradigan).',
        'RolesGuard (Reflector bilan ishlaydigan).',
        'Faqat ADMIN kira oladigan DELETE endpointi.',
      ],
      expectedResult: 'Role ga qarab 200 OK yoki 403 Forbidden qaytaruvchi himoyalangan endpointlar.',
      checklist: [
        'CanActivate implement qilindi',
        'ExecutionContext ishlatildi',
        'Guard lar to‘g‘ri tartibda ulandi',
      ],
    },
    quiz: [
      {
        id: 'd16-q1',
        question: 'Guard klassi qaysi interfeysni implement qiladi?',
        options: ['NestMiddleware', 'PipeTransform', 'CanActivate', 'NestInterceptor'],
        correctIndex: 2,
        explanation: 'Guard lar `CanActivate` interfeysidagi `canActivate()` metodini yozadi.',
      },
      {
        id: 'd16-q2',
        question: 'Agar `canActivate()` metodi `false` qaytarsa, NestJS qaysi status kodini qaytaradi?',
        options: ['401 Unauthorized', '403 Forbidden', '404 Not Found', '400 Bad Request'],
        correctIndex: 1,
        explanation: 'Guard `false` qaytarganda NestJS avtomatik `ForbiddenException` (403) otadi.',
      },
      {
        id: 'd16-q3',
        question: 'ExecutionContext dan HTTP Request obyektini olish qaysi metod bilan bajariladi?',
        options: [
          'context.getHttpRequest()',
          'context.switchToHttp().getRequest()',
          'context.req()',
          'context.http.request',
        ],
        correctIndex: 1,
        explanation: 'context.switchToHttp().getRequest() HTTP kontekstiga o‘tib request ni beradi.',
      },
      {
        id: 'd16-q4',
        question: 'Guard ning Middleware dan asosiy ustunligi nimada?',
        options: [
          'ExecutionContext orqali qaysi handler va metadata ishlashini biladi',
          'Tezroq JSON yaratadi',
          'CSS ni o‘zgartiradi',
          'Faqat GET da ishlaydi',
        ],
        correctIndex: 0,
        explanation: 'Guard lar ExecutionContext va Reflector orqali aniq metadata bilan ishlaydi.',
      },
      {
        id: 'd16-q5',
        question: 'Controller ga Guard ulash uchun qaysi dekorator ishlatiladi?',
        options: ['@Guard()', '@UseGuards()', '@Protect()', '@Auth()'],
        correctIndex: 1,
        explanation: '@UseGuards(MyGuard) metod yoki controller darajasida qo‘llaniladi.',
      },
    ],
    summary: [
      'Guards autentifikatsiya va avtorizatsiya (ruxsatlarni tekshirish) uchun eng to‘g‘ri joydir.',
      'ExecutionContext va Reflector yordamida moslashuvchan RBAC tizimlari quriladi.',
    ],
  },
  {
    dayNumber: 17,
    week: 3,
    title: 'Interceptors',
    subtitle: 'NestInterceptor, CallHandler, RxJS asoslari va Response Transformation',
    learningObjectives: [
      'Interceptor nima ekanligi va AOP (Aspect-Oriented Programming) g‘oyasini tushunish',
      'NestInterceptor, ExecutionContext va CallHandler bilan ishlash',
      'RxJS operatorlari (tap, map) orqali so‘rovdan oldin va javobdan keyin mantiq bajarish',
      'Barcha API javoblarini standart formatga (Response Transformation) o‘tkazish',
    ],
    estimatedTime: '75 daqiqa',
    requiredKnowledge: ['16-kun (Guards)'],
    theorySections: [
      {
        id: 'interceptors-concept',
        title: 'Interceptors nima?',
        content: [
          "Interceptor — bu `NestInterceptor` interfeysini implement qiluvchi klass. Guard faqat kirishga ruxsat beradi yoki rad etadi; Interceptor esa Controller metodi bajarilishidan **OLDIN** ham, metod natija qaytarganidan **KEYIN** ham aralasha oladi.",
          "Bu `CallHandler` va `RxJS Observable` oqimi yordamida amalga oshiriladi. `next.handle()` chaqirilganda Controller metodi ishga tushadi va Observable qaytaradi. Biz `.pipe(tap(...), map(...))` orqali natijani kuzatishimiz yoki o'zgartirishimiz mumkin.",
        ],
        keyPoints: [
          'So‘rov bajarilish vaqtini o‘lchash (Logging / Performance).',
          'Barcha javoblarni `{ success: true, data: ... }` ko‘rinishiga o‘rash.',
          'Caching yoki timeout qo‘yish.',
        ],
      },
    ],
    codeExamples: [
      {
        id: 'd17-ex1',
        title: 'Response Transform Interceptor',
        filename: 'src/common/interceptors/transform.interceptor.ts',
        language: 'typescript',
        code: `import { Injectable, NestInterceptor, ExecutionContext, CallHandler } from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

export interface StandardResponse<T> {
  success: boolean;
  data: T;
  timestamp: string;
}

@Injectable()
export class TransformInterceptor<T> implements NestInterceptor<T, StandardResponse<T>> {
  intercept(context: ExecutionContext, next: CallHandler): Observable<StandardResponse<T>> {
    return next.handle().pipe(
      map((data) => ({
        success: true,
        data,
        timestamp: new Date().toISOString(),
      })),
    );
  }
}`,
        lineExplanations: [
          {
            lineRange: '12-13-qator',
            codeSnippet: 'intercept(context: ExecutionContext, next: CallHandler)',
            explanation: 'Interceptorning majburiy metodi. next.handle() Controller metodini ishga tushiradi.',
          },
          {
            lineRange: '14-19-qator',
            codeSnippet: 'next.handle().pipe(map((data) => ...))',
            explanation: 'Controller qaytargan natijani (data) ushlab, standart obyektga o‘rab qaytaradi.',
          },
        ],
      },
    ],
    realWorldExamples: [
      {
        title: 'Yagona API javob standarti',
        domain: 'Frontend-Backend Contract',
        description:
          "Frontend jamoasi har bir endpointdan `{ success: true, data: ... }` kutadi. Har bir Controllerda buni qo'lda yozish o'rniga bitta global `TransformInterceptor` qo'yiladi.",
      },
    ],
    commonMistakes: [
      {
        mistake: 'Interceptor ichida `next.handle()` ni chaqirmaslik',
        whyWrong: 'Controller metodi umuman ishlamaydi.',
        solution: 'Har doim `return next.handle().pipe(...)` qaytaring.',
      },
    ],
    practicalExercises: [
      {
        id: 'd17-p1',
        title: 'TransformInterceptor ni ulash',
        description: 'TransformInterceptor yarating va `@UseInterceptors(TransformInterceptor)` bilan birorta Controllerda sinang.',
        steps: [
          'rxjs dan `map` ni import qiling.',
          'Controller dan oddiy massiv qaytaring va javob `{ success: true, data: [...] }` bo‘lganini ko‘ring.',
        ],
      },
    ],
    homework: {
      title: 'Request Execution vaqtini o‘lchovchi Interceptor',
      description: 'RxJS `tap()` operatori yordamida so‘rovning boshlanish va tugash vaqtini hisoblab konsolga chiqaruvchi `LoggingInterceptor` yarating.',
      difficulty: "O'rta",
      requirements: [
        'NestInterceptor interfeysi.',
        '`Date.now()` bilan davomiylikni (ms) hisoblash.',
        'RxJS `tap()` dan foydalanish (javobni o‘zgartirmasdan kuzatish).',
      ],
      expectedResult: 'Har bir so‘rov qancha vaqt olganini ko‘rsatuvchi LoggingInterceptor.',
      checklist: [
        'next.handle().pipe(tap(...)) yozildi',
        'Controller da sinab ko‘rildi',
        'Javob o‘zgarmasdan to‘g‘ri qaytdi',
      ],
    },
    quiz: [
      {
        id: 'd17-q1',
        question: 'Interceptor qaysi interfeysni implement qiladi?',
        options: ['CanActivate', 'NestInterceptor', 'PipeTransform', 'ExceptionFilter'],
        correctIndex: 1,
        explanation: 'Interceptor lar `NestInterceptor` interfeysidagi `intercept()` metodini yozadi.',
      },
      {
        id: 'd17-q2',
        question: 'Interceptor ichida Controller metodini ishga tushirish uchun nima chaqiriladi?',
        options: ['next()', 'next.handle()', 'context.run()', 'handler.execute()'],
        correctIndex: 1,
        explanation: 'CallHandler dagi `next.handle()` Observable qaytarib, route handlerni ishga tushiradi.',
      },
      {
        id: 'd17-q3',
        question: 'Controller qaytargan javobni o‘zgartirish uchun qaysi RxJS operatori ishlatiladi?',
        options: ['tap', 'map', 'filter', 'catch'],
        correctIndex: 1,
        explanation: '`map` operatori oqimdagi ma’lumotni o‘zgartiradi; `tap` esa faqat yon ta’sir (logging) uchun.',
      },
      {
        id: 'd17-q4',
        question: 'Javobni o‘zgartirmasdan faqat log yozish uchun qaysi RxJS operatori mos?',
        options: ['map', 'tap', 'switchMap', 'reduce'],
        correctIndex: 1,
        explanation: '`tap` ma’lumotga tegmasdan qo‘shimcha amal (masalan, console.log) bajaradi.',
      },
      {
        id: 'd17-q5',
        question: 'Global interceptor qaysi metod bilan ulanadi?',
        options: ['app.useGlobalInterceptors()', 'app.setInterceptors()', 'app.use()', 'Module.intercept()'],
        correctIndex: 0,
        explanation: 'main.ts da `app.useGlobalInterceptors(new TransformInterceptor())` ishlatiladi.',
      },
    ],
    summary: [
      'Interceptors RxJS Observable asosida ishlaydi va ham kirish, ham chiqish oqimini boshqaradi.',
      'Javoblarni standartlashtirish va vaqtni o‘lchash Interceptorlarning eng keng tarqalgan vazifalaridir.',
    ],
  },
  {
    dayNumber: 18,
    week: 3,
    title: 'Exception Filters',
    subtitle: 'HttpException, Built-in Exceptions, @Catch() va HttpExceptionFilter',
    learningObjectives: [
      'NestJS da xatolarni boshqarish (Exception Layer) qanday ishlashini bilish',
      'Built-in HTTP Exception klasslaridan to‘g‘ri foydalanish',
      '@Catch() dekoratori va ExceptionFilter interfeysi bilan Custom Filter yozish',
    ],
    estimatedTime: '60 daqiqa',
    requiredKnowledge: ['6-kun (HTTP Status kodlar)', '17-kun (Interceptors)'],
    theorySections: [
      {
        id: 'exception-filters',
        title: 'Exception Layer va Custom Exception Filters',
        content: [
          "NestJS da ilova bo'ylab tutilmagan barcha xatolarni ushlab oluvchi o'rnatilgan (built-in) Exception Layer mavjud. Agar kodda `HttpException` yoki uning vorislari (`NotFoundException`, `BadRequestException`, `UnauthorizedException`) otilsa, NestJS uni chiroyli JSON xato javobiga aylantiradi.",
          "Agar siz xato javobi formatini butunlay o'zingizga moslamoqchi bo'lsangiz (masalan, `timestamp`, `path`, `errorCode` qo'shish), Custom `ExceptionFilter` yozishingiz mumkin.",
        ],
      },
    ],
    codeExamples: [
      {
        id: 'd18-ex1',
        title: 'Custom HttpExceptionFilter',
        filename: 'src/common/filters/http-exception.filter.ts',
        language: 'typescript',
        code: `import { ExceptionFilter, Catch, ArgumentsHost, HttpException } from '@nestjs/common';
import { Request, Response } from 'express';

@Catch(HttpException)
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: HttpException, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();
    const status = exception.getStatus();
    const exceptionResponse = exception.getResponse();

    response.status(status).json({
      success: false,
      statusCode: status,
      timestamp: new Date().toISOString(),
      path: request.url,
      error: exceptionResponse,
    });
  }
}`,
        lineExplanations: [
          {
            lineRange: '4-qator',
            codeSnippet: '@Catch(HttpException)',
            explanation: 'Ushbu filter faqat HttpException turidagi xatolarni ushlab olishini bildiradi.',
          },
          {
            lineRange: '7-9-qator',
            codeSnippet: 'const ctx = host.switchToHttp();',
            explanation: 'ArgumentsHost orqali Express Request va Response obyektlarini olamiz.',
          },
          {
            lineRange: '13-19-qator',
            codeSnippet: 'response.status(status).json(...)',
            explanation: 'Yagona standart formatda JSON xato javobini yuboradi.',
          },
        ],
      },
    ],
    realWorldExamples: [
      {
        title: 'Prisma / Database xatolarini ushlash',
        domain: 'Error Handling',
        description:
          "Ma'lumotlar bazasida takroriy email (Unique constraint P2002) xatosi chiqqanda, uni 500 Internal Server Error o'rniga Custom Filter orqali 409 Conflict ga aylantirib yuborish.",
      },
    ],
    commonMistakes: [
      {
        mistake: 'Kutilmagan oddiy Error larni @Catch(HttpException) bilan ushlay olaman deb o‘ylash',
        whyWrong: '@Catch(HttpException) faqat HttpException larni ushlaydi, oddiy `throw new Error()` ni emas.',
        solution: 'Barcha xatolarni ushlash uchun `@Catch()` (argumentsiz) AllExceptionsFilter yozing.',
      },
    ],
    practicalExercises: [
      {
        id: 'd18-p1',
        title: 'HttpExceptionFilter ni global ulash',
        description: 'HttpExceptionFilter yarating va main.ts da `app.useGlobalFilters()` bilan ulang.',
        steps: [
          'Filter faylini yarating.',
          'Birorta endpointda `throw new NotFoundException("Topilmadi")` yozib, javob formatini tekshiring.',
        ],
      },
    ],
    homework: {
      title: 'Error Handling Architecture',
      description: 'Ham HttpException, ham kutilmagan tizim xatolarini (500) ushlaydigan `AllExceptionsFilter` yarating.',
      difficulty: "O'rta",
      requirements: [
        '`@Catch()` dekoratoridan foydalanish.',
        '`exception instanceof HttpException` tekshiruvi bilan status kodni aniqlash.',
        'Xatolarni konsolga log qilish.',
      ],
      expectedResult: 'Hech qanday xato mijozga tushunarsiz stack trace bilan chiqib ketmaydigan tizim.',
      checklist: [
        '@Catch() yozildi',
        'HttpException va noma’lum xatolar ajratildi',
        'Global filter ulandi',
      ],
    },
    quiz: [
      {
        id: 'd18-q1',
        question: 'Custom Exception Filter qaysi dekorator bilan belgilanadi?',
        options: ['@Filter()', '@Catch()', '@Error()', '@Handle()'],
        correctIndex: 1,
        explanation: '@Catch() dekoratori filter qaysi turdagi xatolarni ushlashini belgilaydi.',
      },
      {
        id: 'd18-q2',
        question: 'Barcha turdagi xatolarni (HttpException bo‘lmaganlarini ham) ushlash uchun @Catch qanday yoziladi?',
        options: ['@Catch(All)', '@Catch(*)', '@Catch()', '@Catch(Any)'],
        correctIndex: 2,
        explanation: 'Bo‘sh `@Catch()` barcha tutilmagan xatolarni ushlaydi.',
      },
      {
        id: 'd18-q3',
        question: 'Filter ichida Request va Response ni olish uchun `catch()` metodining 2-parametri nima?',
        options: ['ExecutionContext', 'ArgumentsHost', 'CallHandler', 'HttpAdapter'],
        correctIndex: 1,
        explanation: 'ExceptionFilter.catch(exception, host: ArgumentsHost) ko‘rinishida bo‘ladi.',
      },
      {
        id: 'd18-q4',
        question: 'Global Exception Filter qaysi metod bilan ro‘yxatdan o‘tkaziladi?',
        options: ['app.useGlobalFilters()', 'app.useFilters()', 'app.setCatch()', 'app.onError()'],
        correctIndex: 0,
        explanation: 'main.ts da `app.useGlobalFilters(new HttpExceptionFilter())` chaqiriladi.',
      },
      {
        id: 'd18-q5',
        question: 'Agar hech qanday custom filter yozilmasa va kodda `new Error("Boom")` otilsa, NestJS qaysi status kodni qaytaradi?',
        options: ['400', '404', '500', '200'],
        correctIndex: 2,
        explanation: 'Noma’lum xatolar standart Exception Layer tomonidan 500 Internal Server Error ga aylanadi.',
      },
    ],
    summary: [
      'Exception Filters ilovadagi barcha xatolarni markazlashgan holda boshqarish imkonini beradi.',
      'Standart JSON xato formati Frontend dasturchilar uchun API bilan ishlashni osonlashtiradi.',
    ],
  },
  {
    dayNumber: 19,
    week: 3,
    title: 'Custom Decorators',
    subtitle: 'createParamDecorator, SetMetadata, Reflector va qayta ishlatiluvchi dekoratorlar',
    learningObjectives: [
      'createParamDecorator yordamida parametr dekorator (masalan, @CurrentUser) yaratish',
      'SetMetadata va Reflector.createDecorator orqali @Roles() dekoratorini yozish',
      'Bir nechta dekoratorlarni `applyDecorators` bilan birlashtirish (Decorator Composition)',
    ],
    estimatedTime: '60 daqiqa',
    requiredKnowledge: ['5-kun (Decorators)', '16-kun (Guards)'],
    theorySections: [
      {
        id: 'custom-decorators',
        title: 'Nima uchun Custom Decorators yaratamiz?',
        content: [
          "NestJS da Controller metodlarimiz toza va o'qishga oson bo'lishi uchun ko'p takrorlanadigan mantiqlarni Custom Decorator larga olib chiqamiz.",
          "Masalan, har safar `@Req() req` deb yozib `req.user` ni olish o'rniga, `@CurrentUser() user: User` deb yozish ham qisqa, ham TypeScript bilan xavfsizroq.",
        ],
      },
    ],
    codeExamples: [
      {
        id: 'd19-ex1',
        title: '@CurrentUser() va @Roles() Custom Decoratorlari',
        filename: 'src/common/decorators/current-user.decorator.ts',
        language: 'typescript',
        code: `import { createParamDecorator, ExecutionContext, SetMetadata } from '@nestjs/common';

// 1. Parametr dekoratori
export const CurrentUser = createParamDecorator(
  (data: string | undefined, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest();
    const user = request.user;
    return data ? user?.[data] : user;
  },
);

// 2. Metadata dekoratori
export const ROLES_KEY = 'roles';
export const Roles = (...roles: string[]) => SetMetadata(ROLES_KEY, roles);

// Controller da ishlatilishi:
// @Roles('ADMIN', 'MODERATOR')
// @Get('profile')
// getProfile(@CurrentUser('email') email: string) {
//   return { email };
// }`,
        lineExplanations: [
          {
            lineRange: '4-9-qator',
            codeSnippet: 'createParamDecorator((data, ctx) => ...)',
            explanation: 'Agar @CurrentUser("email") deb data berilsa user.email ni, berilmasa butun user obyektini qaytaradi.',
          },
          {
            lineRange: '13-14-qator',
            codeSnippet: 'SetMetadata(ROLES_KEY, roles)',
            explanation: 'Route handlerga rollar ro‘yxatini metadata sifatida biriktiradi (uni RolesGuard da Reflector o‘qiydi).',
          },
        ],
      },
    ],
    realWorldExamples: [
      {
        title: 'Decorator Composition (@Auth)',
        domain: 'Clean Code',
        description:
          "`applyDecorators(UseGuards(JwtAuthGuard, RolesGuard), Roles(...roles))` orqali 3 ta dekoratorni bitta `@Auth('ADMIN')` dekoratoriga birlashtirish mumkin.",
      },
    ],
    commonMistakes: [
      {
        mistake: 'SetMetadata kalit so‘zini har xil fayllarda har xil yozish ("role" vs "roles")',
        whyWrong: 'Reflector metadatani topa olmaydi.',
        solution: 'Kalit so‘zni bitta `ROLES_KEY` konstantasiga saqlab eksport qiling.',
      },
    ],
    practicalExercises: [
      {
        id: 'd19-p1',
        title: '@ClientIp() dekoratori',
        description: 'createParamDecorator yordamida foydalanuvchi IP manzilini qaytaruvchi `@ClientIp()` dekoratorini yozing.',
        steps: [
          'ctx.switchToHttp().getRequest().ip ni qaytaring.',
        ],
      },
    ],
    homework: {
      title: 'Custom Decoratorlar to‘plami',
      description: '@CurrentUser(), @Roles() va @Public() dekoratorlarini yarating.',
      difficulty: "O'rta",
      requirements: [
        '@CurrentUser() parametr dekoratori.',
        '@Roles(...roles) metadata dekoratori.',
        '@Public() dekoratori (AuthGuard da ochiq endpointlarni belgilash uchun).',
      ],
      expectedResult: 'Controller kodini soddalashtiruvchi toza dekoratorlar to‘plami.',
      checklist: [
        'createParamDecorator ishlatildi',
        'SetMetadata ishlatildi',
        'Controller da qo‘llab ko‘rildi',
      ],
    },
    quiz: [
      {
        id: 'd19-q1',
        question: 'Custom parametr dekoratorini yaratish uchun NestJS qaysi funksiyani beradi?',
        options: ['createDecorator()', 'createParamDecorator()', 'makeParam()', 'SetParam()'],
        correctIndex: 1,
        explanation: '@nestjs/common dan `createParamDecorator` import qilinadi.',
      },
      {
        id: 'd19-q2',
        question: 'Route handlerga maxsus metadata biriktirish uchun qaysi funksiya ishlatiladi?',
        options: ['SetMetadata', 'AddInfo', 'AttachData', 'MetaTag'],
        correctIndex: 0,
        explanation: 'SetMetadata(key, value) handler yoki klassga metadata biriktiradi.',
      },
      {
        id: 'd19-q3',
        question: 'Bir nechta dekoratorlarni bitta dekoratorga birlashtirish uchun qaysi helper ishlatiladi?',
        options: ['mergeDecorators', 'applyDecorators', 'combineDecorators', 'joinDecorators'],
        correctIndex: 1,
        explanation: 'applyDecorators() bir nechta dekoratorlarni bitta qilib kompozitsiya qilish imkonini beradi.',
      },
      {
        id: 'd19-q4',
        question: '@CurrentUser("id") chaqirilganda `createParamDecorator` callbackining `data` parametriga nima tushadi?',
        options: ['ExecutionContext', '"id" matni', 'request.user', 'undefined'],
        correctIndex: 1,
        explanation: 'Birinchi parametr (`data`) dekoratorga uzatilgan argumentni qabul qiladi.',
      },
      {
        id: 'd19-q5',
        question: 'SetMetadata bilan qo‘yilgan qiymatni Guard ichida nima yordamida o‘qiymiz?',
        options: ['Parser', 'Reflector', 'Inspector', 'Scanner'],
        correctIndex: 1,
        explanation: 'Reflector servisi metadata qiymatlarini o‘qish uchun ishlatiladi.',
      },
    ],
    summary: [
      'Custom decoratorlar kod takrorlanishini kamaytiradi va Controllerlarni o‘qishga qulay qiladi.',
      'createParamDecorator va SetMetadata NestJS dagi eng kuchli abstraksiya vositalaridir.',
    ],
  },
  {
    dayNumber: 20,
    week: 3,
    title: 'Authentication Fundamentals',
    subtitle: 'Authentication vs Authorization, bcrypt, JWT, Access va Refresh Tokenlar',
    learningObjectives: [
      'Authentication (kimligini aniqlash) va Authorization (huquqni tekshirish) farqini bilish',
      'Parollarni bcrypt bilan xeshlash (Hashing) zaruriyatini tushunish',
      'JWT (JSON Web Token) tuzilishi (Header, Payload, Signature) ni bilish',
      'Access Token va Refresh Token oqimini (Flow) tushunish',
    ],
    estimatedTime: '75 daqiqa',
    requiredKnowledge: ['16-kun (Guards)', '19-kun (Custom Decorators)'],
    theorySections: [
      {
        id: 'auth-basics',
        title: 'Authentication, Hashing (bcrypt) va JWT',
        content: [
          "**Authentication** — 'Siz kimsiz?' degan savolga javob beradi (Login/Parol tekshiruvi). **Authorization** esa — 'Sizga bu amalni bajarish mumkinmi?' degan savolga javob beradi (RolesGuard).",
          "Parollar bazada hech qachon ochiq matn (plain text) ko'rinishida saqlanmaydi! Ular `bcrypt` yordamida bir tomonlama xeshlanadi (`bcrypt.hash(password, 10)`).",
          "**JWT (JSON Web Token)** — foydalanuvchi tizimga kirganidan so'ng server tomonidan beriladigan imzolangan token. U 3 qismdan iborat: `Header.Payload.Signature`.",
        ],
        keyPoints: [
          'Access Token — qisqa umrli (masalan, 15 daqiqa), har bir so‘rovda `Authorization: Bearer <token>` sifatida yuboriladi.',
          'Refresh Token — uzoq umrli (masalan, 7 kun), muddati tugagan Access Token ni yangilash uchun ishlatiladi.',
        ],
      },
    ],
    codeExamples: [
      {
        id: 'd20-ex1',
        title: 'Parol xeshlash va JWT yaratish (AuthService)',
        filename: 'src/auth/auth.service.ts',
        language: 'typescript',
        isSimplified: true,
        simplifiedNote: "JWT va bcrypt ishlash mantiqini ko'rsatuvchi o'quv namunasi.",
        code: `import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(private jwtService: JwtService) {}

  async hashPassword(password: string): Promise<string> {
    const saltRounds = 10;
    return bcrypt.hash(password, saltRounds);
  }

  async login(user: { id: number; email: string; passwordHash: string; role: string }, plainPassword: string) {
    const isMatch = await bcrypt.compare(plainPassword, user.passwordHash);
    if (!isMatch) {
      throw new UnauthorizedException("Email yoki parol noto'g'ri");
    }

    const payload = { sub: user.id, email: user.email, role: user.role };
    return {
      accessToken: await this.jwtService.signAsync(payload),
    };
  }
}`,
        lineExplanations: [
          {
            lineRange: '10-12-qator',
            codeSnippet: 'bcrypt.hash(password, saltRounds)',
            explanation: 'Parolni tasodifiy tuz (salt) qo‘shib xavfsiz xeshga aylantiradi.',
          },
          {
            lineRange: '16-19-qator',
            codeSnippet: 'bcrypt.compare(plainPassword, user.passwordHash)',
            explanation: 'Kiritilgan parolni bazadagi xesh bilan solishtiradi.',
          },
          {
            lineRange: '21-24-qator',
            codeSnippet: 'this.jwtService.signAsync(payload)',
            explanation: 'Foydalanuvchi ID si va rolini o‘z ichiga olgan JWT token yaratadi.',
          },
        ],
      },
    ],
    realWorldExamples: [
      {
        title: 'Stateless Autentifikatsiya',
        domain: 'Microservices & Mobile API',
        description:
          'JWT stateless (holatsiz) bo‘lgani uchun server xotirasida sessiya saqlash shart emas — bu bir nechta serverlar (load balancer) bilan ishlashni osonlashtiradi.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'JWT Payload ichiga parol yoki maxfiy ma’lumotlarni joylash',
        whyWrong: 'JWT Payload shifrlanmagan, u shunchaki Base64 bilan kodlangan — uni har kim dekod qilib o‘qiy oladi!',
        solution: 'Payload ga faqat `sub` (userId), `email` va `role` kabi ochiq identifikatorlarni qo‘ying.',
      },
    ],
    practicalExercises: [
      {
        id: 'd20-p1',
        title: 'JWT oqimini tahlil qilish',
        description: 'Ro‘yxatdan o‘tish -> Login -> Himoyalangan route ga kirish ketma-ketligini qog‘ozga chizing.',
        steps: [
          'POST /auth/register -> parol bcrypt.hash qilinadi.',
          'POST /auth/login -> bcrypt.compare -> accessToken qaytadi.',
          'GET /profile (Header: Bearer <token>) -> JwtGuard tokenni tekshiradi.',
        ],
      },
    ],
    homework: {
      title: 'Authentication jarayonini tushuntirish',
      description: 'Access Token va Refresh Token nima uchun ikkita alohida token sifatida ishlatilishini va JWT ning 3 ta qismini tushuntiring.',
      difficulty: "O'rta",
      requirements: [
        'JWT Header, Payload, Signature izohi.',
        'bcrypt ning shifrlashdan (encryption) farqi.',
        'Access va Refresh token hayot sikli.',
      ],
      expectedResult: 'Autentifikatsiya arxitekturasi bo‘yicha aniq qo‘llanma.',
      checklist: [
        'Auth vs Authz farqi yozildi',
        'bcrypt ishlashi tushuntirildi',
        'JWT 3 qismi izohlandi',
      ],
    },
    quiz: [
      {
        id: 'd20-q1',
        question: 'Parollarni ma’lumotlar bazasida saqlashning eng xavfsiz usuli qaysi?',
        options: ['Ochiq matn (Plain text)', 'Base64 kodlash', 'bcrypt bilan bir tomonlama xeshlash', 'JSON.stringify'],
        correctIndex: 2,
        explanation: 'Parollar bcrypt (yoki argon2) yordamida tuz (salt) qo‘shib xeshlanishi shart.',
      },
      {
        id: 'd20-q2',
        question: 'JWT token nechta qismdan iborat?',
        options: ['2 ta', '3 ta (Header, Payload, Signature)', '4 ta', '1 ta'],
        correctIndex: 1,
        explanation: 'JWT nuqta bilan ajratilgan 3 ta qismdan iborat.',
      },
      {
        id: 'd20-q3',
        question: 'JWT Payload qismini maxfiy kalitsiz o‘qib olish mumkinmi?',
        options: [
          'Yo‘q, u AES bilan shifrlangan',
          'Ha, u shunchaki Base64Url kodlangan',
          'Faqat admin o‘qiy oladi',
          'Faqat serverda o‘qiladi',
        ],
        correctIndex: 1,
        explanation: 'JWT imzosi (Signature) token o‘zgartirilmaganini kafolatlaydi, lekin Payload ochiq Base64 formatda bo‘ladi.',
      },
      {
        id: 'd20-q4',
        question: 'Refresh Token ning asosiy vazifasi nima?',
        options: [
          'Sahifani yangilash',
          'Muddati tugagan Access Token o‘rniga yangisini olish',
          'Parolni o‘zgartirish',
          'Fayl yuklash',
        ],
        correctIndex: 1,
        explanation: 'Refresh Token uzoqroq amal qiladi va foydalanuvchidan qayta login so‘ramasdan yangi Access Token beradi.',
      },
      {
        id: 'd20-q5',
        question: 'Authorization HTTP headerida JWT token qanday formatda yuboriladi?',
        options: ['Token <jwt>', 'Bearer <jwt>', 'Basic <jwt>', 'JWT <jwt>'],
        correctIndex: 1,
        explanation: 'Standart format: `Authorization: Bearer <token>`.',
      },
    ],
    summary: [
      'Authentication foydalanuvchini taniydi, Authorization esa huquqlarini tekshiradi.',
      'Parollar bcrypt bilan xeshlanadi, sessiyalar esa JWT Access/Refresh tokenlar orqali boshqariladi.',
    ],
  },
  {
    dayNumber: 21,
    week: 3,
    title: '3-Hafta Yakuniy Takrorlash va Request Lifecycle',
    subtitle: 'Pipes, Guards, Interceptors, Exception Filters, Decorators va Auth — 20 ta test',
    isReviewDay: true,
    learningObjectives: [
      'NestJS Request Lifecycle (so‘rovning to‘liq hayot sikli) ketma-ketligini yoddan bilish',
      'Pipes, Guards, Interceptors va Exception Filters ning o‘zaro ta’sirini tushunish',
      '20 ta test savolidan muvaffaqiyatli o‘tish',
    ],
    estimatedTime: '90 daqiqa',
    requiredKnowledge: ['15–20-kunlarning barchasi'],
    theorySections: [
      {
        id: 'lifecycle-order',
        title: 'NestJS Request Lifecycle (So‘rovning hayot sikli)',
        content: [
          "NestJS da kiruvchi HTTP so'rov qat'iy belgilangan tartibda bosqichlardan o'tadi. Bu tartibni bilish xatolarni tez topish va to'g'ri arxitektura qurish uchun juda muhim.",
        ],
        keyPoints: [
          '1. Incoming Request',
          '2. Middleware (Global -> Module)',
          '3. Guards (Global -> Controller -> Route)',
          '4. Interceptors (Before — Controllerdan oldin)',
          '5. Pipes (Global -> Controller -> Route -> Param)',
          '6. Controller & Service (Route Handler)',
          '7. Interceptors (After — Javob qaytgandan keyin)',
          '8. Exception Filters (Agar xato yuz bersa)',
          '9. Server Response',
        ],
      },
    ],
    codeExamples: [
      {
        id: 'd21-ex1',
        title: 'Barcha qatlamlar birlashgan Controller namunasi',
        filename: 'src/posts/posts.controller.ts',
        language: 'typescript',
        isSimplified: true,
        simplifiedNote: "Guard, Interceptor, Pipe va Custom Decorator ning bitta endpointda ishlashi.",
        code: `@Controller('posts')
@UseGuards(JwtAuthGuard, RolesGuard)
@UseInterceptors(TransformInterceptor)
export class PostsController {
  @Roles('ADMIN', 'AUTHOR')
  @Delete(':id')
  remove(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUser('id') userId: number,
  ) {
    return { deletedPostId: id, byUser: userId };
  }
}`,
        lineExplanations: [
          {
            lineRange: '2-3-qator',
            codeSnippet: '@UseGuards(...) @UseInterceptors(...)',
            explanation: 'Avval Guardlar ruxsatni tekshiradi, so‘ng Interceptor ishga tushadi.',
          },
          {
            lineRange: '8-9-qator',
            codeSnippet: "@Param('id', ParseIntPipe), @CurrentUser('id')",
            explanation: 'Pipe id ni number ga o‘giradi, Custom Decorator esa joriy foydalanuvchi ID sini oladi.',
          },
        ],
      },
    ],
    realWorldExamples: [
      {
        title: 'Xavfsizlik arxitekturasi tahlili',
        domain: 'Production NestJS',
        description:
          'Agar xato Guard ichida yuz bersa, Pipe va Controller umuman ishlamaydi — so‘rov to‘g‘ridan-to‘g‘ri Exception Filterga tushadi.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Validatsiya yoki Autentifikatsiyani noto‘g‘ri qatlamda yozish',
        whyWrong: 'Masalan, Auth tekshiruvini Pipe da yoki ma’lumot validatsiyasini Middleware da yozish arxitekturani buzadi.',
        solution: 'Auth -> Guard, Ma’lumot tekshiruvi -> Pipe, Javob o‘zgartirish -> Interceptor.',
      },
    ],
    practicalExercises: [
      {
        id: 'd21-p1',
        title: 'Request Lifecycle diagrammasini chizish',
        description: 'So‘rov kirishidan javob chiqishigacha bo‘lgan 9 ta bosqichni misollar bilan chizing.',
        steps: [
          'Middleware -> Guard -> Interceptor(pre) -> Pipe -> Handler -> Interceptor(post) -> Filter.',
        ],
      },
    ],
    homework: {
      title: 'Security Architecture tahlili',
      description: 'E-commerce API uchun xavfsizlik qatlamlarini (Middleware, Guards, Pipes, Filters) qanday joylashtirish rejasini yozing.',
      difficulty: "O'rta",
      requirements: [
        'Rate limiting / Logging -> Middleware.',
        'JWT & Roles -> Guards.',
        'DTO & Param -> Pipes.',
        'Error response -> Exception Filter.',
      ],
      expectedResult: 'To‘liq hujjatlashtirilgan xavfsizlik arxitekturasi.',
      checklist: [
        '20 ta nazariy test topshirildi',
        'Lifecycle tartibi o‘zlashtirildi',
        'Security rejasi yozildi',
      ],
    },
    quiz: [
      {
        id: 'd21-q1',
        question: 'NestJS Request Lifecycle da birinchi bo‘lib qaysi qatlam ishga tushadi?',
        options: ['Guards', 'Pipes', 'Middleware', 'Interceptors'],
        correctIndex: 2,
        explanation: 'Kiruvchi so‘rov avval Middleware lardan o‘tadi.',
      },
      {
        id: 'd21-q2',
        question: 'Guards va Pipes dan qaysi biri oldin ishlaydi?',
        options: ['Pipes', 'Guards', 'Bir vaqtda', 'Tasodifiy'],
        correctIndex: 1,
        explanation: 'Avval Guard ruxsatni tekshiradi, ruxsat bo‘lsa keyin Pipe ma’lumotni tekshiradi.',
      },
      {
        id: 'd21-q3',
        question: 'Interceptor Controllerdan keyin ham ishlay olishiga nima sababchi?',
        options: ['MiddlewareConsumer', 'RxJS Observable (next.handle().pipe)', 'Reflector', 'ArgumentsHost'],
        correctIndex: 1,
        explanation: 'next.handle() Observable qaytargani uchun unga `.pipe()` bilan javobdan keyin ham ishlov beriladi.',
      },
      {
        id: 'd21-q4',
        question: 'ParseBoolPipe ning vazifasi nima?',
        options: [
          '"true"/"false" matnini boolean turiga aylantirish',
          'Sonni string qilish',
          'Parolni tekshirish',
          'Token yaratish',
        ],
        correctIndex: 0,
        explanation: 'ParseBoolPipe query/param dan kelgan boolean qiymatni parse qiladi.',
      },
      {
        id: 'd21-q5',
        question: 'Custom Pipe yozishda qaysi metod majburiy?',
        options: ['canActivate', 'intercept', 'transform', 'catch'],
        correctIndex: 2,
        explanation: 'PipeTransform interfeysi `transform(value, metadata)` metodini talab qiladi.',
      },
      {
        id: 'd21-q6',
        question: 'Guard `false` qaytarsa qanday javob ketadi?',
        options: ['401 Unauthorized', '403 Forbidden', '404 Not Found', '500 Server Error'],
        correctIndex: 1,
        explanation: 'NestJS avtomatik 403 Forbidden qaytaradi.',
      },
      {
        id: 'd21-q7',
        question: 'Reflector nima uchun ishlatiladi?',
        options: [
          'SetMetadata bilan qo‘yilgan metadatani o‘qish uchun',
          'Ma’lumotlar bazasini ulash uchun',
          'Fayl yuklash uchun',
          'CSS yozish uchun',
        ],
        correctIndex: 0,
        explanation: 'Reflector decorator metadatasini runtime da o‘qiydi.',
      },
      {
        id: 'd21-q8',
        question: 'RxJS `map` va `tap` farqi nimada?',
        options: [
          'map qiymatni o‘zgartiradi, tap esa o‘zgartirmasdan yon amal bajaradi',
          'Farqi yo‘q',
          'tap xatolarni ushlaydi',
          'map faqat massivlar uchun',
        ],
        correctIndex: 0,
        explanation: 'map transformatsiya qiladi, tap faqat kuzatadi (masalan logging).',
      },
      {
        id: 'd21-q9',
        question: 'Exception Filter da `@Catch(NotFoundException)` nimani bildiradi?',
        options: [
          'Barcha xatolarni ushlashni',
          'Faqat NotFoundException larni ushlashni',
          'Xatolarni o‘chirishni',
          'Serverni qayta ishga tushirishni',
        ],
        correctIndex: 1,
        explanation: '@Catch ichiga berilgan klasslargina ushlanadi.',
      },
      {
        id: 'd21-q10',
        question: 'ArgumentsHost qayerda ishlatiladi?',
        options: ['Exception Filter ichida', 'Service ichida', 'DTO ichida', 'Module ichida'],
        correctIndex: 0,
        explanation: 'ExceptionFilter.catch(exception, host: ArgumentsHost) da ishlatiladi.',
      },
      {
        id: 'd21-q11',
        question: 'createParamDecorator bilan yaratilgan dekorator qayerda ishlatiladi?',
        options: ['Klass tepasida', 'Controller metodi parametrida', 'Module ichida', 'main.ts da'],
        correctIndex: 1,
        explanation: 'Parametr dekoratorlari `@CurrentUser()` kabi metod parametrlarida qo‘llaniladi.',
      },
      {
        id: 'd21-q12',
        question: 'applyDecorators() nima qiladi?',
        options: [
          'Bir nechta dekoratorni bittaga birlashtiradi',
          'Dekoratorni o‘chiradi',
          'Test yozadi',
          'JWT yaratadi',
        ],
        correctIndex: 0,
        explanation: 'Decorator composition uchun ishlatiladi.',
      },
      {
        id: 'd21-q13',
        question: 'bcrypt.compare(plain, hash) nima qaytaradi?',
        options: ['string', 'Promise<boolean>', 'number', 'JWT'],
        correctIndex: 1,
        explanation: 'Parol mos kelsa true, aks holda false (Promise<boolean>) qaytaradi.',
      },
      {
        id: 'd21-q14',
        question: 'JWT ning Signature qismi nima uchun kerak?',
        options: [
          'Token haqiqiyligini va o‘zgartirilmaganini tekshirish uchun',
          'Foydalanuvchi rasmini saqlash uchun',
          'Parolni ochish uchun',
          'URL ni qisqartirish uchun',
        ],
        correctIndex: 0,
        explanation: 'Signature maxfiy kalit bilan imzolanadi va token soxtalashtirilmaganini tasdiqlaydi.',
      },
      {
        id: 'd21-q15',
        question: 'Access Token muddati odatda qanday bo‘ladi?',
        options: ['10 yil', 'Qisqa (masalan, 15 daqiqa - 1 soat)', '1 millisekund', 'Cheksiz'],
        correctIndex: 1,
        explanation: 'Xavfsizlik uchun Access Token qisqa umrli qilinadi.',
      },
      {
        id: 'd21-q16',
        question: 'Authentication va Authorization farqi nimada?',
        options: [
          'Auth — kimligini aniqlash, Authz — huquqini tekshirish',
          'Ikkalasi bir xil',
          'Auth faqat adminlar uchun',
          'Authz parolni xeshlaydi',
        ],
        correctIndex: 0,
        explanation: 'Avval Authentication (login), keyin Authorization (role/permission) bajariladi.',
      },
      {
        id: 'd21-q17',
        question: 'Controller metodidan oldin Interceptor ning qaysi qismi ishlaydi?',
        options: ['next.handle() dan oldingi qism', 'pipe(map) ichi', 'Exception Filter', 'Hech qaysi'],
        correctIndex: 0,
        explanation: 'intercept() metodida `return next.handle()` chaqirilguncha bo‘lgan kod handlerdan oldin bajariladi.',
      },
      {
        id: 'd21-q18',
        question: 'Pipe lar qayerlarda ulanishi mumkin?',
        options: [
          'Global, Controller, Route va Parametr darajasida',
          'Faqat Global darajada',
          'Faqat main.ts da',
          'Faqat Service ichida',
        ],
        correctIndex: 0,
        explanation: 'Pipe larni barcha 4 darajada ulash mumkin.',
      },
      {
        id: 'd21-q19',
        question: 'Middleware dan keyin navbatdagi bosqich qaysi?',
        options: ['Pipes', 'Guards', 'Controller', 'Exception Filter'],
        correctIndex: 1,
        explanation: 'Middleware -> Guards -> Interceptors (pre) -> Pipes -> Handler.',
      },
      {
        id: 'd21-q20',
        question: 'JWT tokenni mijoz serverga qayerda yuborishi standart hisoblanadi?',
        options: ['URL query da', 'Authorization: Bearer <token> headerida', 'GET body da', 'Cookie nomida ochiq'],
        correctIndex: 1,
        explanation: 'Bearer authentication headeri eng keng tarqalgan standartdir.',
      },
    ],
    summary: [
      '3-hafta muvaffaqiyatli yakunlandi!',
      'Siz NestJS ning barcha ilg‘or qatlamlari va Request Lifecycle ni to‘liq tushundingiz.',
      '4-haftada PostgreSQL, Prisma ORM, Testing, Docker va Yakuniy Loyiha sizni kutmoqda!',
    ],
  },
];
