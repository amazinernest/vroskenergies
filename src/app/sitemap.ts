import type { MetadataRoute } from "next";
import { serviceGroups } from "@/content/services";
import { site } from "@/content/site";
import { getArticles } from "@/lib/wordpress";

export const revalidate = 3600;

const staticPaths = [
  "/", "/our-company-overview/", "/our-business/", "/our-operation/", "/our-core-values/", "/our-products-services/",
  "/our-roadmap/", "/our-competence/", "/management-team/", "/sustainability/", "/community-relations-csr/",
  "/environmental-risks/", "/health-safety-environment/", "/partners/", "/krosk-partners-limited/", "/zrosk/", "/trosk/",
  "/news-and-insights/", "/contact-us/",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const articles = await getArticles();
  const url = (p: string) => new URL(p, site.url).toString();
  return [
    ...staticPaths.map((p) => ({ url: url(p), changeFrequency: "monthly" as const, priority: p === "/" ? 1 : 0.7 })),
    ...serviceGroups.map((g) => ({ url: url(`/our-products-services/${g.slug}/`), changeFrequency: "monthly" as const, priority: 0.6 })),
    ...articles.map((a) => ({ url: url(`/news-and-insights/${a.slug}/`), lastModified: new Date(a.date), changeFrequency: "yearly" as const, priority: 0.5 })),
  ];
}
