import { CircleCheck, CircleOff } from "lucide-react";
import { Reveal } from "@/components/site/reveal";
import type { SegmentLanguage, SegmentPage } from "@/sanity/lib/queries";

// Card labels, used until they're set on the page in Sanity.
const LABELS: Record<SegmentLanguage, { example: string; problem: string; solution: string }> = {
  en: { example: "Example", problem: "Problem now", solution: "With vibe coding" },
  fi: { example: "Esimerkki", problem: "Ongelma nyt", solution: "Vibe codingilla" },
};

export function LandingProblem({ page }: { page: SegmentPage }) {
  const { title, items = [] } = page.problem;
  const labels = {
    example: page.problem.exampleLabel ?? LABELS[page.language].example,
    problem: page.problem.problemLabel ?? LABELS[page.language].problem,
    solution: page.problem.solutionLabel ?? LABELS[page.language].solution,
  };

  return (
    <section id="why" className="border-t border-border/60 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <h2 className="max-w-3xl text-2xl font-semibold uppercase leading-tight tracking-tight sm:text-4xl">
            {title}
          </h2>
        </Reveal>
        <Reveal
          stagger
          className={`mt-14 grid gap-px border border-border bg-border ${items.length === 3 ? "md:grid-cols-3" : "sm:grid-cols-2"}`}
        >
          {items.map((u, i) => (
            // Subgrid: the label, title, problem and solution rows line up across cards.
            <article
              key={u._key}
              className="row-span-4 grid grid-rows-subgrid gap-y-0 bg-background p-8"
            >
              <p className="text-sm uppercase tracking-widest text-muted-foreground">
                {labels.example} #{String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-3 text-xl font-semibold uppercase tracking-tight">{u.title}</h3>
              <dl className="contents">
                <div className="mt-6 flex gap-3 text-sm">
                  <CircleOff aria-hidden className="mt-0.5 size-4 shrink-0 text-orange-400" />
                  <div>
                    <dt className="uppercase tracking-wider text-muted-foreground">{labels.problem}</dt>
                    <dd className="mt-1.5 text-muted-foreground">{u.body}</dd>
                  </div>
                </div>
                <div className="mt-5 flex gap-3 text-sm">
                  <CircleCheck aria-hidden className="mt-0.5 size-4 shrink-0 text-primary" />
                  <div>
                    <dt className="uppercase tracking-wider text-muted-foreground">{labels.solution}</dt>
                    <dd className="mt-1.5">{u.example}</dd>
                  </div>
                </div>
              </dl>
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
