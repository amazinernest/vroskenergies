import { PageHero } from "@/components/sections/PageHero";
import { RelatedLinks } from "@/components/sections/RelatedLinks";
import { CallToAction } from "@/components/sections/CallToAction";
import { Label } from "@/components/ui/SectionHeader";
import { roadmap } from "@/content/company";
import { photos } from "@/content/media";
import { related } from "@/content/related";
import { RoadmapLine } from "./RoadmapLine";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Our Roadmap",
  description: "The Vrosk Energies growth plan: from product trading and gas distribution to storage terminals, shipping, marginal fields and refinery acquisition.",
  path: "/our-roadmap/",
});

export default function RoadmapPage() {
  return (
    <>
      <PageHero
        variant="overlay"
        crumbs={[{ label: "Our Company", href: "/our-company-overview/" }, { label: "Our Roadmap" }]}
        label="Our growth plan"
        title="Where we are, and where we’re going."
        intro={<p>{roadmap.intro}</p>}
        photo={photos.shipSunset}
      />

      <section aria-labelledby="stages" className="section-y">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-[calc(var(--header-h)+40px)]">
              <Label>The roadmap</Label>
              <h2 id="stages" className="t-h3 mt-6 max-w-[18ch] text-ink">
                Building organically from downstream, then diversifying.
              </h2>
              <p className="mt-5 max-w-[40ch] text-[16px] leading-[1.6] text-slate">
                Nine stages take us from product trading to refinery acquisition, each extending our reach across the value chain.
              </p>
            </div>
          </div>
          <div className="relative lg:col-span-7 lg:col-start-6">
            <RoadmapLine />
            <ol className="relative">
              {roadmap.stages.map((s, i) => (
                <li key={s} data-reveal className="relative grid grid-cols-[48px_1fr] gap-5 pb-12 last:pb-0 sm:grid-cols-[64px_1fr]">
                  <span className="relative z-10 flex size-12 items-center justify-center rounded-full border border-mist bg-white text-[15px] tabular-nums text-ink sm:size-16 sm:text-base">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="pt-2.5 sm:pt-4">
                    <span className="block t-h4 text-ink">{s}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <RelatedLinks title="Explore further." items={related(["/our-products-services/", "/our-operation/", "/our-company-overview/"])} />
      <CallToAction topColor="var(--color-linen)" />
    </>
  );
}
