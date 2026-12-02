import { Reveal } from "@/components/site/reveal";
import { useCases } from "@/lib/orgs";

export function Problem() {
  return (
    <section id="problem" className="border-t border-border/60 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.35em] text-primary">
            The problem
          </p>
          <h2 className="mt-4 max-w-3xl text-3xl font-semibold uppercase leading-tight tracking-tight sm:text-5xl">
            Your people have ideas. They&apos;re waiting on a developer.
          </h2>
          <p className="mt-6 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            A website, a first product, a tool for the team. Most of these never
            get built — or wait months in someone else&apos;s queue. With
            Lovable, a non-technical person can build them in an afternoon. They
            just need someone to show them how.
          </p>
        </Reveal>

        <Reveal stagger className="mt-14 grid gap-px border border-border bg-border sm:grid-cols-2">
          {useCases.map((u, i) => (
            <article key={u.who} className="flex flex-col bg-background p-8">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
                  {u.who}
                </span>
                <span className="text-xs text-primary">0{i + 1}</span>
              </div>
              <h3 className="mt-5 text-xl font-semibold uppercase tracking-tight">
                {u.builds}
              </h3>
              <p className="mt-3 text-sm text-muted-foreground">{u.pain}</p>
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
