import { Button } from "@/components/ui/button";
import { Logo } from "@/components/landing/logo";

const links = [
  { label: "Why", href: "#why" },
  { label: "Workshop", href: "#workshop" },
  { label: "Book", href: "#book" },
];

export function LandingHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/60 bg-background/70 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a href="#top" aria-label="ShadowStack">
          <Logo priority />
        </a>
        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm uppercase tracking-widest text-muted-foreground transition-colors hover:text-foreground"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <Button asChild size="sm">
          <a href="#book">Book a workshop</a>
        </Button>
      </div>
    </header>
  );
}
