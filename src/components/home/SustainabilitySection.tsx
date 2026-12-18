"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Plus } from "lucide-react";
import type { SustainabilityArea } from "@/content/sustainability";
import { ArrowSwap } from "@/components/ui/Button";

/** Large interactive rows (reference “Where We Create Impact”), each expandable to show commitments. */
export function SustainabilityRows({ areas }: { areas: SustainabilityArea[] }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <ul className="mt-12 lg:mt-16" data-stagger>
      {areas.map((a, i) => {
        const isOpen = open === i;
        return (
          <li key={a.slug} data-reveal className="group border-t border-mist py-8 last:border-b lg:py-10">
            <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
              <div className="flex items-start gap-4 lg:col-span-4">
                <span aria-hidden="true" className="mt-2 text-brand-green">✦</span>
                <div>
                  <span className="block text-[13px] tabular-nums text-slate">{a.number}</span>
                  <h3 className="mt-1 t-h3 text-ink">
                    <Link href={`/${a.slug}/`} className="transition-colors hover:text-green-deep">
                      {a.title}
                    </Link>
                  </h3>
                </div>
              </div>
              <Link href={`/${a.slug}/`} tabIndex={-1} aria-hidden="true" className="img-zoom relative block aspect-[16/10] overflow-hidden rounded-[var(--radius-media)] bg-navy lg:col-span-4">
                <Image src={a.photo.src} alt="" fill sizes="(min-width: 1024px) 30vw, 100vw" className="object-cover" />
              </Link>
              <div className="flex flex-col justify-end lg:col-span-4">
                <p className="text-[17px] leading-[1.6] text-slate">{a.summary}</p>
                <div className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[var(--ease-out-expo)] ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                  <ul id={`commitments-${a.slug}`} className="overflow-hidden">
                    {a.commitments?.map((c) => (
                      <li key={c} className="flex gap-2.5 pt-3 text-[15px] leading-snug text-ink first:pt-5">
                        <span aria-hidden="true" className="mt-[7px] size-1.5 shrink-0 rounded-full bg-brand-green" />
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`commitments-${a.slug}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="inline-flex items-center gap-2 text-[15px] text-ink"
                  >
                    <span className="flex size-8 items-center justify-center rounded-full border border-mist transition-colors hover:border-ink">
                      <Plus size={16} strokeWidth={1.6} aria-hidden="true" className={`transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`} />
                    </span>
                    {isOpen ? "Hide commitments" : "Our commitments"}
                  </button>
                  <Link href={`/${a.slug}/`} className="group/l inline-flex items-center gap-2 text-[15px] text-green-deep">
                    <span className="underline-offset-4 group-hover/l:underline">Read more<span className="sr-only"> about {a.title}</span></span>
                    <ArrowSwap size={16} />
                  </Link>
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
