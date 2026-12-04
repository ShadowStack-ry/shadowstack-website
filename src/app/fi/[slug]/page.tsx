import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Landing } from "@/components/landing/landing-page";
import {
  getSegmentPage,
  segmentMetadata,
  segmentStaticParams,
} from "@/lib/landing/segment-route";

// Finnish segment pages (e.g. /fi/vibe-coding-yrittajille) from the
// "Segment pages" collection in Sanity (language: Suomi). English: src/app/[slug].
// Publishing a page in the Studio creates it; edits show within a minute.
export const revalidate = 60;

type Params = { slug: string };

export function generateStaticParams(): Promise<Params[]> {
  return segmentStaticParams("fi");
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  return segmentMetadata(await getSegmentPage(slug, "fi"));
}

export default async function FinnishSegmentPageRoute({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const page = await getSegmentPage(slug, "fi");
  if (!page) notFound();
  return <Landing page={page} />;
}
