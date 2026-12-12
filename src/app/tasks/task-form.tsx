"use client";

import { useActionState } from "react";
import { cn } from "@/lib/utils";
import type { TaskActionState } from "@/lib/validations/task";
import { createTask } from "./actions";

const initialState: TaskActionState = { status: "idle" };

export function TaskForm() {
  const [state, formAction, pending] = useActionState(createTask, initialState);

  return (
    <form action={formAction} className="flex flex-col gap-3">
      <div className="flex flex-col gap-2 sm:flex-row">
        <label htmlFor="task-title" className="sr-only">
          عنوان المهمة
        </label>
        <input
          id="task-title"
          name="title"
          required
          maxLength={200}
          autoComplete="off"
          placeholder="اكتب مهمة جديدة…"
          className="h-11 flex-1 rounded-lg border border-border bg-card px-4 text-sm outline-none focus-visible:ring-2 focus-visible:ring-foreground/20"
        />
        <button
          type="submit"
          disabled={pending}
          className="h-11 shrink-0 rounded-lg bg-foreground px-5 text-sm font-medium text-background transition-colors hover:bg-foreground/90 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {pending ? "جارٍ الإضافة…" : "إضافة مهمة"}
        </button>
      </div>

      {state.message ? (
        <p
          role="alert"
          className={cn(
            "text-sm",
            state.status === "error"
              ? "text-red-600 dark:text-red-400"
              : "text-emerald-600 dark:text-emerald-400",
          )}
        >
          {state.message}
        </p>
      ) : null}
    </form>
  );
}
