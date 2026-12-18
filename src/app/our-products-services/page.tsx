import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { CallToAction } from "@/components/sections/CallToAction";
import { ArrowSwap } from "@/components/ui/Button";
import { photos } from "@/content/media";
import { serviceGroups, serviceLineCount } from "@/content/services";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Products & Services",
  description: "Import, storage and distribution, sourcing and trading, gas sales, crude brokerage, risk management, shipping and asset acquisition from Vrosk Energies.",
  path: "/our-products-services/",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        variant="overlay"
        crumbs={[{ label: "Products & Services" }]}
        label="Our products & services"
        title="Energy solutions across the value chain."
        intro={<p>{serviceLineCount} service lines in seven areas, delivered by a team dedicated to efficient, reliable and cost-effective solutions.</p>}
        photo={photos.gasCarriers}
      />

      <section aria-label="Service areas" className="section-y">
        <div className="container-x">
          <ul data-stagger>
            {serviceGroups.map((g) => (
              <li key={g.slug} data-reveal className="border-t border-mist last:border-b">
                <Link href={`/our-products-services/${g.slug}/`} className="group grid gap-6 py-8 md:grid-cols-12 md:items-center lg:py-10">
                  <span className="text-[15px] tabular-nums text-green-deep md:col-span-1">{g.number}</span>
                  <span className="md:col-span-4">
                    <span className="block t-h3 text-ink transition-colors group-hover:text-green-deep">{g.title}</span>
                    <span className="mt-2 block text-[15px] text-slate">{g.lines.map((l) => l.name).join(" · ")}</span>
                  </span>
                  <span className="img-zoom relative block aspect-[16/10] overflow-hidden rounded-[var(--radius-media)] bg-navy md:col-span-3">
                    <Image src={g.photo.src} alt="" fill sizes="(min-width: 768px) 25vw, 100vw" className="object-cover" />
                  </span>
                  <span className="flex items-end justify-between gap-6 md:col-span-4 md:pl-6">
                    <span className="text-[16px] leading-[1.6] text-slate">{g.summary}</span>
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-mist text-ink transition-colors group-hover:border-navy group-hover:bg-navy group-hover:text-white">
                      <ArrowSwap size={16} />
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CallToAction
        title="Tell us what you need to move."
        text="Speak with our team about sourcing, supply, storage or delivery, and we’ll find the right solution."
        secondary={{ label: "Our Competence", href: "/our-competence/" }}
      />
    </>
  );
}
