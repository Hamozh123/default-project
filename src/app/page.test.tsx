import { render, screen } from "@testing-library/react";
import type { ComponentProps } from "react";
import { describe, expect, it, vi } from "vitest";
import Home from "./page";

vi.mock("next/link", () => ({
  default: function MockLink({ children, href, ...props }: ComponentProps<"a"> & { href: string }) {
    return (
      <a href={href} {...props}>
        {children}
      </a>
    );
  },
}));

describe("الصفحة الرئيسية", () => {
  it("تعرض عنواناً رئيسياً واحداً", () => {
    render(<Home />);
    expect(screen.getByRole("heading", { level: 1 })).toBeInTheDocument();
  });

  it("تعرض أقسام المميزات والخطوات التالية", () => {
    render(<Home />);
    expect(screen.getByRole("heading", { name: "أدوات جاهزة للإنتاج" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "خطواتك التالية" })).toBeInTheDocument();
  });
});
