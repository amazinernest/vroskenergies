# Vrosk Energies

Corporate website for a Lagos oil and gas company. Designed and developed by [E65web Studio](https://www.e65web.com.ng/).

**[Visit the live site](https://vroskenergies.com/)** | **[Read the case study](https://www.e65web.com.ng/work/vrosk-energies/)**

[![Vrosk Energies](https://raw.githubusercontent.com/amazinernest/e65web-studio/main/assets/work/vrosk-1.webp)](https://vroskenergies.com/)

Corporate website for **Vrosk Energies** (Lagos, Nigeria), rebuilt in December 2026 with film led pages, tabbed service lines and a headless news section.

- **Framework:** Next.js 15 (App Router) · React 19 · TypeScript
- **Styling:** Tailwind CSS v4 with design tokens in `src/app/globals.css`
- **Motion:** GSAP + ScrollTrigger (one motion layer: `src/components/motion/MotionProvider.tsx`), reduced-motion aware
- **Type:** Onest (variable, self-hosted)
- **Content:** company copy in `src/content/*`; News & Insights read from the existing **WordPress** CMS (headless) with a bundled fallback
- **Forms:** server-side API routes with validation, honeypot, timing check, rate limit, optional Cloudflare Turnstile, email via **Resend**
- **Hosting:** Vercel (project `vroskenergies`)

## Getting started

```bash
npm install
cp .env.example .env.local   # fill in values (see below)
npm run dev                  # http://localhost:3000
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Local development server |
| `npm run build` | Downloads background films into `public/media` (prebuild) and makes a production build |
| `npm start` | Serves the production build |
| `npm run lint` | ESLint (Next.js rules) |
| `npm run typecheck` | TypeScript, no emit |
| `npm test` | Unit tests (validation, sanitiser, redirects) |

## Environment variables

See `.env.example`. Summary:

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | yes | Canonical URL, sitemap, social previews |
| `WORDPRESS_API_URL` | yes | WordPress REST endpoint for articles |
| `REVALIDATE_SECRET` | recommended | Lets WordPress refresh articles instantly |
| `RESEND_API_KEY`, `MAIL_FROM` | for forms | Email delivery. Without them the forms show an honest “temporarily unavailable” message; they never fake success |
| `CONTACT_TO_EMAIL` | for forms | Inbox for enquiries (default `info@vroskenergies.com`) |
| `RESEND_AUDIENCE_ID` | optional | Adds newsletter subscribers to a Resend audience |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY` | recommended | Cloudflare Turnstile spam protection on the contact form |

## Deployment (Vercel)

1. Every push to a branch other than `main` creates a **preview** deployment.
2. Add the environment variables in Vercel → *vroskenergies* → Settings → Environment Variables (Preview and Production).
3. Merging into `main` deploys to production. **Do not merge until the company has approved the preview and the items in `docs/OUTSTANDING.md` are resolved.**
4. `vercel.json` sets the framework to Next.js (the project was previously configured for Astro).
5. To go live on `vroskenergies.com`: move WordPress to a subdomain (e.g. `cms.vroskenergies.com`), update `WORDPRESS_API_URL`, then point the domain at Vercel. Legacy URLs are preserved or permanently redirected (`src/content/redirects.ts`).

## Project structure

```
src/
  app/                 routes (one folder per page), API routes, sitemap, robots, OG image
  components/
    layout/            Header (mega menus), MobileMenu, Footer, Logo
    home/              Homepage sections (Hero, ServiceExplorer, Impact, …)
    sections/          Reusable page sections (PageHero, CallToAction, RelatedLinks, templates)
    media/             VideoBackground / VideoPlayer
    forms/             ContactForm, NewsletterForm
    news/              NewsCard
    motion/            MotionProvider (GSAP)
    ui/                Button, SectionHeader, Media
  content/             All business content and media references (edit here)
  lib/                 WordPress client, sanitiser, validation, SEO helpers, mail
docs/                  Content editing guide, QA report, outstanding items, screenshots
```

More: [docs/CONTENT-EDITING.md](docs/CONTENT-EDITING.md) · [docs/QA-REPORT.md](docs/QA-REPORT.md) · [docs/OUTSTANDING.md](docs/OUTSTANDING.md)

## Hosting on cPanel (static version)

`bash scripts/build-static.sh` produces `dist/vrosk-energies-website.zip`: a fully static copy of the site (HTML, CSS, JS) plus PHP scripts in `api/` that send the contact and newsletter forms with your hosting’s mail. Extract it into `public_html`. Redirects, the 404 page and caching are handled by the included `.htaccess`. News articles are baked in at build time, so rebuild and re-upload after publishing new articles in WordPress.
