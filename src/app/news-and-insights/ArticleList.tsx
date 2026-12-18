"use client";

import { useEffect, useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import type { Article } from "@/content/articles";
import { NewsCard } from "@/components/news/NewsCard";

const PAGE_SIZE = 6;

/** Search, category filter and pagination, with state mirrored to the URL so results are shareable. */
export function ArticleList({ articles, categories }: { articles: Article[]; categories: { slug: string; name: string }[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [page, setPage] = useState(1);

  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    setQuery(p.get("q") ?? "");
    setCategory(p.get("category") ?? "all");
    setPage(Math.max(1, Number(p.get("page")) || 1));
  }, []);

  useEffect(() => {
    const p = new URLSearchParams();
    if (query) p.set("q", query);
    if (category !== "all") p.set("category", category);
    if (page > 1) p.set("page", String(page));
    const qs = p.toString();
    window.history.replaceState(null, "", qs ? `?${qs}` : window.location.pathname);
  }, [query, category, page]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter(
      (a) =>
        (category === "all" || a.category.slug === category) &&
        (!q || `${a.title} ${a.excerpt} ${a.category.name}`.toLowerCase().includes(q)),
    );
  }, [articles, query, category]);

  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const current = Math.min(page, pages);
  const shown = filtered.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);
  const used = categories.filter((c) => articles.some((a) => a.category.slug === c.slug));

  function go(n: number) {
    setPage(n);
    document.getElementById("articles")?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }

  return (
    <div id="articles" className="scroll-mt-[calc(var(--header-h)+24px)]">
      <div className="flex flex-col gap-5 border-b border-mist pb-8 lg:flex-row lg:items-center lg:justify-between">
        <div role="group" aria-label="Filter by category" className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
          {[{ slug: "all", name: "All insights" }, ...used].map((c) => (
            <button
              key={c.slug}
              type="button"
              aria-pressed={category === c.slug}
              onClick={() => {
                setCategory(c.slug);
                setPage(1);
              }}
              className={`min-h-11 shrink-0 rounded-full border px-4 text-[15px] transition-colors ${
                category === c.slug ? "border-navy bg-navy text-white" : "border-mist text-ink hover:border-ink"
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>
        <div className="relative w-full lg:max-w-[340px]">
          <label htmlFor="article-search" className="sr-only">
            Search insights
          </label>
          <Search size={18} aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate" />
          <input
            id="article-search"
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
            placeholder="Search insights"
            className="h-12 w-full rounded-[var(--radius-button)] border border-mist bg-white pl-11 pr-11 text-base text-ink placeholder:text-slate focus:border-navy focus:outline-none"
          />
          {query && (
            <button type="button" onClick={() => setQuery("")} className="absolute right-2 top-1/2 flex size-9 -translate-y-1/2 items-center justify-center rounded-full text-slate hover:text-ink">
              <X size={16} aria-hidden="true" />
              <span className="sr-only">Clear search</span>
            </button>
          )}
        </div>
      </div>

      <p role="status" aria-live="polite" className="mt-6 text-[15px] text-slate">
        {filtered.length === 0 ? "No insights match your search." : `Showing ${shown.length} of ${filtered.length} insight${filtered.length === 1 ? "" : "s"}`}
      </p>

      {shown.length > 0 ? (
        <ul className="mt-8 grid gap-x-5 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((a, i) => (
            <li key={a.slug} className="animate-[fade-up_600ms_var(--ease-out-expo)_both]" style={{ animationDelay: `${i * 60}ms` }}>
              <NewsCard article={a} priority={i < 3} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-8 rounded-[var(--radius-media)] bg-linen p-10 text-center">
          <p className="t-h4 text-ink">Nothing found</p>
          <p className="mt-2 text-slate">Try a different search term or category.</p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCategory("all");
            }}
            className="mt-6 rounded-[var(--radius-button)] border border-navy px-5 py-3 text-[15px] text-navy hover:bg-navy hover:text-white"
          >
            Clear filters
          </button>
        </div>
      )}

      {pages > 1 && (
        <nav aria-label="Pagination" className="mt-16 flex items-center justify-center gap-2">
          <button type="button" disabled={current === 1} onClick={() => go(current - 1)} className="h-11 rounded-[var(--radius-button)] border border-mist px-4 text-[15px] disabled:opacity-40">
            Previous
          </button>
          {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
            <button
              key={n}
              type="button"
              aria-current={n === current ? "page" : undefined}
              onClick={() => go(n)}
              className={`size-11 rounded-[var(--radius-button)] text-[15px] ${n === current ? "bg-navy text-white" : "border border-mist text-ink hover:border-ink"}`}
            >
              {n}
            </button>
          ))}
          <button type="button" disabled={current === pages} onClick={() => go(current + 1)} className="h-11 rounded-[var(--radius-button)] border border-mist px-4 text-[15px] disabled:opacity-40">
            Next
          </button>
        </nav>
      )}
    </div>
  );
}
