import { PageHero } from "@/components/sections/PageHero";
import { CallToAction } from "@/components/sections/CallToAction";
import { SustainabilityRows } from "@/components/home/SustainabilitySection";
import { Label, SectionHeader } from "@/components/ui/SectionHeader";
import { photos } from "@/content/media";
import { sustainabilityAreas } from "@/content/sustainability";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Sustainability",
  description: "How Vrosk Energies works with host communities, manages environmental risk and maintains health, safety and environmental standards.",
  path: "/sustainability/",
});

export default function SustainabilityPage() {
  return (
    <>
      <PageHero
        variant="overlay"
        crumbs={[{ label: "Sustainability" }]}
        label="Sustainability"
        title="Responsible energy. Lasting impact."
        intro={<p>We recognise the importance of our host communities, the environment, the health and safety of our people and partners, and the wellbeing of all our stakeholders.</p>}
        photo={photos.mangroveShore}
      />

      <section className="section-y">
        <div className="container-x grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Label>Our commitment</Label>
          </div>
          <p data-scrub-words className="t-statement text-ink lg:col-span-8">
            For us, responsibility is not a box-ticking exercise. It is a fundamental part of our business philosophy: building lasting relationships with communities, managing our environmental impact, and keeping people safe.
          </p>
        </div>
      </section>

      <section aria-labelledby="areas" className="pb-[var(--section-y)]">
        <div className="container-x">
          <SectionHeader label="Focus areas" title={<span id="areas">Three areas of responsibility.</span>} />
          <SustainabilityRows areas={sustainabilityAreas} />
        </div>
      </section>

      <CallToAction
        title="Partner with a responsible energy company."
        text="Talk to us about our approach to communities, the environment and safety."
        secondary={{ label: "Our HSE Policy", href: "/health-safety-environment/" }}
      />
    </>
  );
}
