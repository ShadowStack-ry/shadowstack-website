import { Reveal } from "@/components/site/reveal";
import { quotes, references, stats } from "@/lib/orgs";

export function References() {
  return (
    <section id="references" className="border-t border-border/60 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.35em] text-primary">
            References
          </p>
          <h2 className="mt-4 max-w-3xl text-3xl font-semibold uppercase leading-tight tracking-tight sm:text-5xl">
            We&apos;ve done this before
          </h2>
        </Reveal>

        <Reveal stagger className="mt-12 grid gap-px border border-border bg-border sm:grid-cols-3">
          {stats.map((s) => (
            <div key={s.label} className="bg-background p-8">
              <div className="text-4xl font-semibold text-primary">{s.value}</div>
              <div className="mt-2 text-xs uppercase tracking-widest text-muted-foreground">
                {s.label}
              </div>
            </div>
          ))}
        </Reveal>

        <div className="mt-14 grid gap-12 lg:grid-cols-2">
          <Reveal>
            <h3 className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
              Who we&apos;ve worked with
            </h3>
            <ul className="mt-6 divide-y divide-border border-y border-border">
              {references.map((r) => (
                <li key={r.client} className="grid grid-cols-[1fr_auto] gap-4 py-5">
                  <div>
                    <div className="text-sm font-semibold uppercase tracking-wide">
                      {r.client}
                    </div>
                    <p className="mt-1 text-sm text-muted-foreground">{r.what}</p>
                  </div>
                  <span className="text-xs text-muted-foreground">{r.when}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal stagger className="grid gap-4 sm:grid-cols-2">
            {quotes.map((q) => (
              <figure key={q.by} className="flex flex-col justify-between border border-border bg-card p-6">
                <blockquote className="text-sm leading-relaxed">
                  <span className="mr-1 text-primary">&ldquo;</span>
                  {q.quote}
                  <span className="ml-0.5 text-primary">&rdquo;</span>
                </blockquote>
                <figcaption className="mt-5 text-xs uppercase tracking-widest text-muted-foreground">
                  {q.by} · workshop participant
                </figcaption>
              </figure>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
