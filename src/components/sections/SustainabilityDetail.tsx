import { PageHero } from "@/components/sections/PageHero";
import { RelatedLinks } from "@/components/sections/RelatedLinks";
import { CallToAction } from "@/components/sections/CallToAction";
import { Label } from "@/components/ui/SectionHeader";
import { Media } from "@/components/ui/Media";
import { sustainabilityAreas, type SustainabilityArea } from "@/content/sustainability";

/** Shared template for the three sustainability pages, with a different composition per area. */
export function SustainabilityDetail({ area }: { area: SustainabilityArea }) {
  const others = sustainabilityAreas.filter((a) => a.slug !== area.slug);
  const isHse = area.slug === "health-safety-environment";

  return (
    <>
      <PageHero
        variant={isHse ? "split" : "overlay"}
        crumbs={[{ label: "Sustainability", href: "/sustainability/" }, { label: area.title }]}
        label={`Sustainability ${area.number}`}
        title={area.title}
        intro={<p>{area.summary}</p>}
        photo={area.heroPhoto}
      />

      <section className="section-y">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-[calc(var(--header-h)+40px)]">
              <Label>Our approach</Label>
              {area.commitments && (
                <ul className="mt-8 space-y-0 rounded-[var(--radius-media)] bg-linen p-6">
                  {area.commitments.map((c) => (
                    <li key={c} className="flex gap-3 border-b border-ink/10 py-4 text-[16px] leading-snug text-ink first:pt-0 last:border-0 last:pb-0">
                      <span aria-hidden="true" className="mt-[7px] size-1.5 shrink-0 rounded-full bg-brand-green" />
                      {c}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
          <div className="space-y-8 lg:col-span-7 lg:col-start-6" data-stagger>
            <p data-reveal className="t-statement text-ink">{area.body[0]}</p>
            {area.body.slice(1).map((p) => (
              <p key={p} data-reveal className="t-lead max-w-[62ch] text-slate">
                {p}
              </p>
            ))}
            {isHse && (
              <div data-reveal className="grid gap-4 pt-4 sm:grid-cols-2">
                {[
                  { k: "ISO 9001", v: "Quality management requirements underpin our safety procedures." },
                  { k: "UK HSE HS(G)", v: "Health and Safety Executive guidance for effective safety management." },
                ].map((s) => (
                  <div key={s.k} className="rounded-[var(--radius-media)] bg-navy p-7 text-white">
                    <p className="text-[28px] leading-none tracking-[-0.05em]">{s.k}</p>
                    <p className="mt-4 text-[15px] leading-[1.55] text-white/75">{s.v}</p>
                  </div>
                ))}
              </div>
            )}
            <Media photo={area.photo} sizes="(min-width: 1024px) 55vw, 100vw" reveal parallax={0.08} className="aspect-[16/10]" />
          </div>
        </div>
      </section>

      <RelatedLinks
        label="Sustainability"
        title="Related commitments."
        items={others.map((o) => ({ title: o.title, text: o.summary, href: `/${o.slug}/`, photo: o.photo, eyebrow: `Sustainability ${o.number}` }))}
      />
      <CallToAction topColor="var(--color-linen)" />
    </>
  );
}
