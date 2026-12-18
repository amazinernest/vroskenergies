import { notFound } from "next/navigation";
import { PageHero } from "@/components/sections/PageHero";
import { RelatedLinks } from "@/components/sections/RelatedLinks";
import { CallToAction } from "@/components/sections/CallToAction";
import { Button } from "@/components/ui/Button";
import { Label } from "@/components/ui/SectionHeader";
import { Media } from "@/components/ui/Media";
import { getServiceGroup, serviceGroups } from "@/content/services";
import { pageMetadata } from "@/lib/seo";

export const dynamicParams = false;
export const generateStaticParams = () => serviceGroups.map((g) => ({ slug: g.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const g = getServiceGroup((await params).slug);
  if (!g) return {};
  return pageMetadata({ title: g.title, description: g.summary, path: `/our-products-services/${g.slug}/`, image: g.detailPhoto.src });
}

export default async function ServiceDetail({ params }: { params: Promise<{ slug: string }> }) {
  const g = getServiceGroup((await params).slug);
  if (!g) notFound();
  const index = serviceGroups.indexOf(g);
  const others = [1, 2, 3].map((o) => serviceGroups[(index + o) % serviceGroups.length]);

  return (
    <>
      <PageHero
        variant="overlay"
        crumbs={[{ label: "Products & Services", href: "/our-products-services/" }, { label: g.title }]}
        label={`Service ${g.number}`}
        title={g.title}
        intro={<p>{g.summary}</p>}
        photo={g.detailPhoto}
      />

      <section className="section-y">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-[calc(var(--header-h)+40px)]">
              <Label>Overview</Label>
              <p data-reveal className="t-statement mt-8 text-ink">
                {g.intro}
              </p>
              {g.products && (
                <div data-reveal className="mt-10">
                  <p className="text-[15px] text-slate">Products</p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {g.products.map((p) => (
                      <li key={p} className="rounded-full bg-linen px-4 py-2 text-[15px] text-ink">
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              <div data-reveal className="mt-10 flex flex-wrap gap-3">
                <Button href={`/contact-us/?service=${g.slug}`} arrow>
                  Enquire about this service
                </Button>
              </div>
            </div>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <ol data-stagger>
              {g.lines.map((l, i) => (
                <li key={l.name} data-reveal className="border-t border-mist py-8 first:border-t-0 first:pt-0">
                  <span className="text-[15px] tabular-nums text-green-deep">{String(i + 1).padStart(2, "0")}</span>
                  <h2 className="t-h3 mt-3 text-ink">{l.name}</h2>
                  <p className="t-body mt-4 text-slate">{l.text}</p>
                </li>
              ))}
            </ol>
            <Media photo={g.photo} sizes="(min-width: 1024px) 45vw, 100vw" reveal className="mt-6 aspect-[4/3]" />
            <p className="mt-3 text-[13px] text-slate">Illustrative image.</p>
          </div>
        </div>
      </section>

      <RelatedLinks
        label="Other services"
        title="Explore more of what we do."
        items={others.map((o) => ({ title: o.title, text: o.summary, href: `/our-products-services/${o.slug}/`, photo: o.photo, eyebrow: `Service ${o.number}` }))}
      />
      <CallToAction topColor="var(--color-linen)" />
    </>
  );
}
