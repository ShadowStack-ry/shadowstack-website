import { defineArrayMember, defineField, defineType } from "sanity";
import {
  ClockIcon,
  CommentIcon,
  HelpCircleIcon,
  NumberIcon,
  SelectIcon,
  StringIcon,
  UserIcon,
  UsersIcon,
  WarningOutlineIcon,
} from "@sanity/icons";

// Segment page URLs start with this prefix: /vibe-coding-for-<segment> in
// English, /fi/vibe-coding-<...> in Finnish. The prefix also lets the page past
// the coming-soon rewrite in src/proxy.ts.
export const SEGMENT_PAGE_PREFIX = "vibe-coding-";

export const SEGMENT_PAGE_LANGUAGES = [
  { title: "English", value: "en" },
  { title: "Suomi (Finnish)", value: "fi" },
];

// Copy that's the same on every segment page. A new page starts with these
// values, so only the segment-specific text has to be written.
const defaults = {
  language: "en",
  contactEmail: "andrei@shadowstack.sh",
  hero: { ctaLabel: "Book a workshop" },
  pricing: {
    singleLabel: "1 workshop",
    singlePrice: 1490,
    seriesLabel: "3 workshops",
    seriesPricePerWorkshop: 1290,
    seriesCount: 3,
    priceUnit: "/ workshop",
    vatNote: "+ VAT",
    singleNote: "For one group of 10–20 participants.",
    seriesTotalLabel: "in total",
    seriesSavingLabel: "Save",
  },
  hosts: { title: "Hosts", showMoreLabel: "Show more", showLessLabel: "Show less" },
  booking: {
    nameLabel: "Name",
    emailLabel: "Work email",
    organizationLabel: "Organization",
    roleLabel: "Role",
    packageLabel: "Package",
    submitLabel: "Request a workshop",
    successTitle: "Request received",
    successBody: "We'll reply within two working days.",
    errorMessage: "Something went wrong.",
    errorPrompt: "Email us at",
  },
  navigation: {
    whyLabel: "Why",
    workshopLabel: "Workshop",
    faqLabel: "FAQ",
    bookLabel: "Book",
    ctaLabel: "Book a workshop",
  },
  footer: {
    location: "Joensuu · North Karelia, Finland",
    communityLabel: "Community",
  },
};

// A required one-line text field.
const text = (name: string, title: string, description?: string) =>
  defineField({
    name,
    title,
    type: "string",
    description,
    validation: (rule) => rule.required(),
  });

