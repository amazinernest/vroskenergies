import Image from "next/image";
import { PageHero } from "@/components/sections/PageHero";
import { RelatedLinks } from "@/components/sections/RelatedLinks";
import { CallToAction } from "@/components/sections/CallToAction";
import { Button } from "@/components/ui/Button";
import { Label } from "@/components/ui/SectionHeader";
import { photos } from "@/content/media";
import { partners, type Partner } from "@/content/partners";

const partnerPhoto = { "krosk-partners-limited": photos.lagosBridge, zrosk: photos.lagosCity, trosk: photos.tankerHorizon } as const;

export function PartnerDetail({ partner }: { partner: Partner }) {
  const others = partners.filter((p) => p.slug !== partner.slug);
  return (
    <>
      <PageHero
        variant="plain"
        crumbs={[{ label: "Partners", href: "/partners/" }, { label: partner.name }]}
        label={partner.short}
        title={partner.name}
        intro={<p>{partner.description[0]}</p>}
      />

      <section className="section-y">
        <div className="container-x grid gap-4 lg:grid-cols-12">
          <div data-reveal className="flex min-h-[360px] flex-col justify-between rounded-[var(--radius-media)] border border-mist p-8 lg:col-span-5 lg:p-10">
            <div className="flex h-28 items-center">
              {partner.logo ? (
                <Image src={partner.logo.src} alt={`${partner.name} logo`} width={partner.logo.width} height={partner.logo.height} unoptimized={partner.logo.src.endsWith(".svg")} className="h-auto max-h-28 w-auto max-w-[240px]" />
              ) : (
                <span className="text-[64px] leading-none tracking-[-0.07em] text-ink">{partner.name.toUpperCase()}</span>
              )}
            </div>
            <div>
              <p className="text-[clamp(3rem,2rem+3vw,5rem)] leading-none tracking-[-0.06em] text-ink">
                {partner.highlight.prefix}
                <span data-count={partner.highlight.value}>{partner.highlight.value}</span>
                {partner.highlight.suffix}
              </p>
              <p className="mt-3 text-[15px] text-slate">{partner.highlight.label}</p>
              <p className="mt-1 text-[13px] text-slate/80">Figure as published by Vrosk Energies.</p>
            </div>
          </div>
          <div className="relative min-h-[360px] overflow-hidden rounded-[var(--radius-media)] bg-navy lg:col-span-7" data-reveal="mask">
            <Image src={partnerPhoto[partner.slug as keyof typeof partnerPhoto].src} alt="" fill sizes="(min-width: 1024px) 58vw, 100vw" className="object-cover" />
          </div>
        </div>

        <div className="container-x mt-16 grid gap-10 lg:mt-24 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Label>About {partner.name}</Label>
          </div>
          <div className="space-y-6 lg:col-span-7 lg:col-start-6" data-stagger>
            {partner.description.map((p, i) => (
              <p key={p} data-reveal className={i === 0 ? "t-statement text-ink" : "t-lead text-slate"}>
                {p}
              </p>
            ))}
            {partner.website && (
              <div data-reveal className="pt-4">
                <Button href={partner.website} arrow>
                  Visit {partner.name.replace(" Limited", "")} website
                </Button>
              </div>
            )}
          </div>
        </div>
      </section>

      <RelatedLinks
        label="Our partners"
        title="Other partners."
        items={others.map((o) => ({ title: o.name, text: o.short, href: `/${o.slug}/`, photo: partnerPhoto[o.slug as keyof typeof partnerPhoto] }))}
      />
      <CallToAction topColor="var(--color-linen)" />
    </>
  );
}
