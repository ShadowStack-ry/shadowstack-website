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

## Audience landing pages

Paid workshop pages tailored to one audience, e.g. `/vibe-coding-for-entrepreneurs`. Shared sections are in `src/components/landing/`; each audience is one content file in `src/lib/landing/` (copy `entrepreneurs.ts`, then add `src/app/vibe-coding-for-<audience>/page.tsx`). Prices are in `src/lib/landing/pricing.ts`. Any route starting with `/vibe-coding-for-` bypasses the coming-soon rewrite in `src/proxy.ts`.

The booking form posts to `src/app/api/lead/route.ts`, which saves the lead to Attio (company by email domain, or by name for free-mail addresses; person by email; Outreach stage "In conversation" for new people, a note with the request), emails a notification via [Resend](https://resend.com) with Reply-To set to the lead, and posts to Slack. The request succeeds if any channel works.

Vercel env vars: `ATTIO_API_KEY` (object configuration read, records and notes read-write), `RESEND_API_KEY`, optional `SLACK_WEBHOOK_URL`, `LEAD_NOTIFY_TO` (default andrei@shadowstack.sh), `LEAD_NOTIFY_FROM` (default leads@shadowstack.sh; domain must be verified in Resend).
