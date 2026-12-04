import type { SegmentPricing } from "@/sanity/lib/queries";

export const formatEur = (n: number) => `€${n.toLocaleString("en-US")}`;

// Series total and its saving over buying the same number of single workshops.
export function seriesTotals(p: SegmentPricing) {
  const total = p.seriesPricePerWorkshop * p.seriesCount;
  return { total, saving: p.singlePrice * p.seriesCount - total };
}
