# Editing content

## News & Insights (no code needed)

Articles are managed in **WordPress**, exactly as today.

1. Log in to WordPress and create or edit a post. Set a **category** and a **featured image**.
2. Publish. The website picks up changes within an hour automatically.
3. To publish instantly, have WordPress call the site after publishing (e.g. the free *WP Webhooks* plugin, trigger “post published”):
   `POST https://<site>/api/revalidate?secret=<REVALIDATE_SECRET>`

New articles appear in the listing, search, category filters, related articles and the sitemap. Their URLs are `/news-and-insights/<post-slug>/`.

If WordPress is ever unreachable, the site falls back to the copy in `src/content/articles.ts`, so pages never break.

## Company pages

All other copy lives in plain TypeScript files in `src/content/`. Edit the text between the quotes and redeploy (push to GitHub).

| File | Controls |
| --- | --- |
| `site.ts` | Address, email, phone, vision, mission, leadership quote, hero business areas, product range, social links |
| `company.ts` | Overview, Our Business, Operations, Core Values, Roadmap, Competence |
| `services.ts` | The seven service areas and twelve service lines, with their photos |
| `team.ts` | Management team names, roles and biographies |
| `sustainability.ts` | CSR, Environmental Risk, HSE |
| `partners.ts` | Krosk, Zrosk, Trosk, with logos, links and figures |
| `navigation.ts` | Menus and footer links |
| `media.ts` | Every photograph and film used on the site |

### Adding management portraits

1. Save a portrait (at least 800×1000px) as `public/team/<name>.jpg`.
2. In `src/content/team.ts`, add `photo: "/team/<name>.jpg"` to that person.
   The card switches from initials to the photo automatically.

### Adding social media links

In `src/content/site.ts`, fill `socials`, e.g.
`socials: [{ label: "LinkedIn", href: "https://www.linkedin.com/company/…" }]`.

### Replacing photography

Edit `src/content/media.ts`. Use a URL from `images.unsplash.com` or place a file in `public/assets/` and reference it as `/assets/<file>`. Images are resized and converted to AVIF/WebP automatically.
