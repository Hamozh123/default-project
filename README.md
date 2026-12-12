# مشروعي — قالب Next.js احترافي

قالب جاهز للإنتاج مبني على **Next.js 16** و**TypeScript**، بواجهة عربية تدعم RTL، وقاعدة بيانات PostgreSQL عبر Prisma.

> **النسخة المنشورة:** <https://default-project-omega-nine.vercel.app>
>
> **المستودع:** <https://github.com/Hamozh123/default-project>

## المزايا

- ⚡ **Next.js 16** (App Router + Turbopack) مع مكوّنات الخادم افتراضياً.
- 🔒 **TypeScript** بإعدادات صارمة (`strict` + فحوصات إضافية).
- 🎨 **Tailwind CSS 4** مع وضع ليلي تلقائي ودعم RTL.
- ✅ **ESLint + Prettier** (مع ترتيب أصناف Tailwind تلقائياً).
- 🧪 **Vitest + React Testing Library** لاختبارات الوحدة.
- 🪝 **Husky + lint-staged** لفحص الكود قبل كل كوميت.
- 🗄️ **Prisma 7 + PostgreSQL** مع نموذج `Task` جاهز وترحيلات.
- 🔍 **Zod** للتحقق من المدخلات قبل الوصول لقاعدة البيانات.

## المتطلبات

- Node.js **24 أو أحدث**
- Git
- قاعدة بيانات PostgreSQL (نستخدم [Neon](https://neon.tech) المجانية)

## التشغيل السريع

```bash
npm install
cp .env.example .env   # على Windows: copy .env.example .env
npm run dev
```

افتح [http://localhost:3000](http://localhost:3000).

> ملاحظة: صفحة `/tasks` تحتاج قاعدة بيانات متصلة. بدونها ستظهر رسالة توضيحية بدل المهام.

## إعداد قاعدة البيانات (Neon)

1. أنشئ حساباً على [neon.tech](https://neon.tech) ثم مشروعاً جديداً.
2. من لوحة المشروع انسخ رابطين: **Pooled connection** و**Direct connection**.
3. ضعهما في ملف `.env`:

```env
# يستخدمه التطبيق وقت التشغيل (Pooled)
DATABASE_URL="postgresql://USER:PASSWORD@HOST-pooler.REGION.aws.neon.tech/DBNAME?sslmode=require"

# تستخدمه أوامر Prisma للترحيل (Direct)
DIRECT_URL="postgresql://USER:PASSWORD@HOST.REGION.aws.neon.tech/DBNAME?sslmode=require"
```

4. طبّق مخطط قاعدة البيانات:

```bash
npm run db:migrate
```

5. شغّل المشروع وجرّب إضافة مهمة من `/tasks`.

## الأوامر

| الأمر                  | الوصف                           |
| ---------------------- | ------------------------------- |
| `npm run dev`          | تشغيل خادم التطوير              |
| `npm run build`        | توليد Prisma ثم بناء الإنتاج    |
| `npm run start`        | تشغيل نسخة الإنتاج              |
| `npm run lint`         | فحص الكود بـ ESLint             |
| `npm run lint:fix`     | إصلاح مشاكل ESLint تلقائياً      |
| `npm run typecheck`    | فحص أنواع TypeScript            |
| `npm run format`       | تنسيق كل الملفات بـ Prettier    |
| `npm run format:check` | التحقق من التنسيق دون تعديل     |
| `npm run test`         | تشغيل الاختبارات (وضع المراقبة) |
| `npm run test:run`     | تشغيل الاختبارات مرة واحدة      |
| `npm run db:migrate`   | إنشاء وتطبيق ترحيل جديد         |
| `npm run db:deploy`    | تطبيق الترحيلات في الإنتاج      |
| `npm run db:studio`    | فتح Prisma Studio               |
| `npm run db:generate`  | توليد Prisma Client             |

## بنية المشروع

```text
src/
├── app/                  # الصفحات والمسارات
│   ├── layout.tsx        # التخطيط العام (RTL + الخط العربي)
│   ├── page.tsx          # الصفحة الرئيسية
│   ├── about/            # صفحة عن المشروع
│   └── tasks/            # مثال CRUD مع Server Actions
├── components/           # مكوّنات مشتركة (Header / Footer)
├── lib/
│   ├── db.ts             # عميل Prisma (Singleton)
│   ├── utils.ts          # cn() لدمج أصناف Tailwind
│   └── validations/      # مخططات Zod
└── generated/prisma/     # عميل Prisma المولّد (غير مرفوع للمستودع)
prisma/
├── schema.prisma         # مخطط قاعدة البيانات
└── migrations/           # الترحيلات
```

## النشر على Vercel

1. ارفع المشروع إلى GitHub:

```bash
git init
git add .
git commit -m "chore: initial project setup"
git branch -M main
git remote add origin https://github.com/USERNAME/REPO.git
git push -u origin main
```

2. استورد المستودع من [vercel.com/new](https://vercel.com/new).
3. أضف متغيري البيئة `DATABASE_URL` (Pooled) و`DIRECT_URL` (Direct) في إعدادات المشروع على Vercel.
4. تأكد من تطبيق الترحيلات على قاعدة الإنتاج (نفّذها محلياً مع `DIRECT_URL` للإنتاج):

```bash
npm run db:deploy
```

5. اضغط **Deploy**. سيُنشئ Vercel رابطاً عاماً للتطبيق.

> ينفّذ Vercel أمر `npm run build` تلقائياً، وهو يولّد Prisma Client قبل البناء.

## ملاحظات

- لا ترفع ملف `.env` — استخدم `.env.example` كمرجع.
- مجلد `src/generated` يُولّد تلقائياً ولا يُرفع للمستودع.
- عند تعديل `prisma/schema.prisma` نفّذ `npm run db:migrate` محلياً ثم `npm run db:deploy` على قاعدة الإنتاج.
