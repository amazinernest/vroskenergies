import { PageHero } from "@/components/sections/PageHero";
import { RelatedLinks } from "@/components/sections/RelatedLinks";
import { CallToAction } from "@/components/sections/CallToAction";
import { Label } from "@/components/ui/SectionHeader";
import { team } from "@/content/team";
import { leadershipQuote } from "@/content/site";
import { related } from "@/content/related";
import { TeamGrid } from "./TeamGrid";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Management Team",
  description: "Meet the management team of Vrosk Energies, with experience across oil trading, investment, finance, law and compliance.",
  path: "/management-team/",
});

export default function TeamPage() {
  return (
    <>
      <PageHero
        variant="plain"
        crumbs={[{ label: "Our Company", href: "/our-company-overview/" }, { label: "Management Team" }]}
        label="Meet the team"
        title="Experience across energy, finance and law."
        intro={<p>Our management team brings together expertise in oil trading, investment management, capital markets, finance, law and compliance.</p>}
      />

      <section aria-label="Management" className="section-y">
        <div className="container-x">
          <TeamGrid team={team} />
        </div>
      </section>

      <section aria-label="Leadership message" className="pb-[var(--section-y)]">
        <div className="container-x grid gap-8 border-t border-mist pt-14 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <Label>In their words</Label>
          </div>
          <figure className="lg:col-span-9">
            <blockquote>
              <p data-split className="t-h2 max-w-[22ch] text-ink">“{leadershipQuote.quote}”</p>
            </blockquote>
            <figcaption className="mt-8 text-[15px] text-slate">
              <span className="text-ink">{leadershipQuote.name}</span>, {leadershipQuote.role}
            </figcaption>
          </figure>
        </div>
      </section>

      <RelatedLinks title="More about Vrosk Energies." items={related(["/our-company-overview/", "/our-core-values/", "/our-competence/"])} />
      <CallToAction topColor="var(--color-linen)" />
    </>
  );
}
