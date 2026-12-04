import type { SegmentLanguage, SegmentPricing } from "@/sanity/lib/queries";

// €1,490 in English, 1 490 € in Finnish. Grouped by hand rather than with
// toLocaleString, whose Finnish spacing differs between Node and browsers and
// would break hydration of the price card.
export function formatEur(n: number, language: SegmentLanguage = "en") {
  const group = (sep: string) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, sep);
  return language === "fi" ? `${group("\u00a0")}\u00a0€` : `€${group(",")}`;
}

// Series total and its saving over buying the same number of single workshops.
export function seriesTotals(p: SegmentPricing) {
  const total = p.seriesPricePerWorkshop * p.seriesCount;
  return { total, saving: p.singlePrice * p.seriesCount - total };
}
