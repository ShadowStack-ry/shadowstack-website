import type { SegmentLanguage } from "@/sanity/lib/queries";

// English segment pages sit at the root, other languages under /<language>.
export function segmentPath(language: SegmentLanguage, slug: string) {
  return language === "en" ? `/${slug}` : `/${language}/${slug}`;
}
