import { Button } from "@/components/ui/button";
import { PricingCard } from "@/components/landing/pricing-card";
import { segmentPath } from "@/lib/landing/paths";
import { HostsByline } from "@/components/landing/hosts";
import type { SegmentPage } from "@/sanity/lib/queries";

// The header shows its own booking button only once this one is scrolled away.
export const HERO_CTA_ID = "hero-cta";

export function LandingHero({ page }: { page: SegmentPage }) {
  return (
    <section id="top" className="relative overflow-hidden pb-24 pt-32 sm:pt-40">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-[15%] top-[30%] h-[460px] w-[720px] max-w-[95vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/15 blur-[130px]" />
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(var(--foreground) 1px, transparent 1px), linear-gradient(90deg, var(--foreground) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
            maskImage: "radial-gradient(ellipse at 30% 40%, black 20%, transparent 70%)",
          }}
        />
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <h1 className="text-balance text-3xl font-semibold uppercase leading-[1.05] tracking-tight sm:text-5xl">
            {page.hero.title}
          </h1>
          <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            {page.hero.subtitle}
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <a id={HERO_CTA_ID} href="#book">
                {page.hero.ctaLabel}
              </a>
            </Button>
          </div>
        </div>
        <PricingCard
          pricing={page.pricing}
          language={page.language}
          segment={page.segment}
          pagePath={segmentPath(page.language, page.slug)}
          footer={<HostsByline page={page} />}
        />
      </div>
    </section>
  );
}
