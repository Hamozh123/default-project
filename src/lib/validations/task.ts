import { z } from "zod";

export const createTaskSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, "عنوان المهمة مطلوب")
    .max(200, "عنوان المهمة يجب ألا يتجاوز 200 حرف"),
});

export type CreateTaskInput = z.infer<typeof createTaskSchema>;

export type TaskActionState = {
  status: "idle" | "success" | "error";
  message?: string;
};
