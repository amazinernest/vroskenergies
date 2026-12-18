"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { Plus } from "lucide-react";
import type { ServiceGroup } from "@/content/services";
import { ArrowSwap, buttonClass } from "@/components/ui/Button";

const tabLabel: Record<string, string> = {
  "petroleum-products": "Petroleum Products",
  "product-sourcing-and-trading": "Sourcing & Trading",
  "gas-sales": "Gas Sales",
  "crude-sales-and-brokerage": "Crude & Brokerage",
  "risk-management-and-derivatives": "Risk & Derivatives",
  "storage-shipping-and-deliveries": "Storage & Shipping",
  "marginal-field-and-asset-acquisition": "Asset Acquisition",
};

/** Interactive services: tabs with a changing image panel on desktop, an accordion on mobile. */
export function ServiceExplorer({ groups }: { groups: ServiceGroup[] }) {
  const [active, setActive] = useState(0);
  const [openMobile, setOpenMobile] = useState<number | null>(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  function onKey(e: React.KeyboardEvent, i: number) {
    const keys: Record<string, number> = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: groups.length - 1 };
    if (!(e.key in keys)) return;
    e.preventDefault();
    const next = (keys[e.key] + groups.length) % groups.length;
    setActive(next);
    tabs.current[next]?.focus();
    tabs.current[next]?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }

  const g = groups[active];
  return (
    <>
      {/* Desktop / tablet */}
      <div className="hidden md:block">
        <div role="tablist" aria-label="Products and services" className="-mx-1 flex snap-x gap-1.5 overflow-x-auto px-1 pb-1 [scrollbar-width:none]">
          {groups.map((grp, i) => (
            <button
              key={grp.slug}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              role="tab"
              id={`tab-${grp.slug}`}
              aria-selected={i === active}
              aria-controls="service-panel"
              tabIndex={i === active ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={(e) => onKey(e, i)}
              className={`relative min-w-[150px] flex-1 snap-start whitespace-nowrap rounded-t-[10px] px-4 py-4 text-[15px] tracking-[-0.01em] transition-colors duration-300 lg:text-base ${
                i === active ? "bg-navy-2 text-white" : "bg-white/[0.04] text-white/60 hover:bg-white/[0.08] hover:text-white"
              }`}
            >
              {tabLabel[grp.slug] ?? grp.short}
              <span aria-hidden="true" className={`absolute inset-x-4 bottom-0 h-[2px] origin-left bg-brand-green transition-transform duration-500 ease-[var(--ease-out-expo)] ${i === active ? "scale-x-100" : "scale-x-0"}`} />
            </button>
          ))}
        </div>

        <div
          id="service-panel"
          role="tabpanel"
          aria-labelledby={`tab-${g.slug}`}
          className="grid min-h-[520px] grid-cols-12 gap-8 rounded-b-[var(--radius-media)] rounded-tr-[var(--radius-media)] bg-navy-2 p-6 lg:gap-12 lg:p-10"
        >
          <div className="relative col-span-6 min-h-[360px] overflow-hidden rounded-[10px] bg-navy">
            {groups.map((grp, i) => (
              <Image
                key={grp.slug}
                src={grp.photo.src}
                alt={i === active ? grp.photo.alt : ""}
                fill
                sizes="(min-width: 1280px) 600px, 50vw"
                className={`object-cover transition-[opacity,transform] duration-[900ms] ease-[var(--ease-out-expo)] ${i === active ? "scale-100 opacity-100" : "scale-[1.06] opacity-0"}`}
              />
            ))}
          </div>
          <div key={g.slug} className="col-span-6 flex flex-col justify-end">
            <p className="animate-[fade-up_600ms_var(--ease-out-expo)_both] text-[15px] tabular-nums text-brand-green">{g.number}</p>
            <h3 className="mt-4 animate-[fade-up_700ms_var(--ease-out-expo)_60ms_both] t-h3 text-white">{g.title}</h3>
            <p className="mt-4 max-w-[46ch] animate-[fade-up_700ms_var(--ease-out-expo)_120ms_both] text-[17px] leading-[1.6] text-white/75">{g.summary}</p>
            {g.products && (
              <ul className="mt-6 flex animate-[fade-up_700ms_var(--ease-out-expo)_180ms_both] flex-wrap gap-2" aria-label="Products">
                {g.products.map((p) => (
                  <li key={p} className="rounded-full border border-white/15 px-3 py-1 text-[13px] text-white/80">
                    {p}
                  </li>
                ))}
              </ul>
            )}
            <div className="mt-8 animate-[fade-up_700ms_var(--ease-out-expo)_240ms_both]">
              <Link href={`/our-products-services/${g.slug}/`} className={buttonClass("light")}>
                <span>Explore {tabLabel[g.slug] ?? g.short}</span>
                <ArrowSwap size={16} />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile accordion */}
      <ul className="md:hidden">
        {groups.map((grp, i) => {
          const open = openMobile === i;
          return (
            <li key={grp.slug} className="border-t border-white/12 last:border-b">
              <h3>
                <button
                  type="button"
                  aria-expanded={open}
                  aria-controls={`svc-${grp.slug}`}
                  onClick={() => setOpenMobile(open ? null : i)}
                  className="flex w-full items-center gap-4 py-5 text-left"
                >
                  <span className="text-[13px] tabular-nums text-brand-green">{grp.number}</span>
                  <span className="flex-1 text-[20px] tracking-[-0.03em] text-white">{tabLabel[grp.slug] ?? grp.short}</span>
                  <Plus size={20} strokeWidth={1.5} aria-hidden="true" className={`text-white transition-transform duration-300 ${open ? "rotate-45" : ""}`} />
                </button>
              </h3>
              <div id={`svc-${grp.slug}`} className={`grid transition-[grid-template-rows] duration-500 ease-[var(--ease-out-expo)] ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                <div className="overflow-hidden">
                  <div className="relative mb-4 aspect-[16/10] overflow-hidden rounded-[10px]">
                    <Image src={grp.photo.src} alt={grp.photo.alt} fill sizes="100vw" className="object-cover" />
                  </div>
                  <p className="text-[16px] leading-[1.6] text-white/75">{grp.summary}</p>
                  <Link href={`/our-products-services/${grp.slug}/`} tabIndex={open ? 0 : -1} className={buttonClass("light", "mt-5 mb-6")}>
                    <span>Explore {tabLabel[grp.slug] ?? grp.short}</span>
                    <ArrowSwap size={16} />
                  </Link>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </>
  );
}
