import Link from "next/link";
import { site } from "@/lib/site";
import { Logo } from "@/components/landing/logo";
import type { SegmentPage } from "@/sanity/lib/queries";
import { ConsentSettingsButton } from "@/components/site/consent-banner";
import { PrivacyLink } from "@/components/site/privacy-link";

export function LandingFooter({
  contactEmail,
  footer,
}: {
  contactEmail: string;
  footer: SegmentPage["footer"];
}) {
  const location = footer?.location ?? site.location;
  return (
    <footer className="border-t border-border bg-card/40 py-12">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 text-sm sm:flex-row sm:items-center sm:justify-between">
        <Logo className="h-6" />
        <div className="flex flex-wrap gap-x-8 gap-y-2 text-muted-foreground">
          <a href={`mailto:${contactEmail}`} className="transition-colors hover:text-primary">
            {contactEmail}
          </a>
          <span>{location}</span>
          <Link href="/" className="transition-colors hover:text-primary">
            {footer?.communityLabel ?? "Community"}
          </Link>
          <PrivacyLink />
          <ConsentSettingsButton />
        </div>
      </div>
    </footer>
  );
}
