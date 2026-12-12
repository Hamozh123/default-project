import Link from "next/link";

const navItems = [
  { href: "/", label: "الرئيسية" },
  { href: "/tasks", label: "المهام" },
  { href: "/about", label: "حول المشروع" },
] as const;

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-5xl items-center justify-between gap-4 px-6">
        <Link href="/" className="flex shrink-0 items-center gap-2 font-semibold">
          <span className="grid size-8 place-items-center rounded-lg bg-foreground text-sm text-background">
            م
          </span>
          <span>مشروعي</span>
        </Link>

        <nav aria-label="التنقل الرئيسي" className="flex items-center gap-1 text-sm">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <a
          href="https://nextjs.org/docs"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden text-sm text-muted-foreground transition-colors hover:text-foreground sm:inline"
        >
          الوثائق ↗
        </a>
      </div>
    </header>
  );
}
