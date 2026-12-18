import { PageHero } from "@/components/sections/PageHero";
import { CallToAction } from "@/components/sections/CallToAction";
import { NewsCard } from "@/components/news/NewsCard";
import { articleCategories } from "@/content/articles";
import { getArticles } from "@/lib/wordpress";
import { pageMetadata } from "@/lib/seo";
import { ArticleList } from "./ArticleList";

export const revalidate = 3600;

export const metadata = pageMetadata({
  title: "News & Insights",
  description: "Perspectives on Africa’s energy future: oil and gas news, trends and analysis from Vrosk Energies.",
  path: "/news-and-insights/",
});

export default async function NewsPage() {
  const articles = await getArticles();
  const categories = [...articleCategories, ...articles.map((a) => a.category)].filter(
    (c, i, arr) => arr.findIndex((x) => x.slug === c.slug) === i,
  );
  const [latest] = articles;

  return (
    <>
      <PageHero
        variant="plain"
        crumbs={[{ label: "News & Insights" }]}
        label="News & Insights"
        title="Perspectives on Africa’s energy future."
        intro={<p>News, trends and analysis from across the oil and gas industry.</p>}
      />
      <section className="pt-14 lg:pt-20">
        <div className="container-x">
          {latest && (
            <div data-reveal>
              <p className="mb-4 text-[15px] text-slate">Latest</p>
              <NewsCard article={latest} variant="featured" priority />
            </div>
          )}
        </div>
      </section>
      <section className="section-y">
        <div className="container-x">
          <ArticleList articles={articles} categories={categories} />
        </div>
      </section>
      <CallToAction />
    </>
  );
}
