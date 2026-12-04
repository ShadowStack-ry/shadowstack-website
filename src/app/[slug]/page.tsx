import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Landing } from "@/components/landing/landing-page";
import {
  getSegmentPage,
  segmentMetadata,
  segmentStaticParams,
} from "@/lib/landing/segment-route";

// English segment pages (e.g. /vibe-coding-for-entrepreneurs) from the
// "Segment pages" collection in Sanity. Finnish ones: src/app/fi/[slug].
// Publishing a page in the Studio creates it; edits show within a minute.
export const revalidate = 60;

type Params = { slug: string };

export function generateStaticParams(): Promise<Params[]> {
  return segmentStaticParams("en");
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  return segmentMetadata(await getSegmentPage(slug, "en"));
}

export default async function SegmentPageRoute({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const page = await getSegmentPage(slug, "en");
  if (!page) notFound();
  return <Landing page={page} />;
}
