import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getPrivacyPage,
  PrivacyNotice,
  privacyMetadata,
} from "@/components/privacy/privacy-notice";

// The privacy notice (fi), from "Privacy notice" in Sanity. The other
// language: src/app/privacy (English). Edits show within a minute.
export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  return privacyMetadata(await getPrivacyPage("fi"));
}

export default async function FinnishPrivacyPage() {
  const page = await getPrivacyPage("fi");
  if (!page) notFound();
  return <PrivacyNotice page={page} />;
}
