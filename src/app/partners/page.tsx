import { PageHero } from "@/components/sections/PageHero";
import { CallToAction } from "@/components/sections/CallToAction";
import { PartnerLogos } from "@/components/home/PartnerLogos";
import { Label } from "@/components/ui/SectionHeader";
import { photos } from "@/content/media";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Partners",
  description: "Vrosk Energies works alongside Krosk Partners Limited, Zrosk Investment Management and Trosk.",
  path: "/partners/",
});

export default function PartnersPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Partners" }]}
        label="Our partners"
        title="Strength through partnership."
        intro={<p>Our partners bring depth in capital markets, alternative investment and global investment, and share our ambition for Africa’s energy sector.</p>}
        photo={photos.lagosBridge}
      />
      <section className="section-y">
        <div className="container-x">
          <div className="mb-12 grid gap-8 lg:mb-16 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <Label>Partner network</Label>
            </div>
            <p data-reveal className="t-statement text-ink lg:col-span-8">
              Vrosk Energies was born of Trosk’s ambition to participate directly in West Africa’s energy sector, and works alongside Krosk Partners and Zrosk Investment Management.
            </p>
          </div>
          <PartnerLogos showFigures />
          <p className="mt-4 text-[13px] text-slate">Figures are each partner’s own, as published by Vrosk Energies.</p>
        </div>
      </section>
      <CallToAction />
    </>
  );
}
