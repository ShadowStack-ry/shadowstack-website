import type { SegmentLanguage } from "@/sanity/lib/queries";

// The privacy notice lives at one fixed address per language. src/proxy.ts
// lets both past the coming-soon rewrite, so keep its matcher in step.
export const PRIVACY_PATHS: Record<SegmentLanguage, string> = {
  en: "/privacy",
  fi: "/fi/tietosuoja",
};

// Finnish pages live under /fi, everything else is English.
export function languageFromPath(pathname: string): SegmentLanguage {
  return pathname === "/fi" || pathname.startsWith("/fi/") ? "fi" : "en";
}

export const PRIVACY_LINK_LABEL: Record<SegmentLanguage, string> = {
  en: "Privacy",
  fi: "Tietosuoja",
};
