import type { Metadata } from "next";
import { OrgsHeader } from "@/components/orgs/orgs-header";
import { OrgsHero } from "@/components/orgs/orgs-hero";
import { Problem } from "@/components/orgs/problem";
import { Solution } from "@/components/orgs/solution";
import { References } from "@/components/orgs/references";
import { Booking } from "@/components/orgs/booking";
import { OrgsFooter } from "@/components/orgs/orgs-footer";

const description =
  "ShadowStack hosts a 90-minute vibe coding (Lovable) workshop tailored to your audience — non-technical founders and entrepreneurs, researchers and students, or office staff.";

export const metadata: Metadata = {
  title: "Vibe coding workshops for organizations",
  description,
  alternates: { canonical: "/4-orgs" },
  openGraph: {
    title: "Vibe coding workshops for non-technical professionals",
    description,
    type: "website",
    url: "/4-orgs",
  },
};

export default function OrgsPage() {
  return (
    <>
      <OrgsHeader />
      <main>
        <OrgsHero />
        <Problem />
        <Solution />
        <References />
        <Booking />
      </main>
      <OrgsFooter />
    </>
  );
}
