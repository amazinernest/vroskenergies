import { PageHero } from "@/components/sections/PageHero";
import { RelatedLinks } from "@/components/sections/RelatedLinks";
import { CallToAction } from "@/components/sections/CallToAction";
import { Media } from "@/components/ui/Media";
import { operations } from "@/content/company";
import { photos } from "@/content/media";
import { related } from "@/content/related";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Our Operations",
  description: "Innovative thinking, efficient procurement, strategic partnerships, effective storage and commercial awareness: the strategic methods behind Vrosk Energies.",
  path: "/our-operation/",
});

export default function OperationsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Our Company", href: "/our-company-overview/" }, { label: "Our Operations" }]}
        label="Our strategic methods"
        title="Innovative thinking at the core of every operation."
        intro={<p>{operations.intro}</p>}
        photo={photos.portAerial}
      />

      <section aria-label="Our methods" className="section-y">
        <div className="container-x space-y-20 lg:space-y-32">
          {operations.methods.map((m, i) => (
            <article key={m.title} className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
              <Media
                photo={m.photo}
                sizes="(min-width: 1024px) 55vw, 100vw"
                reveal
                parallax={0.1}
                className={`aspect-[4/3] lg:col-span-7 ${i % 2 ? "lg:order-2 lg:col-start-6" : ""}`}
              />
              <div className={`lg:col-span-5 ${i % 2 ? "lg:order-1 lg:col-start-1 lg:row-start-1" : ""}`} data-stagger>
                <p data-reveal className="text-[15px] tabular-nums text-green-deep">
                  {String(i + 1).padStart(2, "0")} / {String(operations.methods.length).padStart(2, "0")}
                </p>
                <h2 data-reveal className="t-h3 mt-4 max-w-[18ch] text-ink">
                  {m.title}
                </h2>
                <p data-reveal className="t-body mt-5 text-slate">
                  {m.text}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <RelatedLinks title="Related reading." items={related(["/our-competence/", "/our-products-services/", "/our-roadmap/"])} />
      <CallToAction topColor="var(--color-linen)" />
    </>
  );
}
