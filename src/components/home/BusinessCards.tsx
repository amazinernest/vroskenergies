import Link from "next/link";
import Image from "next/image";
import { ArrowSwap } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { photos } from "@/content/media";

const cards = [
  {
    n: "01",
    title: "Our Business",
    text: "Helping customers achieve the energy outcomes they need in the most efficient, effective and cost-conscious way.",
    href: "/our-business/",
    photo: photos.boardroom,
  },
  {
    n: "02",
    title: "Our Products",
    text: "A wide range of products and services that help businesses across the oil and gas industry succeed.",
    href: "/our-products-services/",
    photo: photos.barrels,
  },
  {
    n: "03",
    title: "Our Operations",
    text: "New ideas, developed and applied to deliver services in the oil and gas industry that make a real difference.",
    href: "/our-operation/",
    photo: photos.refineryDusk,
  },
];

export function BusinessCards() {
  return (
    <section aria-labelledby="business-title" className="pb-[var(--section-y)]">
      <div className="container-x">
        <SectionHeader
          label="What we do"
          title={<span id="business-title">Built across the value chain.</span>}
          aside={<p className="t-body">From the first cargo sourced to the final delivery, we bring the commercial, logistical and risk expertise our customers rely on.</p>}
        />
        <ul className="mt-12 grid gap-4 md:grid-cols-3 lg:mt-16" data-stagger>
          {cards.map((c) => (
            <li key={c.n} data-reveal>
              <Link
                href={c.href}
                className="group relative flex aspect-[4/5] flex-col justify-between overflow-hidden rounded-[var(--radius-media)] bg-navy p-6 text-white sm:aspect-[3/4] md:aspect-[4/5.4] lg:p-8"
              >
                <span className="img-zoom absolute inset-0 -z-0">
                  <Image src={c.photo.src} alt="" fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
                </span>
                <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[rgba(6,20,43,0.92)] via-[rgba(6,20,43,0.35)] to-[rgba(6,20,43,0.15)] transition-opacity duration-500 group-hover:opacity-90" />
                <span className="relative flex items-start justify-between">
                  <span className="text-[15px] tabular-nums text-white/80">{c.n}</span>
                  <span className="flex size-11 items-center justify-center rounded-full border border-white/25 bg-white/10 backdrop-blur-md transition-colors duration-300 group-hover:border-brand-green group-hover:bg-brand-green group-hover:text-ink">
                    <ArrowSwap size={18} />
                  </span>
                </span>
                <span className="relative">
                  <span className="block t-h3 text-white">{c.title}</span>
                  <span className="mt-3 block min-h-[4.65em] max-w-[34ch] text-[15px] leading-[1.55] text-white/80">{c.text}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
