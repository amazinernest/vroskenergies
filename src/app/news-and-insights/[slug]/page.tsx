import Image from "next/image";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/sections/PageHero";
import { CallToAction } from "@/components/sections/CallToAction";
import { NewsCard, formatDate } from "@/components/news/NewsCard";
import { Button } from "@/components/ui/Button";
import { site } from "@/content/site";
import { getArticle, getArticles } from "@/lib/wordpress";
import { absoluteUrl, JsonLd, pageMetadata } from "@/lib/seo";
import { ShareButtons } from "./ShareButtons";

export const revalidate = 3600;
export const dynamicParams = true;

export async function generateStaticParams() {
  return (await getArticles()).map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const a = await getArticle((await params).slug);
  if (!a) return {};
  return pageMetadata({ title: a.title, description: a.excerpt, path: `/news-and-insights/${a.slug}/`, image: a.image.src, type: "article" });
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const articles = await getArticles();
  const article = articles.find((a) => a.slug === slug);
  if (!article) notFound();

  const url = absoluteUrl(`/news-and-insights/${article.slug}/`);
  const relatedArticles = [
    ...articles.filter((a) => a.slug !== slug && a.category.slug === article.category.slug),
    ...articles.filter((a) => a.slug !== slug && a.category.slug !== article.category.slug),
  ].slice(0, 3);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: article.title,
          description: article.excerpt,
          datePublished: article.date,
          dateModified: article.date,
          image: [article.image.src.startsWith("http") ? article.image.src : absoluteUrl(article.image.src)],
          mainEntityOfPage: url,
          articleSection: article.category.name,
          author: { "@type": "Organization", name: site.name, url: site.url },
          publisher: { "@type": "Organization", name: site.name, logo: { "@type": "ImageObject", url: absoluteUrl("/brand/vrosk-logo.png") } },
        }}
      />
      <article>
        <header className="pt-10 lg:pt-14">
          <div className="container-x">
            <Breadcrumbs crumbs={[{ label: "News & Insights", href: "/news-and-insights/" }, { label: article.title }]} />
            <div className="mx-auto mt-14 max-w-[900px] text-center lg:mt-20">
              <p className="flex flex-wrap items-center justify-center gap-3 text-[15px] text-slate">
                <span className="inline-flex items-center gap-2 rounded-full bg-linen px-3 py-1 text-[13px] text-ink">
                  <span aria-hidden="true" className="size-1.5 rounded-full bg-brand-green" />
                  {article.category.name}
                </span>
                <time dateTime={article.date}>{formatDate(article.date)}</time>
                <span aria-hidden="true">·</span>
                <span>{article.readingMinutes} min read</span>
              </p>
              <h1 data-split="immediate" className="t-h1 mt-8 text-balance text-ink">
                {article.title}
              </h1>
            </div>
          </div>
          <div className="mt-14 px-[var(--hero-inset)] lg:mt-20">
            <div data-reveal="mask" className="relative mx-auto h-[clamp(280px,48vw,640px)] max-w-[1428px] overflow-hidden rounded-[var(--radius-media)] bg-navy">
              <Image src={article.image.src} alt={article.image.alt} fill priority sizes="100vw" className="object-cover" />
            </div>
          </div>
        </header>

        <div className="container-x section-y grid gap-12 lg:grid-cols-12">
          <aside className="order-2 lg:order-1 lg:col-span-3">
            <div className="space-y-8 lg:sticky lg:top-[calc(var(--header-h)+40px)]">
              <ShareButtons url={url} title={article.title} />
              <Button href="/news-and-insights/" variant="outline">
                All insights
              </Button>
            </div>
          </aside>
          <div className="prose-vrosk order-1 lg:order-2 lg:col-span-7 lg:col-start-5" dangerouslySetInnerHTML={{ __html: article.html }} />
        </div>
      </article>

      {relatedArticles.length > 0 && (
        <section aria-labelledby="related" className="section-y bg-linen">
          <div className="container-x">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <h2 id="related" className="t-h2 text-ink">
                Related insights.
              </h2>
              <Button href="/news-and-insights/">View All Insights</Button>
            </div>
            <ul className="mt-12 grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-3" data-stagger>
              {relatedArticles.map((a) => (
                <li key={a.slug} data-reveal>
                  <NewsCard article={a} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
      <CallToAction topColor={relatedArticles.length ? "var(--color-linen)" : "#ffffff"} />
    </>
  );
}
