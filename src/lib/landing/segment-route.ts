import type { Metadata } from "next";
import { client } from "@/sanity/lib/client";
import {
  SEGMENT_PAGE_QUERY,
  SEGMENT_PAGE_SLUGS_QUERY,
  type SegmentLanguage,
  type SegmentPage,
} from "@/sanity/lib/queries";
import { segmentPath } from "./paths";

// Shared by the English (src/app/[slug]) and Finnish (src/app/fi/[slug])
// segment page routes.

export async function getSegmentPage(
  slug: string,
  language: SegmentLanguage,
): Promise<SegmentPage | null> {
  return client.fetch<SegmentPage | null>(
    SEGMENT_PAGE_QUERY,
    { slug, language },
    // Uncached in development, so Studio edits show on the next reload.
    { next: { revalidate: process.env.NODE_ENV === "development" ? 0 : 60 } },
  );
}

export async function segmentStaticParams(language: SegmentLanguage) {
  const slugs = await client.fetch<{ slug: string }[]>(SEGMENT_PAGE_SLUGS_QUERY, {
    language,
  });
  return slugs.filter((s) => s.slug).map((s) => ({ slug: s.slug }));
}

// hreflang map for a page and its translations. x-default is the English page.
export function segmentLanguages(page: {
  language: SegmentLanguage;
  slug: string;
  translations?: { language: SegmentLanguage; slug: string }[];
}): Record<string, string> {
  const versions = [page, ...(page.translations ?? [])];
  const languages: Record<string, string> = Object.fromEntries(
    versions.map((v) => [v.language, segmentPath(v.language, v.slug)]),
  );
  if (languages.en) languages["x-default"] = languages.en;
  return languages;
}

const OG_LOCALE: Record<SegmentLanguage, string> = { en: "en_US", fi: "fi_FI" };

export function segmentMetadata(page: SegmentPage | null): Metadata {
  if (!page) return { title: "Page not found" };

  const path = segmentPath(page.language, page.slug);
  const title = page.seo?.title ?? page.hero.title;
  const description = page.seo?.description ?? page.hero.subtitle;
  const languages = segmentLanguages(page);
  const alternateLocale = (page.translations ?? []).map((t) => OG_LOCALE[t.language]);

  return {
    title,
    description,
    alternates: {
      canonical: path,
      languages: page.translations?.length ? languages : undefined,
    },
    openGraph: {
      title,
      description,
      type: "website",
      url: path,
      locale: OG_LOCALE[page.language],
      alternateLocale: alternateLocale.length ? alternateLocale : undefined,
    },
  };
}
