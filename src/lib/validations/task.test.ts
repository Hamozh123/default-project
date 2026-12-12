import { describe, expect, it } from "vitest";
import { createTaskSchema } from "./task";

describe("createTaskSchema", () => {
  it("يقبل عنواناً صالحاً ويحذف الفراغات الزائدة", () => {
    expect(createTaskSchema.parse({ title: "  مهمة جديدة  " }).title).toBe("مهمة جديدة");
  });

  it("يرفض العنوان الفارغ", () => {
    expect(createTaskSchema.safeParse({ title: "   " }).success).toBe(false);
  });

  it("يرفض العناوين الأطول من 200 حرف", () => {
    expect(createTaskSchema.safeParse({ title: "أ".repeat(201) }).success).toBe(false);
  });
});
