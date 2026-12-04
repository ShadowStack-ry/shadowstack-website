# ShadowStack Website

Marketing site for **ShadowStack** — Joensuu's clan of AI natives.

## Stack

- [Next.js 16](https://nextjs.org) (App Router, TypeScript)
- [Tailwind CSS v4](https://tailwindcss.com) + [shadcn/ui](https://ui.shadcn.com) — green theme, sharp corners
- [Geist Mono](https://vercel.com/font) typeface
- [GSAP](https://gsap.com) for the hero smile-gallery and scroll reveals
- Deployed on [Vercel](https://vercel.com) (Yoosh team)

## Development

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm run lint
```

## Structure

Single-page site composed of section components in `src/components/site/`:

- `hero.tsx` + `smile-gallery.tsx` — headline, CTA, and the infinite smile-shaped image gallery
- `vibe-jams.tsx` — what vibe coding jams are
- `feedback.tsx` — community testimonials
- `about.tsx` — what ShadowStack is
- `footer.tsx` — contact + social links

Placeholder content lives in `src/lib/` (`site.ts`, `gallery-data.ts`, `testimonials.ts`) and is meant to be rewritten. Hero images are seeded [picsum.photos](https://picsum.photos) placeholders.

## Notes

- Sanity powers the blog and the segment pages. The community home page still uses the placeholder content in `src/lib/`.
- The "Explore Events" CTA links to the ShadowStack [Luma](https://lu.ma/shadowstack) calendar.

## Segment pages (Sanity)

Paid workshop pages, one per customer segment and language, e.g. `/vibe-coding-for-entrepreneurs` and its Finnish version `/fi/vibe-coding-yrittajille`. All copy (headlines, button labels, prices, the client quote, the FAQ, the booking form's questions, header and footer text) lives in Sanity under **Segment pages** in the Studio (`/studio`). Edits show on the site within a minute.

- **New segment** (e.g. researchers): in the Studio, open an existing segment page and choose *Duplicate*, or create a new one (it starts with the shared button texts, prices and form labels filled in). Set the customer segment, language and URL, rewrite the copy, publish. URLs start with `vibe-coding-`; that prefix also lets the page past the coming-soon rewrite in `src/proxy.ts`.
- **Translations**: one document per language. Set *Language* to Suomi and *Translation of* to the English page. The two are then linked with `hreflang` tags, in the sitemap, and by the EN/FI switch in the header. Keep *Customer segment* in English so lead notifications stay consistent.
- **Search and AI answers**: each page outputs JSON-LD (organization, the workshop as a service with its prices, the FAQ), canonical and `hreflang` links. `/sitemap.xml` lists the segment pages; `/robots.txt` allows all crawlers, AI search bots included, except `/studio` and `/api`. Start every FAQ answer with a sentence that answers the question on its own.
- **Code**: schema in `src/sanity/schemaTypes/segmentPage.ts`, query and types in `src/sanity/lib/queries.ts`, routes in `src/app/[slug]/page.tsx` (English) and `src/app/fi/[slug]/page.tsx` (Finnish) sharing `src/lib/landing/segment-route.ts`, sections in `src/components/landing/`.

The booking form posts to `src/app/api/lead/route.ts`, which saves the lead to Attio (company by email domain, or by name for free-mail addresses; person by email; Outreach stage "In conversation" for new people, a note with the request), emails a notification via [Resend](https://resend.com) with Reply-To set to the lead, and posts to Slack. The request succeeds if any channel works.

Vercel env vars: `ATTIO_API_KEY` (object configuration read, records and notes read-write), `RESEND_API_KEY`, optional `SLACK_WEBHOOK_URL`, `LEAD_NOTIFY_TO` (default andrei@shadowstack.sh), `LEAD_NOTIFY_FROM` (default leads@shadowstack.sh; domain must be verified in Resend).
