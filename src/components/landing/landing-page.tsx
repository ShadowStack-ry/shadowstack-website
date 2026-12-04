import { LandingHeader } from "./header";
import { LandingHero } from "./hero";
import { LandingProblem } from "./problem";
import { LandingWorkshop } from "./workshop";
import { LandingBooking } from "./booking";
import { LandingFooter } from "./footer";
import type { SegmentPage } from "@/sanity/lib/queries";

// The segment page template: every section reads its copy from the page's
// Sanity document.
export function Landing({ page }: { page: SegmentPage }) {
  return (
    <>
      <LandingHeader nav={page.navigation} />
      <main>
        <LandingHero page={page} />
        <LandingProblem page={page} />
        <LandingWorkshop page={page} />
        <LandingBooking page={page} />
      </main>
      <LandingFooter contactEmail={page.contactEmail} footer={page.footer} />
    </>
  );
}
