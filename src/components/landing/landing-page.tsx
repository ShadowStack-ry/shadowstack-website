import { LandingHeader } from "./header";
import { LandingHero } from "./hero";
import { LandingProblem } from "./problem";
import { LandingWorkshop } from "./workshop";
import { LandingHosts } from "./hosts";
import { LandingTestimonial } from "./testimonial";
import { LandingFaq } from "./faq";
import { LandingBooking } from "./booking";
import { LandingFooter } from "./footer";
import { SegmentJsonLd } from "./json-ld";
import { segmentPath } from "@/lib/landing/paths";
import type { SegmentPage } from "@/sanity/lib/queries";

// The segment page template: every section reads its copy from the page's
// Sanity document. `lang` marks Finnish pages for browsers and screen readers
// (the root <html> stays "en").
export function Landing({ page }: { page: SegmentPage }) {
  const switchTo = (page.translations ?? []).map((t) => ({
    language: t.language,
    href: segmentPath(t.language, t.slug),
  }));
  return (
    <div lang={page.language}>
      <SegmentJsonLd page={page} />
      <LandingHeader
        nav={page.navigation}
        hasFaq={Boolean(page.faq?.items?.length)}
        languages={switchTo}
      />
      <main>
        <LandingHero page={page} />
        <LandingTestimonial page={page} />
        <LandingProblem page={page} />
        <LandingWorkshop page={page} />
        <LandingHosts page={page} />
        <LandingFaq page={page} />
        <LandingBooking page={page} />
      </main>
      <LandingFooter contactEmail={page.contactEmail} footer={page.footer} />
    </div>
  );
}
