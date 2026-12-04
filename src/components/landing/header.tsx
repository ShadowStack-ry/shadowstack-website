import { Button } from "@/components/ui/button";
import { Logo } from "@/components/landing/logo";
import type { SegmentLanguage, SegmentPage } from "@/sanity/lib/queries";

export function LandingHeader({
  nav,
  hasFaq,
  languages,
}: {
  nav: SegmentPage["navigation"];
  hasFaq: boolean;
  // Other language versions of this page, for the language switch.
  languages: { language: SegmentLanguage; href: string }[];
}) {
  const links = [
    { label: nav.whyLabel, href: "#why" },
    { label: nav.workshopLabel, href: "#workshop" },
    ...(hasFaq && nav.faqLabel ? [{ label: nav.faqLabel, href: "#faq" }] : []),
    { label: nav.bookLabel, href: "#book" },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/60 bg-background/70 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-6">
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
        <div className="flex items-center gap-5">
          {languages.map((l) => (
            <a
              key={l.language}
              href={l.href}
              hrefLang={l.language}
              lang={l.language}
              className="text-sm uppercase tracking-widest text-muted-foreground transition-colors hover:text-foreground"
            >
              {l.language}
            </a>
          ))}
          <Button asChild size="sm">
            <a href="#book">
              {/* The short label keeps logo, language switch and button on one line on phones. */}
              <span className="sm:hidden">{nav.bookLabel}</span>
              <span className="hidden sm:inline">{nav.ctaLabel}</span>
            </a>
          </Button>
        </div>
      </div>
    </header>
  );
}
