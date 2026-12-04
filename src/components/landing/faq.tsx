import { Plus } from "lucide-react";
import { Reveal } from "@/components/site/reveal";
import type { SegmentPage } from "@/sanity/lib/queries";

// Answers stay in the HTML (inside <details>), so search engines and AI
// crawlers read them even when collapsed.
export function LandingFaq({ page }: { page: SegmentPage }) {
  const items = page.faq?.items ?? [];
  if (!page.faq || items.length === 0) return null;
  return (
    <section id="faq" className="border-t border-border/60 bg-card/30 py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-[1fr_1.6fr]">
        <Reveal>
          <h2 className="text-3xl font-semibold uppercase leading-tight tracking-tight sm:text-5xl">
            {page.faq.title}
          </h2>
        </Reveal>
        <Reveal stagger className="border-t border-border">
          {items.map((item, i) => (
            <details
              key={item._key}
              open={i === 0}
              className="group border-b border-border"
            >
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 text-base font-semibold [&::-webkit-details-marker]:hidden">
                <h3>{item.question}</h3>
                <Plus
                  aria-hidden
                  className="mt-1 size-4 shrink-0 text-primary transition-transform group-open:rotate-45"
                />
              </summary>
              <p className="pb-6 pr-10 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {item.answer}
              </p>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
