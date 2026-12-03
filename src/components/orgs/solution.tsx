import { Reveal } from "@/components/site/reveal";
import { agenda } from "@/lib/orgs";

const differences = [
  {
    title: "Not a general AI workshop",
    body: "We don't spend 90 minutes on chatbots and prompt tips. Everyone builds and publishes a real app.",
  },
  {
    title: "Built around your audience",
    body: "Examples come from your participants' field — entrepreneurs, research, retail, public sector.",
  },
  {
    title: "Lovable as the main tool",
    body: "Lovable turns plain-language descriptions into working web apps with a database and a live link. No setup, no code.",
  },
];

export function Solution() {
  return (
    <section
      id="workshop"
      className="border-t border-border/60 bg-card/30 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.35em] text-primary">
            The workshop
          </p>
          <h2 className="mt-4 max-w-3xl text-3xl font-semibold uppercase leading-tight tracking-tight sm:text-5xl">
            90 minutes. Everyone ships something real.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-12 lg:grid-cols-[1fr_1.2fr]">
          <Reveal stagger className="space-y-6">
            {differences.map((d) => (
              <div key={d.title} className="border border-border bg-card p-6">
                <h3 className="text-sm font-semibold uppercase tracking-wider">
                  {d.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">{d.body}</p>
              </div>
            ))}
          </Reveal>

          <Reveal>
            <ol className="relative border-l border-border">
              {agenda.map((a) => (
                <li key={a.time} className="relative pb-10 pl-8 last:pb-0">
                  <span
                    aria-hidden
                    className="absolute -left-[5px] top-1.5 size-2.5 bg-primary"
                  />
                  <span className="text-xs uppercase tracking-widest text-primary">
                    {a.time}
                  </span>
                  <h3 className="mt-1 text-lg font-semibold uppercase tracking-tight">
                    {a.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">{a.body}</p>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
