import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { Intro } from "@/components/home/Intro";
import { BusinessCards } from "@/components/home/BusinessCards";
import { ServiceExplorer } from "@/components/home/ServiceExplorer";
import { Impact } from "@/components/home/Impact";
import { LeadershipQuote } from "@/components/home/LeadershipQuote";
import { SustainabilityRows } from "@/components/home/SustainabilitySection";
import { PartnerLogos } from "@/components/home/PartnerLogos";
import { NewsCard } from "@/components/news/NewsCard";
import { CallToAction } from "@/components/sections/CallToAction";
import { Button } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { serviceGroups } from "@/content/services";
import { sustainabilityAreas } from "@/content/sustainability";
import { site } from "@/content/site";
import { getArticles } from "@/lib/wordpress";
import { pageMetadata } from "@/lib/seo";

export const revalidate = 3600;

export const metadata: Metadata = {
  ...pageMetadata({ title: `${site.name} | Powering Africa’s Energy Future`, description: site.description, path: "/" }),
  title: { absolute: `${site.name} | Powering Africa’s Energy Future` },
};

export default async function HomePage() {
  const [featured, ...rest] = (await getArticles()).slice(0, 3);

  return (
    <>
      <Hero />
      <Intro />
      <BusinessCards />

      <section aria-labelledby="services-title" className="section-y bg-navy text-white">
        <div className="container-x">
          <SectionHeader
            label="Our products & services"
            tone="light"
            title={<span id="services-title">Energy solutions across the value chain.</span>}
            aside={
              <div className="flex flex-col items-start gap-6">
                <p className="t-body">Twelve service lines, from importation and storage to gas sales, risk management and marine delivery.</p>
                <Button href="/our-products-services/" variant="light">
                  View All Services
                </Button>
              </div>
            }
          />
          <div className="mt-12 lg:mt-16" data-reveal>
            <ServiceExplorer groups={serviceGroups} />
          </div>
        </div>
      </section>

      <Impact />
      <LeadershipQuote />

      <section aria-labelledby="sustainability-title" className="section-y">
        <div className="container-x">
          <SectionHeader
            label="Sustainability"
            title={<span id="sustainability-title">Responsible energy. Lasting impact.</span>}
            aside={<p className="t-body">How we look after our host communities, manage environmental risk and keep people safe, across everything we do.</p>}
          />
          <SustainabilityRows areas={sustainabilityAreas} />
        </div>
      </section>

      <section aria-labelledby="partners-title" className="pb-[var(--section-y)]">
        <div className="container-x">
          <SectionHeader
            label="Our partners"
            title={<span id="partners-title">Strength through partnership.</span>}
            aside={
              <div className="flex flex-col items-start gap-6">
                <p className="t-body">Vrosk Energies works alongside established partners in brokerage, investment management and global investment.</p>
                <Button href="/partners/" variant="outline">
                  About our partners
                </Button>
              </div>
            }
          />
          <div className="mt-12 lg:mt-16">
            <PartnerLogos />
          </div>
        </div>
      </section>

      <section aria-labelledby="insights-title" className="section-y bg-linen">
        <div className="container-x">
          <SectionHeader
            label="News & Insights"
            title={<span id="insights-title">Perspectives on Africa’s energy future.</span>}
            titleClassName="max-w-[16ch]"
            aside={
              <Button href="/news-and-insights/" variant="dark">
                View All Insights
              </Button>
            }
          />
          <div className="mt-12 grid gap-4 lg:mt-16" data-stagger>
            {featured && (
              <div data-reveal>
                <NewsCard article={featured} variant="featured" />
              </div>
            )}
            <div className="grid gap-4 md:grid-cols-2">
              {rest.map((a) => (
                <div key={a.slug} data-reveal>
                  <NewsCard article={a} variant="compact" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CallToAction topColor="var(--color-linen)" />
    </>
  );
}
