// A landing page tailored to one audience. Add a new audience by writing
// another LandingPage in this folder and a page.tsx that renders it.

export type FormField =
  | { kind: "select"; label: string; options: string[] }
  | { kind: "text"; label: string; placeholder?: string }
  | { kind: "number"; label: string };

export type LandingPage = {
  slug: string; // URL path without the leading slash
  audience: string; // short name, used in CRM notes
  meta: { title: string; description: string };
  hero: { title: string; subtitle: string };
  problem: {
    title: string;
    items: { title: string; body: string; example: string }[];
  };
  workshop: {
    title: string;
    steps: { time: string; title: string; body: string }[];
  };
  included: string[];
  form: {
    title: string;
    subtitle: string;
    buildPrompt: string; // label of the free-text field
    fields: FormField[]; // audience-specific fields
  };
};
