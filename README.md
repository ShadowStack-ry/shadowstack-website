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

- A Sanity CMS integration is planned but **not yet wired up**.
- The "Explore Events" CTA links to the ShadowStack [Luma](https://lu.ma/shadowstack) calendar.

## /4-orgs — workshops for organizations

Sales page for the paid vibe coding (Lovable) workshops: `src/app/4-orgs/page.tsx`, sections in `src/components/orgs/`, all editable content (prices, included items, references, open slots) in `src/lib/orgs.ts`.

The booking/call form posts to `src/app/api/4-orgs/lead/route.ts`, which writes to Attio: upserts the company (by email domain) and the person (by email), sets new people to Outreach stage "In conversation", and adds a note with the request. It also emails a notification to us via [Resend](https://resend.com), with Reply-To set to the lead. Vercel env vars: `ATTIO_API_KEY` (object configuration read, records and notes read-write), `RESEND_API_KEY`, optional `LEAD_NOTIFY_TO` (default andrei@shadowstack.sh) and `LEAD_NOTIFY_FROM` (default leads@shadowstack.sh; the domain must be verified in Resend). Optional `SLACK_WEBHOOK_URL` (Slack incoming webhook) posts each lead to a channel. The request succeeds if any channel works. The page is excluded from the coming-soon rewrite in `src/proxy.ts`.
