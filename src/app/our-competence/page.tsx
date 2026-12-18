import { PageHero } from "@/components/sections/PageHero";
import { RelatedLinks } from "@/components/sections/RelatedLinks";
import { CallToAction } from "@/components/sections/CallToAction";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { competence } from "@/content/company";
import { photos } from "@/content/media";
import { related } from "@/content/related";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Our Competence",
  description: "Cargo sourcing and placement, derivatives, sales and distribution, risk management, shipping access and structured financing: the competences of Vrosk Energies.",
  path: "/our-competence/",
});

export default function CompetencePage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Our Company", href: "/our-company-overview/" }, { label: "Our Competence" }]}
        label="Our competence"
        title="Expertise across trading, supply and finance."
        intro={<p>{competence.intro}</p>}
        photo={photos.tradingScreen}
      />

      <section aria-labelledby="competences" className="section-y">
        <div className="container-x">
          <SectionHeader label="What we bring" title={<span id="competences">Ten core competences.</span>} />
          <ol className="mt-12 grid gap-px overflow-hidden rounded-[var(--radius-media)] border border-mist bg-mist sm:grid-cols-2 lg:mt-16" data-stagger>
            {competence.items.map((c, i) => (
              <li key={c} data-reveal className="flex min-h-[200px] flex-col justify-between gap-8 bg-white p-7 transition-colors duration-500 hover:bg-linen lg:p-9">
                <span className="text-[15px] tabular-nums text-green-deep">{String(i + 1).padStart(2, "0")}</span>
                <span className="max-w-[30ch] text-[clamp(1.2rem,1rem+0.5vw,1.5rem)] leading-[1.3] tracking-[-0.03em] text-ink">{c}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <RelatedLinks title="See how we put it to work." items={related(["/our-products-services/", "/our-operation/", "/management-team/"])} />
      <CallToAction topColor="var(--color-linen)" />
    </>
  );
}
