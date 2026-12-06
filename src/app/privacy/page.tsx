import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getPrivacyPage,
  PrivacyNotice,
  privacyMetadata,
} from "@/components/privacy/privacy-notice";

// The privacy notice (en), from "Privacy notice" in Sanity. The other
// language: src/app/fi/tietosuoja (Finnish). Edits show within a minute.
export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  return privacyMetadata(await getPrivacyPage("en"));
}

export default async function EnglishPrivacyPage() {
  const page = await getPrivacyPage("en");
  if (!page) notFound();
  return <PrivacyNotice page={page} />;
}
