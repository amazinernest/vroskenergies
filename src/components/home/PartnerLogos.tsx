import Image from "next/image";
import Link from "next/link";
import { partners } from "@/content/partners";
import { ArrowSwap } from "@/components/ui/Button";

/** Partner logos at a consistent optical size. Trosk has no published logo, so its name is set in type. */
export function PartnerLogos({ showFigures = false }: { showFigures?: boolean }) {
  return (
    <ul className="grid gap-px overflow-hidden rounded-[var(--radius-media)] border border-mist bg-mist sm:grid-cols-3" data-stagger>
      {partners.map((p) => (
        <li key={p.slug} data-reveal className="bg-white">
          <Link href={`/${p.slug}/`} className="group flex h-full flex-col justify-between gap-10 p-7 transition-colors duration-500 hover:bg-linen lg:p-9">
            <span className="flex h-24 items-center">
              {p.logo ? (
                <Image
                  src={p.logo.src}
                  alt={`${p.name} logo`}
                  width={p.logo.width}
                  height={p.logo.height}
                  unoptimized={p.logo.src.endsWith(".svg")}
                  className="h-auto max-h-20 w-auto max-w-[180px] transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:scale-[1.04]"
                />
              ) : (
                <span className="text-[44px] leading-none tracking-[-0.06em] text-ink transition-transform duration-500 group-hover:scale-[1.04]" aria-label={`${p.name}`}>
                  {p.name.toUpperCase()}
                </span>
              )}
            </span>
            <span className="block">
              {showFigures && (
                <span className="mb-3 block text-[34px] leading-none tracking-[-0.05em] text-ink">
                  {p.highlight.prefix}
                  {p.highlight.value}
                  {p.highlight.suffix}
                </span>
              )}
              <span className="flex items-end justify-between gap-4">
                <span>
                  <span className="block text-lg tracking-[-0.02em] text-ink">{p.name}</span>
                  <span className="mt-0.5 block text-[15px] text-slate">{showFigures ? p.highlight.label : p.short}</span>
                </span>
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-mist text-ink transition-colors group-hover:border-navy group-hover:bg-navy group-hover:text-white">
                  <ArrowSwap size={16} />
                </span>
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
