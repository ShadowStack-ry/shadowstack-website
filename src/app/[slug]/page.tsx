import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Landing } from "@/components/landing/landing-page";
import { client } from "@/sanity/lib/client";
import {
  SEGMENT_PAGE_QUERY,
  SEGMENT_PAGE_SLUGS_QUERY,
  type SegmentPage,
} from "@/sanity/lib/queries";

// Segment pages (e.g. /vibe-coding-for-entrepreneurs) come from the
// "Segment pages" collection in Sanity. Publishing a new one in the Studio
// creates its page; edits show up within a minute.
export const revalidate = 60;

type Params = { slug: string };

export async function generateStaticParams(): Promise<Params[]> {
  const slugs = await client.fetch<{ slug: string }[]>(SEGMENT_PAGE_SLUGS_QUERY);
  return slugs.filter((s) => s.slug).map((s) => ({ slug: s.slug }));
}

async function getPage(slug: string): Promise<SegmentPage | null> {
  return client.fetch<SegmentPage | null>(
    SEGMENT_PAGE_QUERY,
    { slug },
    { next: { revalidate: 60 } },
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = await getPage(slug);
  if (!page) return { title: "Page not found" };

  const title = page.seo?.title ?? page.hero.title;
  const description = page.seo?.description ?? page.hero.subtitle;
  return {
    title,
    description,
    alternates: { canonical: `/${page.slug}` },
    openGraph: { title, description, type: "website", url: `/${page.slug}` },
  };
}

export default async function SegmentPageRoute({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const page = await getPage(slug);
  if (!page) notFound();
  return <Landing page={page} />;
}
