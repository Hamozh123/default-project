import { describe, expect, it } from "vitest";
import { cn } from "./utils";

describe("cn", () => {
  it("يدمج الأصناف الشرطية ويتجاهل القيم الفارغة", () => {
    expect(cn("px-2", false && "hidden", undefined, "py-1")).toBe("px-2 py-1");
  });

  it("يحل تعارض أصناف Tailwind لصالح الصنف الأخير", () => {
    expect(cn("p-2", "p-4")).toBe("p-4");
  });
});
