# Testing and quality assurance report

Date: 18 December 2026 · Branch: `redesign-nextjs` · Preview: `https://vroskenergies-git-redesign-nextjs-amazinernests-projects.vercel.app` (Vercel login required, because the project has Vercel Authentication enabled for previews)

## 1. Build and code quality

| Check | Result |
| --- | --- |
| `npm run build` (Next.js 15.5) | ✅ 42 routes generated, no errors (locally and on Vercel) |
| `npm run typecheck` | ✅ No errors |
| `npm run lint` | ✅ No warnings or errors |
| `npm test` | ✅ 7/7 passing (form validation, HTML sanitiser, entity decoding, legacy redirects) |
| First-load JS | 103 kB shared · homepage 118 kB · GSAP loaded after first paint |

## 2. Reference comparison (Devora Home V1, 1440px)

Measured on the reference with the browser inspector, then reproduced:

| Property | Reference | Vrosk build |
| --- | --- | --- |
| Hero heading | Onest 80/80px, −5px tracking, weight 400 | Onest, fluid 41–88px (82px at 1440), line-height 1, −0.0625em |
| Section H2 | 64/70.4px, −4px | fluid 36–64px, 1.1, −0.0625em |
| Header | ~88px, logo left, nav centre, outlined button right | 88px desktop / 72px mobile, same arrangement |
| Hero container | 6px inset, 12px radius, full-height video | identical |
| Content width | 1280px (1320 + 20px padding) | 1280px |
| Buttons | 48px tall, 10px radius, 12×24px padding | identical |
| Section rhythm | 120px | fluid 80–120px |
| Alternate surfaces | navy #102A3A, linen #F4EEE7 | Vrosk navy #0A1D3A, off-white #F4F2EE |

Section mapping: Challenges → *Built across the value chain* cards · Core Solutions → interactive Service Explorer · Measurable Impact → *Delivering energy…* (counts of published content only, no invented figures) · Client Perspective → leadership quote (genuine quotation, no portrait) · Where We Create Impact → expandable Sustainability rows · Insights → News & Insights · closing CTA with film → *Let’s power what comes next*. Devora’s FAQ section was not reproduced, as there is no verified FAQ content.

Screenshots from the live preview are in `docs/screenshots/`.

## 3. Functional checks (live preview)

| Feature | Result |
| --- | --- |
| Hero film | ✅ Served from `/media` (downloaded at build), autoplays muted and inline, pause/play button works |
| Hero business panel | ✅ Cycles through five areas with a progress bar; pauses on hover/focus; buttons select an area |
| Desktop mega menus | ✅ Open on hover and click, close on Escape, keyboard focusable |
| Mobile menu | ✅ Full-screen, animated, expandable submenus, focus trapped, Escape and close button work, Contact button |
| Service Explorer | ✅ Tabs switch image and copy without reloading, arrow/Home/End keys; accordion on mobile |
| Sustainability rows | ✅ Expand and collapse commitments |
| Management profiles | ✅ Open in a native modal dialog, close on Escape, backdrop click or button |
| Scroll animations | ✅ All reveal elements complete (verified programmatically: 0 left hidden on home, roadmap and team pages) |
| Contact form | ✅ Client and server validation (server returns 422 with field errors); `?service=` preselects the enquiry type; honeypot and timing check. Delivery returns an honest 503 until Resend is configured. A full live submission was not sent from the preview (no email provider configured yet). |
| Newsletter | ✅ Validation, loading, success and error states; server returns 422 for invalid email; 503 until configured |
| `/api/revalidate` | ✅ Rejects requests without the secret (401) |
| News & Insights | ✅ Search, category filter, pagination, URL state; article pages with share links, related articles |
| Legacy URLs | ✅ Old article URLs and `/about/` permanently redirect (unit tested) |
| 404 | ✅ Custom page, returns HTTP 404 |

## 4. Responsive checks

Automated check of 19 representative pages at **320, 375, 390, 430, 768, 1024, 1280, 1440 and 1920px** (171 page loads): no horizontal overflow, no off-screen elements, exactly one H1 per page, no runtime errors. One issue was found and fixed: at 320px the header Contact button overflowed. Mobile layouts were also inspected visually at 390px (hero, services accordion, menu).

## 5. Lighthouse (measured honestly)

Measured locally with Lighthouse 12 against the production build. External photos and films can’t load in the test container, which causes the `errors-in-console` failure on Best Practices; that will not occur on the live site.

| Page | Preset | Perf | A11y | Best Pr. | SEO |
| --- | --- | --- | --- | --- | --- |
| Home | Desktop | 99 | 100 | 96* | 100 |
| Home | Mobile | 68–82 (varies run to run) | 100 | 96* | 100 |
| Service detail | Mobile | 90 | 100 | 96* | 100 |
| Management team | Mobile | 88 | 100 | 96* | 100 |
| Article | Mobile | 87 | 100 | 96* | 100 |
| Sustainability | Mobile | 90 | 100 | 96* | 100 |

\* caused only by blocked external images in the test environment.

Mobile performance on the homepage is below the 90 target in this environment (simulated slow 4G and 4× CPU on a 2-core container; results vary ±15 between runs). Main cost: hydration of a long, interactive page. **Re-measure with PageSpeed Insights once the site is public** (preview protection prevents that now). If still below 90, next steps: lazy-hydrate below-the-fold interactive sections and reduce hero film bitrate.

## 6. Accessibility

WCAG 2.2 AA practices: semantic landmarks, skip link, single H1, visible focus rings, keyboard-operable menus/tabs/dialogs, `aria-expanded`/`aria-current`/`aria-selected`, labelled form fields with linked error messages, live regions for form status, alt text, 44px+ touch targets, contrast-checked colours (green text uses an accessible darker green), `prefers-reduced-motion` respected (no autoplay, no animations).

## 7. Known limitations

See `docs/OUTSTANDING.md`.
