import type { MetadataRoute } from "next";
import { client } from "@/sanity/lib/client";
import { site } from "@/lib/site";
import { segmentPath } from "@/lib/landing/paths";
import { segmentLanguages } from "@/lib/landing/segment-route";
import {
  SEGMENT_PAGES_SITEMAP_QUERY,
  type SegmentLanguage,
} from "@/sanity/lib/queries";

// Lists the public pages: the segment pages, each with its language versions.
// The rest of the site is behind the coming-soon placeholder (src/proxy.ts),
// so it stays out until launch.
export const revalidate = 300;

type Entry = {
  _updatedAt: string;
  language: SegmentLanguage;
  slug: string;
  translations?: { language: SegmentLanguage; slug: string }[];
};

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = await client.fetch<Entry[]>(SEGMENT_PAGES_SITEMAP_QUERY);
  const absolute = (path: string) => `${site.url}${path}`;

  return pages.map((page) => {
    const languages = segmentLanguages(page);
    delete languages["x-default"];
    return {
      url: absolute(segmentPath(page.language, page.slug)),
      lastModified: page._updatedAt,
      alternates:
        Object.keys(languages).length > 1
          ? {
              languages: Object.fromEntries(
                Object.entries(languages).map(([lang, path]) => [lang, absolute(path)]),
              ),
            }
          : undefined,
    };
  });
}
