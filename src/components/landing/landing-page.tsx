import type { Metadata } from "next";
import { LandingHeader } from "./header";
import { LandingHero } from "./hero";
import { LandingProblem } from "./problem";
import { LandingWorkshop } from "./workshop";
import { LandingBooking } from "./booking";
import { LandingFooter } from "./footer";
import type { LandingPage } from "@/lib/landing/types";

export function landingMetadata(page: LandingPage): Metadata {
  return {
    title: page.meta.title,
    description: page.meta.description,
    alternates: { canonical: `/${page.slug}` },
    openGraph: {
      title: page.meta.title,
      description: page.meta.description,
      type: "website",
      url: `/${page.slug}`,
    },
  };
}

export function Landing({ page }: { page: LandingPage }) {
  return (
    <>
      <LandingHeader />
      <main>
        <LandingHero page={page} />
        <LandingProblem page={page} />
        <LandingWorkshop page={page} />
        <LandingBooking page={page} />
      </main>
      <LandingFooter />
    </>
  );
}
