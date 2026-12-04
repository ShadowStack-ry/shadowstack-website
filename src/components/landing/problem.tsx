import { Reveal } from "@/components/site/reveal";
import type { SegmentPage } from "@/sanity/lib/queries";

export function LandingProblem({ page }: { page: SegmentPage }) {
  const { title, items = [] } = page.problem;
  return (
    <section id="why" className="border-t border-border/60 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <h2 className="max-w-3xl text-3xl font-semibold uppercase leading-tight tracking-tight sm:text-5xl">
            {title}
          </h2>
        </Reveal>
        <Reveal
          stagger
          className={`mt-14 grid gap-px border border-border bg-border ${items.length === 3 ? "md:grid-cols-3" : "sm:grid-cols-2"}`}
        >
          {items.map((u) => (
            <article key={u._key} className="flex flex-col bg-background p-8">
              <h3 className="text-xl font-semibold uppercase tracking-tight">{u.title}</h3>
              <p className="mt-3 text-sm text-muted-foreground">{u.body}</p>
              <p className="mt-6 border-l-2 border-primary pl-4 text-sm">
                {u.example}
              </p>
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
