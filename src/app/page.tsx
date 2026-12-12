import Link from "next/link";

const features = [
  {
    icon: "TS",
    title: "TypeScript",
    description: "أنواع آمنة تقلّل الأخطاء وتسهّل إعادة هيكلة الكود بثقة.",
  },
  {
    icon: "TW",
    title: "Tailwind CSS",
    description: "تصميم سريع ومتناسق، مع دعم الوضع الليلي والاتجاه من اليمين لليسار.",
  },
  {
    icon: "ES",
    title: "ESLint + Prettier",
    description: "كود نظيف وموحّد يُفحص ويُنسّق تلقائياً قبل كل كوميت.",
  },
  {
    icon: "VT",
    title: "Vitest",
    description: "اختبارات وحدة سريعة مع React Testing Library.",
  },
  {
    icon: "GH",
    title: "Husky + lint-staged",
    description: "Git Hooks تمنع رفع كود غير منسّق أو فيه أخطاء.",
  },
  {
    icon: "DB",
    title: "Prisma + PostgreSQL",
    description: "طبقة بيانات آمنة الأنواع مع ترحيلات جاهزة للنشر.",
  },
] as const;

const commands = ["npm install", "npm run dev", "npm run test:run", "npm run build"] as const;

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-border bg-gradient-to-b from-muted/60 to-transparent">
        <div className="mx-auto flex w-full max-w-5xl flex-col items-center px-6 py-24 text-center sm:py-32">
          <span className="rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
            Next.js 16 · TypeScript · Tailwind CSS · Prisma
          </span>

          <h1 className="mt-6 max-w-3xl text-4xl leading-tight font-bold tracking-tight text-balance sm:text-5xl">
            بداية احترافية لمشروعك القادم
          </h1>

          <p className="mt-5 max-w-2xl text-lg leading-8 text-pretty text-muted-foreground">
            مشروع جاهز بأفضل الممارسات: بنية منظمة، أنواع آمنة، تنسيق تلقائي، اختبارات، قاعدة
            بيانات، وGit Hooks — كل ما تحتاجه لتبدأ بثقة.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/tasks"
              className="inline-flex h-11 items-center rounded-lg bg-foreground px-6 text-sm font-medium text-background transition-colors hover:bg-foreground/90"
            >
              جرّب قاعدة البيانات
            </Link>
            <Link
              href="/about"
              className="inline-flex h-11 items-center rounded-lg border border-border bg-card px-6 text-sm font-medium transition-colors hover:bg-muted"
            >
              استكشف الهيكل
            </Link>
          </div>
        </div>
      </section>

      <section id="features" className="mx-auto w-full max-w-5xl px-6 py-20">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">أدوات جاهزة للإنتاج</h2>
          <p className="mt-3 text-muted-foreground">
            كل أداة مختارة لتوفير وقتك ورفع جودة الكود من اليوم الأول.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <article
              key={feature.title}
              className="rounded-xl border border-border bg-card p-5 transition-colors hover:border-foreground/20"
            >
              <span className="grid size-10 place-items-center rounded-lg bg-muted font-mono text-xs font-semibold text-foreground">
                {feature.icon}
              </span>
              <h3 className="mt-4 font-semibold">{feature.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{feature.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="next-steps" className="mx-auto w-full max-w-5xl px-6 pb-24">
        <div className="rounded-2xl border border-border bg-card p-6 sm:p-8">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">خطواتك التالية</h2>
          <p className="mt-3 text-muted-foreground">
            شغّل المشروع محلياً، ثم أضف رابط قاعدة بياناتك وطبّق الترحيلات.
          </p>

          <pre
            dir="ltr"
            className="mt-6 overflow-x-auto rounded-xl bg-muted p-5 text-left font-mono text-sm leading-7"
          >
            <code>{commands.join("\n")}</code>
          </pre>

          <p className="mt-4 text-sm leading-7 text-muted-foreground">
            لتفعيل قاعدة البيانات: انسخ <code className="font-mono">.env.example</code> إلى{" "}
            <code className="font-mono">.env</code>، ضع رابط PostgreSQL، ثم نفّذ{" "}
            <code className="font-mono">npm run db:migrate</code>.
          </p>
        </div>
      </section>
    </>
  );
}
