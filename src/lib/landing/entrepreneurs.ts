import type { LandingPage } from "./types";

export const entrepreneurs: LandingPage = {
  slug: "vibe-coding-for-entrepreneurs",
  audience: "Entrepreneurs",
  meta: {
    title: "Vibe coding workshops for entrepreneurs",
    description:
      "A 90-minute hands-on workshop where entrepreneurs build their own website, MVP or AI tools with Lovable.",
  },
  hero: {
    title: "Teach your entrepreneurs to build their own software",
    subtitle:
      "A 90-minute hands-on workshop. Your entrepreneurs leave with a live website, MVP or tool they built themselves with Lovable.",
  },
  problem: {
    title: "Entrepreneurs need software before they can afford a developer",
    items: [
      {
        title: "A website",
        body: "Agencies cost thousands and take weeks.",
        example: "A café owner publishes a menu site with pre-orders.",
      },
      {
        title: "A first version of the product",
        body: "No technical co-founder, no budget to hire one.",
        example: "A founder puts a working booking app in front of 20 users.",
      },
      {
        title: "AI tools for the business",
        body: "Internal tools, dashboards, demos and presentations, connected to the tools they already use.",
        example: "A shop owner builds a sales dashboard from their own data.",
      },
    ],
  },
  workshop: {
    title: "Everyone ships something real in 90 minutes",
    steps: [
      {
        time: "0–15 min",
        title: "How it works",
        body: "What to build with AI, and how to describe it.",
      },
      {
        time: "15–30 min",
        title: "Live build",
        body: "We build a real business app live.",
      },
      {
        time: "30–80 min",
        title: "Everyone builds",
        body: "Each entrepreneur builds their own. We help one by one.",
      },
      {
        time: "80–90 min",
        title: "Publish",
        body: "Everyone leaves with a live link and next steps.",
      },
    ],
  },
  included: [
    "90-minute hands-on workshop, on-site or online",
    "Examples from your entrepreneurs' businesses",
    "Step-by-step handout",
    "Prompts and resources afterwards",
    "Best-practices guide",
    "10–20 participants, English or Finnish",
  ],
  form: {
    title: "Book a workshop for your entrepreneurs",
    subtitle: "Weekdays from 15:00. We reply within two working days.",
    buildPrompt: "What do your entrepreneurs need to build?",
    fields: [
      {
        kind: "select",
        label: "Stage",
        options: ["Idea stage", "Early-stage startups", "Running businesses", "Mixed"],
      },
      { kind: "number", label: "Participants" },
      { kind: "select", label: "Language", options: ["English", "Finnish"] },
      {
        kind: "text",
        label: "Preferred dates",
        placeholder: "e.g. late January",
      },
    ],
  },
};
