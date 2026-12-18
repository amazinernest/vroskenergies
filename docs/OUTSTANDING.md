# Outstanding items before launch

## Credentials and services (needed for forms)

- [ ] **Resend account** with `vroskenergies.com` verified as a sending domain. Set `RESEND_API_KEY` and `MAIL_FROM` in Vercel. Until then the contact and newsletter forms validate input but respond “temporarily unavailable” (by design, so they never pretend to send).
- [ ] **Cloudflare Turnstile** keys (`NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY`) for spam protection.
- [ ] Optional: `RESEND_AUDIENCE_ID` to collect newsletter subscribers in Resend.
- [ ] `REVALIDATE_SECRET` and a WordPress webhook for instant article publishing.

## Content to confirm with Vrosk Energies

- [ ] **Phone number.** The current site lists `631-696-7601` (a US-style number). Confirm or replace in `src/content/site.ts`.
- [ ] **Social media links.** The current site shows Facebook, Twitter and LinkedIn icons without working links, so none are published. Supply URLs.
- [ ] **Management portraits.** None exist on the current site. The previous repository’s “team” images were stock photos and have been removed. Supply approved portraits.
- [ ] **Name spellings.** “Adeleke Alex-Adedipe” (site also says “Adekele”) and “Anthony Ogbebor” (site also says “Ogbedor”).
- [ ] **Core value descriptions.** The current site lists only the five value names; the one-line descriptions are new copy for approval.
- [ ] **Partner figures** (₦15tn+, $150m, $200m+) are quoted from the current site; confirm they are still current.
- [ ] **Trosk logo and website.** None published; Trosk is shown as a typographic wordmark with no external link.
- [ ] **Legal pages.** Privacy Policy and Terms of Use are drafts, marked on-page and excluded from search engines. They need legal review.
- [ ] **Articles.** The five existing articles (16 May 2023) are kept word for word. Consider newer content.

## Media

- [ ] Photography is licensed stock from Unsplash and is illustrative only; it does not depict Vrosk-owned assets. Replace with original Vrosk photography where available.
- [ ] Background films (Pexels licence) are copied into the deployment at build time. For long-term robustness, consider hosting them in Vercel Blob or a video CDN.

## Go-live

- [ ] Approve the preview deployment.
- [ ] Move WordPress to a subdomain, update `WORDPRESS_API_URL`, point `vroskenergies.com` to Vercel.
- [ ] Merge `redesign-nextjs` into `main` (production) only with explicit approval.
