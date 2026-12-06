import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/landing/logo";
import { PortableTextBody } from "@/components/blog/portable-text";
import { ConsentSettingsButton } from "@/components/site/consent-banner";
import { client } from "@/sanity/lib/client";
import {
  PRIVACY_PAGE_QUERY,
  type PrivacyPage,
  type SegmentLanguage,
} from "@/sanity/lib/queries";
import { PRIVACY_PATHS } from "@/lib/privacy";

// The privacy notice page, shared by src/app/privacy (English) and
// src/app/fi/tietosuoja (Finnish). Content: "Privacy notice" in Sanity.

const labels: Record<
  SegmentLanguage,
  { updated: string; cookies: string; locale: string; otherLanguage: string }
> = {
  en: {
    updated: "Last updated",
    cookies: "Change or withdraw your analytics cookie choice:",
    locale: "en-GB",
    otherLanguage: "Suomeksi",
  },
  fi: {
    updated: "Päivitetty",
    cookies: "Muuta tai peru analytiikkaevästeitä koskeva valintasi:",
    locale: "fi-FI",
    otherLanguage: "In English",
  },
};

export async function getPrivacyPage(
  language: SegmentLanguage,
): Promise<PrivacyPage | null> {
  return client.fetch<PrivacyPage | null>(
    PRIVACY_PAGE_QUERY,
    { language },
    { next: { revalidate: 60 } },
  );
}

export function privacyMetadata(page: PrivacyPage | null): Metadata {
  if (!page) return { title: "Page not found" };
  return {
    title: page.title,
    description: page.seoDescription ?? page.intro,
    alternates: {
      canonical: PRIVACY_PATHS[page.language],
      languages: {
        en: PRIVACY_PATHS.en,
        fi: PRIVACY_PATHS.fi,
        "x-default": PRIVACY_PATHS.en,
      },
    },
  };
}

export function PrivacyNotice({ page }: { page: PrivacyPage }) {
  const t = labels[page.language];
  const other: SegmentLanguage = page.language === "en" ? "fi" : "en";
  const updated = new Date(page.updated).toLocaleDateString(t.locale, {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div lang={page.language} className="min-h-screen">
      <header className="border-b border-border/60">
        <div className="mx-auto flex h-16 max-w-3xl items-center justify-between gap-4 px-6">
          <Link href="/" aria-label="ShadowStack">
            <Logo />
          </Link>
          <a
            href={PRIVACY_PATHS[other]}
            hrefLang={other}
            lang={other}
            className="text-sm uppercase tracking-widest text-muted-foreground transition-colors hover:text-foreground"
          >
            {t.otherLanguage}
          </a>
        </div>
      </header>

      <main className="py-16 sm:py-24">
        <article className="mx-auto max-w-3xl px-6">
          <p className="flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground">
            <span className="inline-block size-2.5 bg-primary" aria-hidden />
            {t.updated} {updated}
          </p>
          <h1 className="mt-4 text-3xl font-semibold uppercase leading-tight tracking-tight sm:text-5xl">
            {page.title}
          </h1>
          {page.intro ? (
            <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
              {page.intro}
            </p>
          ) : null}

          <PortableTextBody value={page.body} />

          <div className="mt-12 border border-border bg-card p-6 text-sm">
            <p className="text-muted-foreground">{t.cookies}</p>
            <ConsentSettingsButton className="mt-3 uppercase tracking-widest text-primary underline underline-offset-4 hover:no-underline" />
          </div>
        </article>
      </main>
    </div>
  );
}