export const segmentPage = defineType({
  name: "segmentPage",
  title: "Segment Page",
  type: "document",
  icon: UsersIcon,
  description:
    "A ShadowStack Business workshop page for one customer segment, e.g. entrepreneurs or researchers.",
  groups: [
    { name: "page", title: "Page", default: true },
    { name: "hero", title: "Hero & pricing" },
    { name: "why", title: "Why" },
    { name: "workshop", title: "Workshop" },
    { name: "hosts", title: "Hosts" },
    { name: "proof", title: "Quote & FAQ" },
    { name: "booking", title: "Booking form" },
    { name: "chrome", title: "Header & footer" },
  ],
  initialValue: defaults,
  fields: [
    // ── Page ────────────────────────────────────────────────────────────
    defineField({
      name: "segment",
      title: "Customer segment",
      type: "string",
      group: "page",
      description:
        'Who this page is for, e.g. "Entrepreneurs". Shown in lead notifications (Attio, email, Slack), so keep it in English on translations too.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "language",
      type: "string",
      group: "page",
      description:
        "English pages live at /vibe-coding-…, Finnish pages at /fi/vibe-coding-….",
      options: { list: SEGMENT_PAGE_LANGUAGES, layout: "radio", direction: "horizontal" },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "translationOf",
      title: "Translation of",
      type: "reference",
      group: "page",
      description:
        "The English page this one translates. Links the two for search engines and the language switch in the header.",
      to: [{ type: "segmentPage" }],
      options: { filter: 'language == "en"' },
      hidden: ({ document }) => document?.language === "en",
      validation: (rule) =>
        rule.custom((value, context) =>
          context.document?.language !== "en" && !value
            ? "Pick the English page this translates."
            : true,
        ),
    }),
    defineField({
      name: "slug",
      title: "URL",
      type: "slug",
      group: "page",
      description: `The page address. Must start with "${SEGMENT_PAGE_PREFIX}", e.g. vibe-coding-for-researchers, or vibe-coding-tutkijoille for a Finnish page.`,
      options: {
        source: (doc) => {
          const { language, segment } = doc as { language?: string; segment?: string };
          return language === "en" || !language
            ? `vibe-coding-for-${segment ?? ""}`
            : SEGMENT_PAGE_PREFIX;
        },
        maxLength: 96,
      },
      validation: (rule) =>
        rule.required().custom((slug) => {
          const value = slug?.current;
          if (!value) return true;
          if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(value))
            return "Use lowercase letters, numbers and hyphens only.";
          if (!value.startsWith(SEGMENT_PAGE_PREFIX))
            return `Must start with "${SEGMENT_PAGE_PREFIX}".`;
          return true;
        }),
    }),
    defineField({
      name: "contactEmail",
      title: "Contact email",
      type: "string",
      group: "page",
      description: "Shown next to the booking form and in the footer.",
      validation: (rule) => rule.required().email(),
    }),
    defineField({
      name: "seo",
      title: "Search & sharing",
      type: "object",
      group: "page",
      description: "The title and description shown in Google and link previews.",
      fields: [
        text("title", "Title"),
        defineField({
          name: "description",
          type: "text",
          rows: 3,
          validation: (rule) =>
            rule
              .required()
              .max(170)
              .warning("Keep it under about 160 characters for Google."),
        }),
      ],
    }),

    // ── Hero & pricing ──────────────────────────────────────────────────
    defineField({
      name: "hero",
      type: "object",
      group: "hero",
      description: "The first screen: headline, intro and button.",
      fields: [
        defineField({
          name: "title",
          title: "Headline",
          type: "text",
          rows: 2,
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: "subtitle",
          title: "Intro",
          type: "text",
          rows: 3,
          validation: (rule) => rule.required(),
        }),
        text("ctaLabel", "Button label", "Scrolls to the booking form."),
      ],
    }),
    defineField({
      name: "pricing",
      type: "object",
      group: "hero",
      description: "The price card next to the headline.",
      fieldsets: [
        { name: "single", title: "Single workshop", options: { columns: 2 } },
        { name: "series", title: "Several workshops", options: { columns: 3 } },
        {
          name: "small",
          title: "Small print",
          options: { collapsible: true, collapsed: true },
        },
      ],
      fields: [
        defineField({
          name: "singleLabel",
          title: "Tab label",
          type: "string",
          fieldset: "single",
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: "singlePrice",
          title: "Price (€, excl. VAT)",
          type: "number",
          fieldset: "single",
          validation: (rule) => rule.required().positive().integer(),
        }),
        defineField({
          name: "seriesLabel",
          title: "Tab label",
          type: "string",
          fieldset: "series",
          description:
            'Match the number of workshops, e.g. "3 workshops". The saving is added after it on the tab.',
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: "seriesPricePerWorkshop",
          title: "Price per workshop (€)",
          type: "number",
          fieldset: "series",
          validation: (rule) => rule.required().positive().integer(),
        }),
        defineField({
          name: "seriesCount",
          title: "Number of workshops",
          type: "number",
          fieldset: "series",
          validation: (rule) => rule.required().min(2).integer(),
        }),
        defineField({
          name: "priceUnit",
          title: "After the price",
          type: "string",
          fieldset: "small",
          description: 'e.g. "/ workshop"',
        }),
        defineField({
          name: "vatNote",
          title: "VAT note",
          type: "string",
          fieldset: "small",
          description: 'e.g. "+ VAT"',
        }),
        defineField({
          name: "singleNote",
          title: "Note under the single price",
          type: "string",
          fieldset: "small",
        }),
        defineField({
          name: "seriesTotalLabel",
          title: "Total label",
          type: "string",
          fieldset: "small",
          description:
            'Shown as "€3,870 in total". The total is calculated from the prices.',
        }),
        defineField({
          name: "seriesSavingLabel",
          title: "Saving label",
          type: "string",
          fieldset: "small",
          description:
            'Shown on the tab as "(Save €600)". The saving is calculated from the prices.',
        }),
        defineField({
          name: "included",
          title: "What's included",
          type: "array",
          description: "The checklist on the price card.",
          of: [defineArrayMember({ type: "string" })],
          validation: (rule) => rule.required().min(1),
        }),
      ],
    }),

    // ── Why ─────────────────────────────────────────────────────────────
    defineField({
      name: "problem",
      title: "Why section",
      type: "object",
      group: "why",
      description: "What this segment needs to build, with one example each.",
      fields: [
        defineField({
          name: "title",
          title: "Headline",
          type: "string",
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: "exampleLabel",
          title: "Card label",
          type: "string",
          description: 'Shown as "Example #01" above each card. Leave empty for the default.',
        }),
        defineField({
          name: "problemLabel",
          title: "Problem label",
          type: "string",
          description: 'e.g. "Problem now". Leave empty for the default.',
        }),
        defineField({
          name: "solutionLabel",
          title: "Solution label",
          type: "string",
          description: 'e.g. "With vibe coding". Leave empty for the default.',
        }),
        defineField({
          name: "items",
          title: "Examples",
          type: "array",
          description: "Three reads best.",
          of: [
            defineArrayMember({
              name: "need",
              type: "object",
              icon: WarningOutlineIcon,
              fields: [
                text("title", "Title"),
                text("body", "Problem now"),
                text("example", "With vibe coding", "Highlighted with a green line."),
              ],
              preview: { select: { title: "title", subtitle: "body" } },
            }),
          ],
          validation: (rule) => rule.required().min(1),
        }),
      ],
    }),

    // ── Workshop ────────────────────────────────────────────────────────
    defineField({
      name: "workshop",
      title: "Workshop section",
      type: "object",
      group: "workshop",
      description: "How the workshop runs, step by step.",
      fields: [
        defineField({
          name: "title",
          title: "Headline",
          type: "string",
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: "steps",
          type: "array",
          description: "Four fit one row on desktop.",
          of: [
            defineArrayMember({
              name: "step",
              type: "object",
              icon: ClockIcon,
              fields: [
                text("time", "Time", 'e.g. "0–15 min"'),
                text("title", "Title"),
                text("body", "Text"),
              ],
              preview: { select: { title: "title", subtitle: "time" } },
            }),
          ],
          validation: (rule) => rule.required().min(1),
        }),
      ],
    }),

    // ── Hosts ───────────────────────────────────────────────────────────
    defineField({
      name: "hosts",
      title: "Hosts section",
      type: "object",
      group: "hosts",
      description:
        "Who runs the workshop. Name, photo and LinkedIn come from the person's Author document; role and bio are written here, per language.",
      fields: [
        defineField({
          name: "title",
          title: "Headline",
          type: "string",
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: "items",
          title: "Hosts",
          type: "array",
          of: [
            defineArrayMember({
              name: "host",
              type: "object",
              icon: UserIcon,
              fields: [
                defineField({
                  name: "person",
                  title: "Person",
                  type: "reference",
                  to: [{ type: "author" }],
                  description: "Name, photo and LinkedIn are edited on the Author.",
                  validation: (rule) => rule.required(),
                }),
                text("role", "Role", 'e.g. "Design engineer & co-founder of ShadowStack"'),
                defineField({
                  name: "bio",
                  title: "Bio",
                  type: "text",
                  rows: 8,
                  description:
                    "The first three lines show; the rest opens with the Show more button. Leave an empty line between paragraphs.",
                  validation: (rule) => rule.required(),
                }),
              ],
              preview: {
                select: { title: "person.name", subtitle: "role", media: "person.avatar" },
              },
            }),
          ],
        }),
        defineField({
          name: "showMoreLabel",
          title: "Show more button",
          type: "string",
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: "showLessLabel",
          title: "Show less button",
          type: "string",
          validation: (rule) => rule.required(),
        }),
      ],
    }),

    // ── Quote & FAQ ─────────────────────────────────────────────────────
    defineField({
      name: "testimonial",
      title: "Client quote",
      type: "object",
      group: "proof",
      icon: CommentIcon,
      description:
        "Shown after the Workshop section. Only use quotes cleared for publishing, word for word. Leave empty to hide.",
      fields: [
        defineField({ name: "quote", type: "text", rows: 3 }),
        defineField({
          name: "credit",
          type: "string",
          description: 'For anonymous quotes, keep it neutral, e.g. "Workshop client".',
        }),
      ],
    }),
    defineField({
      name: "faq",
      title: "FAQ",
      type: "object",
      group: "proof",
      description:
        "Questions people ask Google or ChatGPT. Start each answer with a sentence that answers the question on its own.",
      fields: [
        defineField({
          name: "title",
          title: "Headline",
          type: "string",
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: "items",
          title: "Questions",
          type: "array",
          of: [
            defineArrayMember({
              name: "faqItem",
              type: "object",
              icon: HelpCircleIcon,
              fields: [
                text("question", "Question"),
                defineField({
                  name: "answer",
                  type: "text",
                  rows: 4,
                  validation: (rule) => rule.required(),
                }),
              ],
              preview: { select: { title: "question", subtitle: "answer" } },
            }),
          ],
        }),
      ],
    }),

    // ── Booking form ────────────────────────────────────────────────────
    defineField({
      name: "booking",
      title: "Booking form",
      type: "object",
      group: "booking",
      fieldsets: [
        {
          name: "labels",
          title: "Standard field labels",
          description:
            "Name, email, organization, role and package are on every page.",
          options: { collapsible: true, collapsed: true, columns: 2 },
        },
        {
          name: "messages",
          title: "Button and messages",
          options: { collapsible: true, collapsed: true },
        },
      ],
      fields: [
        defineField({
          name: "title",
          title: "Headline",
          type: "string",
          validation: (rule) => rule.required(),
        }),
        defineField({ name: "subtitle", title: "Intro", type: "string" }),
        defineField({
          name: "emailPrompt",
          title: "Text before the email address",
          type: "string",
          description: 'e.g. "Or email"',
        }),
        defineField({
          name: "fields",
          title: "Questions for this segment",
          type: "array",
          description:
            "Extra form fields after Package. Answers are sent with the lead.",
          of: [
            defineArrayMember({
              name: "selectQuestion",
              title: "Dropdown",
              type: "object",
              icon: SelectIcon,
              fields: [
                text("label", "Label"),
                defineField({
                  name: "options",
                  type: "array",
                  of: [defineArrayMember({ type: "string" })],
                  validation: (rule) => rule.required().min(2),
                }),
              ],
              preview: {
                select: { title: "label", options: "options" },
                prepare: ({ title, options }) => ({
                  title,
                  subtitle: `Dropdown · ${(options as string[] | undefined)?.join(", ") ?? ""}`,
                }),
              },
            }),
            defineArrayMember({
              name: "numberQuestion",
              title: "Number",
              type: "object",
              icon: NumberIcon,
              fields: [text("label", "Label")],
              preview: {
                select: { title: "label" },
                prepare: ({ title }) => ({ title, subtitle: "Number" }),
              },
            }),
            defineArrayMember({
              name: "textQuestion",
              title: "Short text",
              type: "object",
              icon: StringIcon,
              fields: [
                text("label", "Label"),
                defineField({
                  name: "placeholder",
                  type: "string",
                  description: "Grey hint text inside the empty field.",
                }),
              ],
              preview: {
                select: { title: "label" },
                prepare: ({ title }) => ({ title, subtitle: "Short text" }),
              },
            }),
          ],
        }),
        defineField({
          name: "buildPrompt",
          title: "Message field label",
          type: "string",
          description: "The free-text question at the end of the form.",
          validation: (rule) => rule.required(),
        }),
        ...(
          [
            ["nameLabel", "Name"],
            ["emailLabel", "Email"],
            ["organizationLabel", "Organization"],
            ["roleLabel", "Role"],
            ["packageLabel", "Package"],
          ] as const
        ).map(([name, title]) =>
          defineField({
            name,
            title,
            type: "string",
            fieldset: "labels",
            validation: (rule) => rule.required(),
          }),
        ),
        defineField({
          name: "submitLabel",
          title: "Submit button",
          type: "string",
          fieldset: "messages",
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: "successTitle",
          title: "Success headline",
          type: "string",
          fieldset: "messages",
        }),
        defineField({
          name: "successBody",
          title: "Success text",
          type: "string",
          fieldset: "messages",
        }),
        defineField({
          name: "errorMessage",
          title: "Error message",
          type: "string",
          fieldset: "messages",
          description: 'Shown if sending fails, e.g. "Something went wrong."',
        }),
        defineField({
          name: "errorPrompt",
          title: "Text before the email address on errors",
          type: "string",
          fieldset: "messages",
          description: 'e.g. "Email us at"',
        }),
      ],
    }),

    // ── Header & footer ─────────────────────────────────────────────────
    defineField({
      name: "navigation",
      title: "Header",
      type: "object",
      group: "chrome",
      options: { columns: 2 },
      fields: [
        text("whyLabel", "Link to Why section"),
        text("workshopLabel", "Link to Workshop section"),
        text("faqLabel", "Link to FAQ"),
        text("bookLabel", "Link to Booking form"),
        text("ctaLabel", "Button label"),
      ],
    }),
    defineField({
      name: "footer",
      type: "object",
      group: "chrome",
      options: { columns: 2 },
      fields: [
        defineField({ name: "location", type: "string" }),
        defineField({
          name: "communityLabel",
          title: "Link to the community site",
          type: "string",
        }),
      ],
    }),
  ],
  preview: {
    select: { title: "segment", slug: "slug.current", language: "language" },
    prepare: ({ title, slug, language }) => ({
      title: `${title ?? "New segment page"}${language === "fi" ? " (Suomi)" : ""}`,
      subtitle: slug ? `/${language === "fi" ? "fi/" : ""}${slug}` : "No URL yet",
    }),
  },
});
