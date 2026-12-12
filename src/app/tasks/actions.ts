"use server";

import { revalidatePath } from "next/cache";
import { getPrisma } from "@/lib/db";
import { createTaskSchema, type TaskActionState } from "@/lib/validations/task";

export async function createTask(
  _previousState: TaskActionState,
  formData: FormData,
): Promise<TaskActionState> {
  const parsed = createTaskSchema.safeParse({ title: formData.get("title") });

  if (!parsed.success) {
    return {
      status: "error",
      message: parsed.error.issues[0]?.message ?? "بيانات غير صالحة",
    };
  }

  try {
    await getPrisma().task.create({ data: { title: parsed.data.title } });
  } catch (error) {
    console.error("فشل إنشاء المهمة:", error);
    return {
      status: "error",
      message: "تعذّر الاتصال بقاعدة البيانات. تأكد من ضبط DATABASE_URL ثم نفّذ الترحيلات.",
    };
  }

  revalidatePath("/tasks");

  return { status: "success", message: "أُضيفت المهمة بنجاح." };
}
