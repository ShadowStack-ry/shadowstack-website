export const contactEmail = "andrei@shadowstack.sh";

export const pricing = {
  single: 1490,
  seriesPerWorkshop: 1290,
  seriesCount: 3,
  vatNote: "+ VAT",
};

export const seriesTotal = pricing.seriesPerWorkshop * pricing.seriesCount;
export const seriesSaving = pricing.single * pricing.seriesCount - seriesTotal;

export const formatEur = (n: number) => `€${n.toLocaleString("en-US")}`;
