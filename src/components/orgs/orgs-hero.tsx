import { ArrowRight, CalendarDays, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PricingCard } from "@/components/orgs/pricing-card";

export function OrgsHero() {
  return (
    <section id="top" className="relative overflow-hidden pb-24 pt-32 sm:pt-40">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute left-[15%] top-[30%] h-[460px] w-[720px] max-w-[95vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/15 blur-[130px]" />
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(var(--foreground) 1px, transparent 1px), linear-gradient(90deg, var(--foreground) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
            maskImage:
              "radial-gradient(ellipse at 30% 40%, black 20%, transparent 70%)",
          }}
        />
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <p className="inline-flex items-center gap-2 border border-border bg-card/60 px-3 py-1.5 text-xs uppercase tracking-[0.25em] text-muted-foreground">
            <span className="inline-block size-1.5 bg-primary" aria-hidden />
            Hands-on workshops with Lovable
          </p>

          <h1 className="mt-6 text-balance text-4xl font-semibold uppercase leading-[1.04] tracking-tight sm:text-6xl">
            Vibe coding workshops for{" "}
            <span className="text-primary">non-technical professionals</span>
          </h1>

          <p className="mt-6 max-w-xl text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base">
            ShadowStack hosts a 90-minute vibe coding workshop tailored to your
            audience — non-technical founders and entrepreneurs, researchers and
            students, or office staff. Your people leave with a live website,
            MVP or internal tool they built themselves.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <a href="#availability">
                <CalendarDays />
                See availability
              </a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href="#book-call">
                <Phone />
                Book a call
              </a>
            </Button>
          </div>

          <dl className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-border pt-6">
            {[
              ["90 min", "per workshop"],
              ["10–20", "participants"],
              ["EN / FI", "language"],
            ].map(([v, l]) => (
              <div key={l}>
                <dt className="text-xl font-semibold text-foreground sm:text-2xl">
                  {v}
                </dt>
                <dd className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">
                  {l}
                </dd>
              </div>
            ))}
          </dl>

          <a
            href="#workshop"
            className="mt-8 inline-flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground transition-colors hover:text-primary"
          >
            How the 90 minutes work <ArrowRight className="size-3.5" />
          </a>
        </div>

        <PricingCard />
      </div>
    </section>
  );
}
