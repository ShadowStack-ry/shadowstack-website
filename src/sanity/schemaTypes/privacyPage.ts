import { defineArrayMember, defineField, defineType } from "sanity";
import { LockIcon } from "@sanity/icons";

export const PRIVACY_PAGE_LANGUAGES = [
  { title: "English", value: "en" },
  { title: "Suomi (Finnish)", value: "fi" },
];

// The privacy notice: one document per language with a fixed ID
// (privacyPage-en, privacyPage-fi), opened from "Privacy notice" in the Studio
// sidebar (src/sanity/structure.ts). English is shown at /privacy, Finnish at
// /fi/tietosuoja. The cookie banner and the page footers link to it.
export const privacyPage = defineType({
  name: "privacyPage",
  title: "Privacy notice",
  type: "document",
  icon: LockIcon,
  fields: [
    defineField({
      name: "language",
      type: "string",
      readOnly: true,
      options: {
        list: PRIVACY_PAGE_LANGUAGES,
        layout: "radio",
        direction: "horizontal",
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "title",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "intro",
      type: "text",
      rows: 3,
      description: "One or two sentences under the title.",
    }),
    defineField({
      name: "updated",
      title: "Last updated",
      type: "date",
      description:
        "Shown at the top of the page. Change it whenever the notice changes in substance.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "seoDescription",
      title: "Search description",
      type: "text",
      rows: 2,
      description: "Shown in Google and link previews.",
    }),
    defineField({
      name: "body",
      type: "array",
      of: [
        defineArrayMember({
          type: "block",
          styles: [
            { title: "Normal", value: "normal" },
            { title: "Heading", value: "h2" },
            { title: "Subheading", value: "h3" },
          ],
          lists: [
            { title: "Bullets", value: "bullet" },
            { title: "Numbered", value: "number" },
          ],
          marks: {
            decorators: [
              { title: "Strong", value: "strong" },
              { title: "Emphasis", value: "em" },
            ],
            annotations: [
              defineArrayMember({
                name: "link",
                type: "object",
                fields: [
                  defineField({
                    name: "href",
                    title: "URL",
                    type: "url",
                    description:
                      "A full address, a page on this site such as /fi/tietosuoja, or mailto:…",
                    validation: (rule) =>
                      rule.uri({
                        allowRelative: true,
                        scheme: ["http", "https", "mailto"],
                      }),
                  }),
                ],
              }),
            ],
          },
        }),
      ],
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    select: { title: "title", language: "language" },
    prepare: ({ title, language }) => ({
      title,
      subtitle: typeof language === "string" ? language.toUpperCase() : undefined,
    }),
  },
});
