import { PageHero } from "@/components/sections/PageHero";
import { RelatedLinks } from "@/components/sections/RelatedLinks";
import { CallToAction } from "@/components/sections/CallToAction";
import { coreValues } from "@/content/company";
import { related } from "@/content/related";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Our Core Values",
  description: "Vision, Resourceful, Optimise, Safety and Knowledgeable: the V-R-O-S-K values that guide Vrosk Energies.",
  path: "/our-core-values/",
});

export default function ValuesPage() {
  return (
    <>
      <PageHero
        variant="plain"
        crumbs={[{ label: "Our Company", href: "/our-company-overview/" }, { label: "Our Core Values" }]}
        label="Our core values"
        title="Five values. One name."
        intro={<p>Our values spell out who we are. Each letter of VROSK stands for a principle that shapes how we work with clients, partners and communities.</p>}
      />

      <section aria-label="Values" className="section-y">
        <div className="container-x">
          <ol data-stagger>
            {coreValues.map((v) => (
              <li key={v.letter} data-reveal className="group grid grid-cols-[auto_1fr] items-center gap-x-6 border-t border-mist py-6 last:border-b sm:gap-x-10 md:grid-cols-12 md:py-8">
                <span
                  aria-hidden="true"
                  className="text-[clamp(5rem,3rem+9vw,11rem)] leading-[0.8] tracking-[-0.08em] text-mist transition-colors duration-500 group-hover:text-brand-green md:col-span-3"
                >
                  {v.letter}
                </span>
                <h2 className="t-h2 text-ink md:col-span-5">{v.title}</h2>
                <p className="col-span-2 mt-3 text-[17px] leading-[1.6] text-slate md:col-span-4 md:mt-0">{v.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <RelatedLinks title="More about our company." items={related(["/our-company-overview/", "/management-team/", "/sustainability/"])} />
      <CallToAction topColor="var(--color-linen)" />
    </>
  );
}
