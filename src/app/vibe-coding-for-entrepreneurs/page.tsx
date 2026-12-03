import { Landing, landingMetadata } from "@/components/landing/landing-page";
import { entrepreneurs } from "@/lib/landing/entrepreneurs";

export const metadata = landingMetadata(entrepreneurs);

export default function Page() {
  return <Landing page={entrepreneurs} />;
}
