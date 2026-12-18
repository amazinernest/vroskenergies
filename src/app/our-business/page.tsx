import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { RelatedLinks } from "@/components/sections/RelatedLinks";
import { CallToAction } from "@/components/sections/CallToAction";
import { ArrowSwap, Button } from "@/components/ui/Button";
import { Label, SectionHeader } from "@/components/ui/SectionHeader";
import { Media } from "@/components/ui/Media";
import { business } from "@/content/company";
import { photos } from "@/content/media";
import { businessAreas } from "@/content/site";
import { sustainabilityAreas } from "@/content/sustainability";
import { related } from "@/content/related";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Our Business",
  description: "Vrosk Energies helps customers achieve the energy outcomes they need in the most efficient, effective and cost-conscious way.",
  path: "/our-business/",
});

export default function BusinessPage() {
  return (
    <>
      <PageHero
        variant="overlay"
        crumbs={[{ label: "Our Company", href: "/our-company-overview/" }, { label: "Our Business" }]}
        label="Our business"
        title="A growing player in West Africa’s energy industry."
        intro={<p>{business.lead}</p>}
        photo={photos.tankerDeckSunset}
      />

      <section className="section-y">
        <div className="container-x grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <Label>How we work</Label>
            <p data-reveal className="t-statement mt-8 text-ink">
              {business.body}
            </p>
            <div data-reveal className="mt-10 flex flex-wrap gap-3">
              <Button href="/our-products-services/" arrow>
                Our products & services
              </Button>
              <Button href="/our-operation/" variant="outline">
                Our operations
              </Button>
            </div>
          </div>
          <Media photo={photos.engineerPortrait} sizes="(min-width: 1024px) 45vw, 100vw" reveal parallax={0.1} className="aspect-[4/3] lg:col-span-5 lg:col-start-8 lg:aspect-[4/5]" />
        </div>
      </section>

      <section aria-labelledby="areas" className="pb-[var(--section-y)]">
        <div className="container-x">
          <SectionHeader label="Areas of business" title={<span id="areas">Where we create value.</span>} />
          <ol className="mt-12 lg:mt-16" data-stagger>
            {businessAreas.map((a, i) => (
              <li key={a.title} data-reveal className="grid gap-3 border-t border-mist py-8 last:border-b md:grid-cols-12 md:items-baseline">
                <span className="text-[15px] tabular-nums text-green-deep md:col-span-1">{String(i + 1).padStart(2, "0")}</span>
                <span className="t-h3 text-ink md:col-span-5">{a.title}</span>
                <span className="text-[17px] leading-[1.6] text-slate md:col-span-6">{a.text}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-label="Responsibility" className="pb-[var(--section-y)]">
        <div className="container-x grid gap-4 md:grid-cols-2">
          {sustainabilityAreas.slice(0, 2).map((a) => (
            <Link key={a.slug} href={`/${a.slug}/`} className="group relative flex min-h-[420px] flex-col justify-end overflow-hidden rounded-[var(--radius-media)] p-8 text-white" data-reveal>
              <Media photo={a.photo} sizes="(min-width: 768px) 50vw, 100vw" zoom overlay="bg-gradient-to-t from-[rgba(6,20,43,0.9)] to-[rgba(6,20,43,0.2)]" className="!absolute inset-0 !rounded-none" />
              <span className="relative t-h3">{a.title}</span>
              <span className="relative mt-3 max-w-[44ch] text-[15px] leading-[1.55] text-white/80">{a.summary}</span>
              <span className="relative mt-6 inline-flex items-center gap-2 text-[15px] text-brand-green">
                Learn more<span className="sr-only"> about {a.title}</span> <ArrowSwap size={16} />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <RelatedLinks title="Explore our company." items={related(["/our-operation/", "/our-competence/", "/our-core-values/"])} />
      <CallToAction topColor="var(--color-linen)" />
    </>
  );
}
