import { Reveal } from "@/components/site/reveal";
import type { SegmentPage } from "@/sanity/lib/queries";

export function LandingTestimonial({ page }: { page: SegmentPage }) {
  const { quote, credit } = page.testimonial ?? {};
  if (!quote) return null;
  return (
    <section className="border-t border-border/60 py-24 sm:py-32">
      <Reveal className="mx-auto max-w-4xl px-6">
        <figure>
          <blockquote className="text-pretty text-2xl font-semibold leading-snug tracking-tight sm:text-3xl">
            <span className="text-primary">&ldquo;</span>
            {quote}
            <span className="text-primary">&rdquo;</span>
          </blockquote>
          {credit && (
            <figcaption className="mt-6 border-l-2 border-primary pl-4 text-sm uppercase tracking-widest text-muted-foreground">
              {credit}
            </figcaption>
          )}
        </figure>
      </Reveal>
    </section>
  );
}
