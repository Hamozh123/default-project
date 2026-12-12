import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "حول المشروع",
  description: "بنية المشروع، الأدوات المستخدمة، وأفضل الممارسات المطبقة.",
  openGraph: {
    title: "حول المشروع | مشروعي",
    description: "بنية المشروع، الأدوات المستخدمة، وأفضل الممارسات المطبقة.",
  },
};

const structure = [
  { path: "src/app", description: "الصفحات والمسارات (App Router) والتخطيط العام" },
  { path: "src/components", description: "مكوّنات واجهة قابلة لإعادة الاستخدام" },
  { path: "src/lib", description: "الدوال المساعدة، عميل قاعدة البيانات، والتحقق من المدخلات" },
  { path: "prisma", description: "مخطط قاعدة البيانات والترحيلات" },
  { path: "vitest.config.mts", description: "إعدادات اختبارات الوحدة" },
  { path: "eslint.config.mjs", description: "قواعد جودة الكود" },
] as const;

const practices = [
  "بنية معيارية: صفحة لكل مسار، ومكوّنات مشتركة منفصلة.",
  "مكوّنات خادم افتراضياً، و«use client» فقط عند الحاجة للتفاعل.",
  "تحقق من المدخلات بـ Zod قبل الوصول لقاعدة البيانات.",
  "متغيرات البيئة لا تُرفع للمستودع؛ استخدم .env.example كمرجع.",
  "فحص واختبار وتنسيق تلقائي قبل أي كوميت.",
  "أنواع صارمة في TypeScript لمنع الأخطاء مبكراً.",
] as const;

export default function AboutPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-6 py-16">
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">عن هذا المشروع</h1>
      <p className="mt-4 text-lg leading-8 text-muted-foreground">
        قالب عملي لبناء تطبيق ويب حديث: واجهة عربية تدعم RTL، بيانات محفوظة في PostgreSQL عبر
        Prisma، وأدوات جودة تعمل تلقائياً.
      </p>

      <section className="mt-12">
        <h2 className="text-xl font-semibold">بنية المجلدات</h2>
        <ul className="mt-4 space-y-3">
          {structure.map((item) => (
            <li
              key={item.path}
              className="flex flex-col gap-1 rounded-lg border border-border bg-card p-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <code className="font-mono text-sm">{item.path}</code>
              <span className="text-sm text-muted-foreground">{item.description}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12">
        <h2 className="text-xl font-semibold">أفضل الممارسات المطبقة</h2>
        <ul className="mt-4 list-disc space-y-2 pe-5 leading-7 text-muted-foreground">
          {practices.map((practice) => (
            <li key={practice}>{practice}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}
