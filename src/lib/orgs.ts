// Content for /4-orgs — the "ShadowStack for organizations" sales page.
// Everything editable (prices, slots, references) lives here.

export const orgs = {
  contactEmail: "andrei@shadowstack.sh",
  pricing: {
    currency: "€",
    single: 1490,
    seriesPerWorkshop: 1290,
    seriesCount: 3,
    vatNote: "+ VAT",
  },
  included: [
    "90-minute hands-on workshop, on-site",
    "Examples built around your field and audience",
    "Printed step-by-step handout",
    "Resource page with prompts and recordings after the workshop",
    "Best-practices guide for building safely with AI",
    "10–20 participants, in English or Finnish",
  ],
} as const;

export const seriesTotal =
  orgs.pricing.seriesPerWorkshop * orgs.pricing.seriesCount;
export const seriesSaving =
  orgs.pricing.single * orgs.pricing.seriesCount - seriesTotal;

export function formatEur(n: number) {
  return `${orgs.pricing.currency}${n.toLocaleString("en-US")}`;
}

export type UseCase = {
  who: string;
  builds: string;
  pain: string;
  example: string;
};

export const useCases: UseCase[] = [
  {
    who: "Entrepreneurs",
    builds: "A website for the business",
    pain: "Agencies quote thousands and weeks. Templates look like everyone else.",
    example: "A café owner ships a menu site with online pre-orders.",
  },
  {
    who: "Startup founders",
    builds: "An MVP to test with real users",
    pain: "No technical co-founder yet, and no money to hire one before validation.",
    example: "A founder puts a clickable, working booking app in front of 20 users.",
  },
  {
    who: "Researchers",
    builds: "Internal tools for research projects",
    pain: "IT queues are long and off-the-shelf tools don't fit the method.",
    example: "A PhD team builds an interview-coding dashboard for their dataset.",
  },
  {
    who: "Office teams",
    builds: "Tools that fix their own workflows",
    pain: "Spreadsheets and email chains hold the process together. Dev teams are busy elsewhere.",
    example: "A retail team builds a stock-room tracker instead of a shared Excel file.",
  },
];

export const agenda = [
  {
    time: "0–15 min",
    title: "How building with Lovable works",
    body: "What you can build, what you shouldn't, and how to describe an app so AI builds the right thing.",
  },
  {
    time: "15–30 min",
    title: "Live build from your world",
    body: "We build a real app live, using an example from your field — not a generic to-do list.",
  },
  {
    time: "30–80 min",
    title: "Everyone builds their own",
    body: "Participants build their own website, MVP or tool. We walk the room and unblock people one by one.",
  },
  {
    time: "80–90 min",
    title: "Publish and next steps",
    body: "Everyone publishes a live link. We share what to learn next and how to keep going.",
  },
];
