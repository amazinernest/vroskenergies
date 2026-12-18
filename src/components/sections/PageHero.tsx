import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { Photo } from "@/content/media";
import { Label } from "@/components/ui/SectionHeader";

export type Crumb = { label: string; href?: string };

type Props = {
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  photo?: Photo;
  crumbs?: Crumb[];
  /** split: text left, intro right, wide image below · overlay: text over a cinematic image · plain: no image */
  variant?: "split" | "overlay" | "plain";
  children?: ReactNode;
};

export function Breadcrumbs({ crumbs, tone = "dark" }: { crumbs: Crumb[]; tone?: "dark" | "light" }) {
  const all = [{ label: "Home", href: "/" }, ...crumbs];
  return (
    <nav aria-label="Breadcrumb">
      <ol className={`flex flex-wrap items-center gap-2 text-[14px] ${tone === "light" ? "text-white/65" : "text-slate"}`}>
        {all.map((c, i) => (
          <li key={c.label} className="flex items-center gap-2">
            {c.href && i < all.length - 1 ? (
              <Link href={c.href} className={`underline-offset-4 hover:underline ${tone === "light" ? "hover:text-white" : "hover:text-ink"}`}>
                {c.label}
              </Link>
            ) : (
              <span aria-current="page">{c.label}</span>
            )}
            {i < all.length - 1 && <span aria-hidden="true">/</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function PageHero({ label, title, intro, photo, crumbs = [], variant = "split", children }: Props) {
  if (variant === "overlay" && photo)
    return (
      <section className="px-[var(--hero-inset)] pb-[var(--hero-inset)]">
        <div className="relative isolate flex min-h-[min(760px,calc(92svh-var(--header-h)))] overflow-hidden rounded-[var(--radius-media)] bg-navy text-white">
          <div className="absolute inset-x-0 -inset-y-[6%] -z-20" data-parallax="0.1">
            <Image src={photo.src} alt={photo.alt} fill priority sizes="100vw" className="object-cover" />
          </div>
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(6,20,43,0.55)_0%,rgba(6,20,43,0.35)_40%,rgba(6,20,43,0.85)_100%)]" />
          <div className="container-x flex flex-col justify-between gap-16 py-10 lg:py-14">
            <Breadcrumbs crumbs={crumbs} tone="light" />
            <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8">
                <Label tone="light">{label}</Label>
                <h1 data-split="immediate" className="t-h1 mt-6 max-w-[16ch] text-balance text-white">
                  {title}
                </h1>
              </div>
              {intro && (
                <div data-reveal data-reveal-delay="0.4" className="t-lead text-white/85 lg:col-span-4">
                  {intro}
                </div>
              )}
            </div>
            {children}
          </div>
        </div>
      </section>
    );

  return (
    <section className="pt-10 lg:pt-14">
      <div className="container-x">
        <Breadcrumbs crumbs={crumbs} />
        <div className="mt-14 grid gap-8 lg:mt-20 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Label>{label}</Label>
            <h1 data-split="immediate" className="t-h1 mt-6 max-w-[17ch] text-balance text-ink">
              {title}
            </h1>
          </div>
          {intro && (
            <div data-reveal data-reveal-delay="0.35" className="t-lead text-slate lg:col-span-4">
              {intro}
            </div>
          )}
        </div>
        {children}
      </div>
      {photo && variant === "split" && (
        <div className="mt-14 px-[var(--hero-inset)] lg:mt-20">
          <div data-reveal="mask" className="relative h-[clamp(320px,52vw,680px)] overflow-hidden rounded-[var(--radius-media)] bg-navy">
            <div className="absolute inset-x-0 -inset-y-[8%]" data-parallax="0.12">
              <Image src={photo.src} alt={photo.alt} fill priority sizes="100vw" className="object-cover" />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
