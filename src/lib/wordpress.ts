import "server-only";
import { localArticles, fallbackImages, type Article } from "@/content/articles";
import { decodeEntities, sanitizeHtml, stripTags } from "./sanitize";

// News & Insights are managed in WordPress (the CMS behind the current website) and read
// through its REST API. Pages are statically generated and refreshed every hour, or instantly
// via POST /api/revalidate. If WordPress is unavailable, the bundled copy is used.
const API = process.env.WORDPRESS_API_URL ?? "https://vroskenergies.com/wp-json/wp/v2";
export const ARTICLES_TAG = "articles";

type WPPost = {
  slug: string;
  date: string;
  title: { rendered: string };
  excerpt: { rendered: string };
  content: { rendered: string };
  categories: number[];
  _embedded?: {
    "wp:featuredmedia"?: { source_url?: string; alt_text?: string }[];
    "wp:term"?: { id: number; name: string; slug: string; taxonomy: string }[][];
  };
};

async function fetchFromWordPress(): Promise<Article[] | null> {
  try {
    const res = await fetch(`${API}/posts?per_page=100&_embed=wp:featuredmedia,wp:term`, {
      next: { revalidate: 3600, tags: [ARTICLES_TAG] },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return null;
    const posts = (await res.json()) as WPPost[];
    if (!Array.isArray(posts) || posts.length === 0) return null;

    return posts.map((p, i) => {
      const local = localArticles.find((a) => a.slug === p.slug);
      const term = p._embedded?.["wp:term"]?.flat().find((t) => t.taxonomy === "category");
      const media = p._embedded?.["wp:featuredmedia"]?.[0];
      const html = sanitizeHtml(p.content.rendered);
      const text = stripTags(p.content.rendered);
      const excerpt = stripTags(p.excerpt.rendered).replace(/\s*(\[…\]|…)\s*$/, "…");
      return {
        slug: p.slug,
        title: decodeEntities(p.title.rendered),
        date: p.date,
        category: term ? { slug: term.slug, name: decodeEntities(term.name) } : local?.category ?? { slug: "news", name: "News" },
        excerpt: excerpt.length > 200 ? excerpt.slice(0, 197).replace(/\s+\S*$/, "") + "…" : excerpt,
        html: html || local?.html || "",
        // Curated photography is used for the existing articles; new articles use their WordPress featured image.
        image:
          local?.image ??
          (media?.source_url ? { src: media.source_url, alt: media.alt_text || decodeEntities(p.title.rendered) } : fallbackImages[i % fallbackImages.length]),
        readingMinutes: Math.max(1, Math.round(text.split(/\s+/).length / 220)),
      } satisfies Article;
    });
  } catch {
    return null;
  }
}

export async function getArticles(): Promise<Article[]> {
  const articles = (await fetchFromWordPress()) ?? localArticles;
  return [...articles].sort((a, b) => +new Date(b.date) - +new Date(a.date));
}

export async function getArticle(slug: string): Promise<Article | undefined> {
  return (await getArticles()).find((a) => a.slug === slug);
}
