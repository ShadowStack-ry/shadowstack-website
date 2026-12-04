import { Reveal } from "@/components/site/reveal";
import type { SegmentPage } from "@/sanity/lib/queries";

export function LandingWorkshop({ page }: { page: SegmentPage }) {
  const { title, steps = [] } = page.workshop;
  return (
    <section id="workshop" className="border-t border-border/60 bg-card/30 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <h2 className="max-w-3xl text-3xl font-semibold uppercase leading-tight tracking-tight sm:text-5xl">
            {title}
          </h2>
        </Reveal>
        <Reveal stagger className="mt-14 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => (
            <div key={s._key} className="bg-background p-6">
              <div className="text-sm text-primary">{s.time}</div>
              <h3 className="mt-2 text-lg font-semibold uppercase tracking-tight">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.body}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
