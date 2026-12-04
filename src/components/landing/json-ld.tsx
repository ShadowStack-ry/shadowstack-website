import { site } from "@/lib/site";
import { seriesTotals } from "@/lib/landing/pricing";
import { segmentPath } from "@/lib/landing/paths";
import type { SegmentPage } from "@/sanity/lib/queries";

// Structured data for search engines and AI answer engines: who runs the
// workshop, what it costs, and the page's FAQ.
export function SegmentJsonLd({ page }: { page: SegmentPage }) {
  const url = `${site.url}${segmentPath(page.language, page.slug)}`;
  const orgId = `${site.url}/#organization`;
  const { pricing } = page;
  const offer = (name: string, price: number) => ({
    "@type": "Offer",
    name,
    url: `${url}#book`,
    priceCurrency: "EUR",
    price,
    priceSpecification: {
      "@type": "PriceSpecification",
      price,
      priceCurrency: "EUR",
      valueAddedTaxIncluded: false,
    },
  });
  const faqItems = page.faq?.items ?? [];

  const graph: Record<string, unknown>[] = [
    {
      "@type": "Organization",
      "@id": orgId,
      name: site.name,
      url: site.url,
      email: page.contactEmail,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Joensuu",
        addressRegion: "North Karelia",
        addressCountry: "FI",
      },
      sameAs: [site.lumaUrl, "https://github.com/ShadowStack-ry"],
    },
    {
      "@type": "WebPage",
      "@id": url,
      url,
      name: page.seo?.title ?? page.hero.title,
      description: page.seo?.description ?? page.hero.subtitle,
      inLanguage: page.language,
      dateModified: page._updatedAt,
      publisher: { "@id": orgId },
      mainEntity: { "@id": `${url}#workshop` },
    },
    {
      "@type": "Service",
      "@id": `${url}#workshop`,
      name: page.seo?.title ?? page.hero.title,
      description: page.hero.subtitle,
      provider: { "@id": orgId },
      areaServed: { "@type": "Country", name: "Finland" },
      audience: { "@type": "BusinessAudience", audienceType: page.segment },
      offers: [
        offer(pricing.singleLabel, pricing.singlePrice),
        offer(pricing.seriesLabel, seriesTotals(pricing).total),
      ],
    },
  ];
  if (faqItems.length) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      url,
      inLanguage: page.language,
      mainEntity: faqItems.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
    });
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(
          /</g,
          "\\u003c",
        ),
      }}
    />
  );
}
