import Image from "next/image";
import Link from "next/link";
import type { Photo } from "@/content/media";
import { ArrowSwap } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";

export type RelatedItem = { title: string; text: string; href: string; photo: Photo; eyebrow?: string };

/** “Continue exploring” cards used at the foot of inner pages. */
export function RelatedLinks({ label = "Continue exploring", title, items }: { label?: string; title: string; items: RelatedItem[] }) {
  return (
    <section aria-label={label} className="section-y bg-linen">
      <div className="container-x">
        <SectionHeader label={label} title={title} />
        <ul className={`mt-12 grid gap-4 lg:mt-16 ${items.length >= 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`} data-stagger>
          {items.map((it) => (
            <li key={it.href} data-reveal>
              <Link href={it.href} className="group flex h-full flex-col rounded-[var(--radius-media)] bg-white p-2 transition-shadow duration-500 hover:shadow-[0_24px_60px_-30px_rgba(6,20,43,0.35)]">
                <span className="img-zoom relative block aspect-[16/10] overflow-hidden rounded-[10px] bg-navy">
                  <Image src={it.photo.src} alt="" fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
                </span>
                <span className="flex flex-1 flex-col p-5">
                  {it.eyebrow && <span className="text-[13px] text-green-deep">{it.eyebrow}</span>}
                  <span className="mt-1 flex items-start justify-between gap-4">
                    <span className="text-[22px] leading-tight tracking-[-0.04em] text-ink">{it.title}</span>
                    <span className="mt-1 shrink-0 text-ink">
                      <ArrowSwap size={18} />
                    </span>
                  </span>
                  <span className="mt-3 text-[15px] leading-[1.55] text-slate">{it.text}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
