import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";
import { getPrisma } from "@/lib/db";
import { cn } from "@/lib/utils";
import { TaskForm } from "./task-form";

export const metadata: Metadata = {
  title: "المهام",
  description: "مثال عملي على قراءة وكتابة البيانات باستخدام Prisma وPostgreSQL.",
  openGraph: {
    title: "المهام | مشروعي",
    description: "مثال عملي على قراءة وكتابة البيانات باستخدام Prisma وPostgreSQL.",
  },
};

const dateFormatter = new Intl.DateTimeFormat("ar", {
  dateStyle: "medium",
  timeStyle: "short",
});

export default function TasksPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-6 py-16">
      <div className="max-w-2xl">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">المهام</h1>
        <p className="mt-3 leading-7 text-muted-foreground">
          مثال عملي متكامل: تُحفظ المهام في PostgreSQL عبر Prisma، وتُعرض من الخادم — مع تحقق من
          المدخلات قبل الكتابة.
        </p>
      </div>

      <div className="mt-8">
        <TaskForm />
      </div>

      <div className="mt-10">
        <Suspense fallback={<p className="text-sm text-muted-foreground">جارٍ تحميل المهام…</p>}>
          <TaskList />
        </Suspense>
      </div>
    </div>
  );
}

type TaskItem = {
  id: string;
  title: string;
  done: boolean;
  createdAt: Date;
};

async function loadTasks(): Promise<TaskItem[] | null> {
  try {
    return await getPrisma().task.findMany({
      orderBy: { createdAt: "desc" },
      take: 50,
    });
  } catch (error) {
    console.error("فشل جلب المهام:", error);
    return null;
  }
}

async function TaskList() {
  await connection();

  const tasks = await loadTasks();

  if (tasks === null) {
    return (
      <div className="rounded-xl border border-dashed border-border bg-card p-6 text-sm leading-7 text-muted-foreground">
        <p className="font-medium text-foreground">قاعدة البيانات غير متصلة</p>
        <p className="mt-1">
          أضف رابط قاعدة البيانات إلى <code className="font-mono">DATABASE_URL</code> في ملف{" "}
          <code className="font-mono">.env</code> ثم نفّذ{" "}
          <code className="font-mono">npm run db:migrate</code>.
        </p>
      </div>
    );
  }

  if (tasks.length === 0) {
    return (
      <p className="rounded-xl border border-dashed border-border p-6 text-sm text-muted-foreground">
        لا توجد مهام بعد. أضف أول مهمة من الأعلى.
      </p>
    );
  }

  return (
    <ul className="space-y-3">
      {tasks.map((task) => (
        <li
          key={task.id}
          className="flex items-start justify-between gap-4 rounded-xl border border-border bg-card p-4"
        >
          <div className="min-w-0">
            <p className="font-medium break-words">{task.title}</p>
            <p className="mt-1 text-xs text-muted-foreground">
              {dateFormatter.format(task.createdAt)}
            </p>
          </div>
          <span
            className={cn(
              "shrink-0 rounded-full px-2.5 py-1 text-xs font-medium",
              task.done
                ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                : "bg-amber-500/10 text-amber-600 dark:text-amber-400",
            )}
          >
            {task.done ? "منجزة" : "قيد التنفيذ"}
          </span>
        </li>
      ))}
    </ul>
  );
}
