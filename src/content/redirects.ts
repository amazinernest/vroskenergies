// Permanent redirects from URLs that existed on the WordPress site (or the earlier Astro build)
// to their new homes. Every other existing URL is kept exactly as it was.
const articleSlugs = [
  "the-latest-oil-news-in-nigeria-trends-and-developments",
  "the-future-of-sustainable-energy-trends-and-innovations",
  "the-role-of-ai-in-the-oil-and-gas-industry",
  "the-latest-developments-in-the-oil-and-gas-industry",
  "oil-and-gas-history-importance-and-challenges",
];

export const legacyRedirects = [
  ...articleSlugs.map((slug) => ({
    source: `/${slug}/`,
    destination: `/news-and-insights/${slug}/`,
    permanent: true,
  })),
  { source: "/about/", destination: "/our-company-overview/", permanent: true },
  { source: "/our-operations/", destination: "/our-operation/", permanent: true },
  { source: "/category/:slug/", destination: "/news-and-insights/?category=:slug", permanent: true },
];
