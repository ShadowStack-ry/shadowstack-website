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
    "Lovable Pro access for every participant",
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

export const stats = [
  { value: "14", label: "events run since 2025" },
  { value: "179", label: "check-ins across workshops and hackathons" },
  { value: "4.7/5", label: "average rating, 31 reviews on Luma" },
];

export type Reference = {
  client: string;
  what: string;
  when: string;
};

// Past work. Use only names we have permission to show.
export const references: Reference[] = [
  {
    client: "PhD researchers in the humanities",
    what: "Live vibe-coding workshop with examples built around their research.",
    when: "Nov 2026",
  },
  {
    client: "Polku",
    what: "Vibe-coding workshop for students: from idea to a published web app.",
    when: "2026",
  },
  {
    client: "Sohjo Hacks 2026",
    what: "30-hour international hackathon in Joensuu, 55 registered builders.",
    when: "Mar 2026",
  },
  {
    client: "ShadowStack community workshops",
    what: "12 open workshops over two seasons for people getting into IT.",
    when: "2025–2026",
  },
];

// Real feedback from Luma. Shown by initial only.
export const quotes = [
  { quote: "A low-threshold event with super friendly and helpful organizers!", by: "R." },
  { quote: "I love this initiative. Community oriented. Informative. Inspiring.", by: "J." },
  { quote: "Very impressive and useful event!", by: "E." },
  { quote: "It was very good. I got to know a lot of new things.", by: "B." },
];

export type Slot = {
  date: string; // YYYY-MM-DD
  times: string[]; // start times, local Helsinki time
  booked?: string[]; // start times already taken
};

// Open workshop slots. Workshops start at 15:00 or later.
// Edit this list to change what the calendar shows.
export const availability: Slot[] = [
  { date: "2026-12-09", times: ["15:00", "16:30"], booked: ["15:00"] },
  { date: "2026-12-10", times: ["15:00"] },
  { date: "2026-12-16", times: ["15:00", "16:30"] },
  { date: "2027-01-13", times: ["15:00", "16:30"] },
  { date: "2027-01-14", times: ["15:00"] },
  { date: "2027-01-20", times: ["15:00", "16:30"] },
  { date: "2027-01-21", times: ["16:00"] },
  { date: "2027-01-27", times: ["15:00", "16:30"] },
  { date: "2027-01-28", times: ["15:00"] },
  { date: "2027-02-03", times: ["15:00", "16:30"] },
  { date: "2027-02-04", times: ["15:00"] },
  { date: "2027-02-10", times: ["15:00", "16:30"] },
  { date: "2027-02-11", times: ["16:00"] },
  { date: "2027-02-17", times: ["15:00", "16:30"] },
  { date: "2027-02-24", times: ["15:00"] },
];
