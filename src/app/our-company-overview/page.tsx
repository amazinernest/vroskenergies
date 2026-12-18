import { PageHero } from "@/components/sections/PageHero";
import { RelatedLinks } from "@/components/sections/RelatedLinks";
import { CallToAction } from "@/components/sections/CallToAction";
import { Label } from "@/components/ui/SectionHeader";
import { Media } from "@/components/ui/Media";
import { overview } from "@/content/company";
import { photos } from "@/content/media";
import { productRange, site } from "@/content/site";
import { related } from "@/content/related";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Company Overview",
  description: "Vrosk Energies combines knowledge of the African region, technology, capital and partnerships to deliver practical solutions across the oil and gas value chain.",
  path: "/our-company-overview/",
});

export default function OverviewPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Our Company" }, { label: "Company Overview" }]}
        label="Company overview"
        title="An energy company built for Africa’s future."
        intro={<p>We work across the entire oil and gas value chain, with practices designed to be dependable and to stand the test of time.</p>}
        photo={photos.lagosSkyline}
      />

      <section className="section-y">
        <div className="container-x grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-[calc(var(--header-h)+40px)]">
              <Label>Who we are</Label>
            </div>
          </div>
          <div className="space-y-8 lg:col-span-8" data-stagger>
            <p data-reveal className="t-statement text-ink">{overview.paragraphs[0]}</p>
            {overview.paragraphs.slice(1).map((p) => (
              <p key={p} data-reveal className="t-lead max-w-[62ch] text-slate">
                {p}
              </p>
            ))}
            <div data-reveal className="pt-4">
              <p className="text-[15px] text-ink">Our product range</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {productRange.map((p) => (
                  <li key={p} className="rounded-full border border-mist px-4 py-2 text-[15px] text-ink">
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Vision and mission" className="px-[var(--hero-inset)]">
        <div className="grid gap-[var(--hero-inset)] lg:grid-cols-2">
          {[
            { k: "Our vision", v: site.vision, photo: photos.offshoreHaze },
            { k: "Our mission", v: site.mission, photo: photos.refineryDusk },
          ].map((b) => (
            <Media key={b.k} photo={b.photo} sizes="(min-width: 1024px) 50vw, 100vw" overlay="bg-[rgba(6,20,43,0.72)]" className="min-h-[520px]">
              <div className="relative flex h-full min-h-[520px] flex-col justify-between p-8 text-white lg:p-12">
                <Label tone="light">{b.k}</Label>
                <p data-reveal className="t-h3 max-w-[24ch] text-white">{b.v}</p>
              </div>
            </Media>
          ))}
        </div>
      </section>

      <div className="h-[var(--section-y)]" />
      <RelatedLinks title="More about Vrosk Energies." items={related(["/our-business/", "/our-roadmap/", "/management-team/"])} />
      <CallToAction topColor="var(--color-linen)" />
    </>
  );
}
