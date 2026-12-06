"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  languageFromPath,
  PRIVACY_LINK_LABEL,
  PRIVACY_PATHS,
} from "@/lib/privacy";

// Footer link to the privacy notice in the page's language.
export function PrivacyLink({ className }: { className?: string }) {
  const language = languageFromPath(usePathname() ?? "/");
  return (
    <Link
      href={PRIVACY_PATHS[language]}
      className={cn("transition-colors hover:text-primary", className)}
    >
      {PRIVACY_LINK_LABEL[language]}
    </Link>
  );
}
