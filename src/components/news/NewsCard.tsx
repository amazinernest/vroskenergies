import Image from "next/image";
import Link from "next/link";
import type { Article } from "@/content/articles";
import { ArrowSwap } from "@/components/ui/Button";

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "Africa/Lagos" });

/** featured: large navy card (image left / text right). compact: white card. stacked: image on top. */
export function NewsCard({ article, variant = "stacked", priority }: { article: Article; variant?: "featured" | "compact" | "stacked"; priority?: boolean }) {
  const href = `/news-and-insights/${article.slug}/`;
  const meta = (light: boolean) => (
    <span className={`flex flex-wrap items-center gap-3 text-[14px] ${light ? "text-white/65" : "text-slate"}`}>
      <time dateTime={article.date}>{formatDate(article.date)}</time>
      <span aria-hidden="true">·</span>
      <span>{article.readingMinutes} min read</span>
    </span>
  );
  const chip = (light: boolean) => (
    <span className={`inline-flex w-fit items-center gap-2 rounded-full px-3 py-1 text-[13px] ${light ? "bg-white/10 text-white" : "bg-linen text-ink"}`}>
      <span aria-hidden="true" className="size-1.5 rounded-full bg-brand-green" />
      {article.category.name}
    </span>
  );

  if (variant === "featured")
    return (
      <Link href={href} className="group grid overflow-hidden rounded-[var(--radius-media)] bg-navy p-2 text-white md:grid-cols-2">
        <span className="img-zoom relative block aspect-[16/11] overflow-hidden rounded-[10px] md:aspect-auto md:min-h-[440px]">
          <Image src={article.image.src} alt={article.image.alt} fill sizes="(min-width: 768px) 640px, 100vw" priority={priority} className="object-cover" />
        </span>
        <span className="flex flex-col justify-between gap-10 p-6 lg:p-10">
          {meta(true)}
          <span className="block">
            {chip(true)}
            <span className="mt-5 block text-[clamp(1.6rem,1.2rem+1.2vw,2.25rem)] leading-[1.15] tracking-[-0.045em]">{article.title}</span>
            <span className="mt-4 block max-w-[52ch] text-[16px] leading-[1.6] text-white/70">{article.excerpt}</span>
            <span className="mt-8 inline-flex items-center gap-2 text-[15px] text-brand-green">
              Read article <ArrowSwap size={16} />
            </span>
          </span>
        </span>
      </Link>
    );

  if (variant === "compact")
    return (
      <Link href={href} className="group grid h-full grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] gap-5 rounded-[var(--radius-media)] bg-white p-2 pr-5 transition-shadow duration-500 hover:shadow-[0_20px_50px_-25px_rgba(6,20,43,0.3)]">
        <span className="img-zoom relative block min-h-[200px] overflow-hidden rounded-[10px]">
          <Image src={article.image.src} alt={article.image.alt} fill sizes="(min-width: 768px) 280px, 45vw" className="object-cover" />
        </span>
        <span className="flex flex-col justify-between gap-6 py-4">
          {meta(false)}
          <span className="block">
            {chip(false)}
            <span className="mt-4 block text-[20px] leading-[1.25] tracking-[-0.035em] text-ink transition-colors group-hover:text-green-deep">{article.title}</span>
          </span>
          <span className="inline-flex items-center gap-2 text-[15px] text-ink">
            Read <ArrowSwap size={16} />
          </span>
        </span>
      </Link>
    );

  return (
    <Link href={href} className="group flex h-full flex-col">
      <span className="img-zoom relative block aspect-[16/11] overflow-hidden rounded-[var(--radius-media)] bg-navy">
        <Image src={article.image.src} alt={article.image.alt} fill sizes="(min-width: 1024px) 420px, (min-width: 640px) 50vw, 100vw" priority={priority} className="object-cover" />
      </span>
      <span className="mt-5 flex flex-1 flex-col">
        <span className="flex items-center justify-between gap-3">
          {chip(false)}
          <time dateTime={article.date} className="text-[14px] text-slate">{formatDate(article.date)}</time>
        </span>
        <span className="mt-4 block text-[22px] leading-[1.25] tracking-[-0.04em] text-ink transition-colors group-hover:text-green-deep">{article.title}</span>
        <span className="mt-3 line-clamp-3 block text-[15px] leading-[1.6] text-slate">{article.excerpt}</span>
        <span className="mt-auto inline-flex items-center gap-2 pt-5 text-[15px] text-ink">
          Read article <ArrowSwap size={16} />
        </span>
      </span>
    </Link>
  );
}
