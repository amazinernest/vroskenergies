import { AlertTriangle } from "lucide-react";
import { Breadcrumbs } from "@/components/sections/PageHero";
import { Label } from "@/components/ui/SectionHeader";

export type LegalSection = { heading: string; body: string[] };

/** Legal template. These texts are DRAFTS pending company and legal review and are not indexed by search engines. */
export function LegalPage({ title, updated, sections, crumb }: { title: string; updated: string; sections: LegalSection[]; crumb: string }) {
  return (
    <section className="pt-10 pb-[var(--section-y)] lg:pt-14">
      <div className="container-x">
        <Breadcrumbs crumbs={[{ label: crumb }]} />
        <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-[calc(var(--header-h)+40px)]">
              <Label>Legal</Label>
              <h1 className="t-h1 mt-6 text-ink">{title}</h1>
              <p className="mt-6 text-[15px] text-slate">Draft prepared {updated}</p>
              <nav aria-label="On this page" className="mt-10 hidden lg:block">
                <ol className="space-y-2 text-[15px]">
                  {sections.map((s, i) => (
                    <li key={s.heading}>
                      <a href={`#s${i + 1}`} className="text-slate hover:text-ink">
                        {i + 1}. {s.heading}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            </div>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <div role="note" className="flex gap-4 rounded-[var(--radius-media)] border border-amber-300 bg-amber-50 p-5 text-[15px] leading-[1.55] text-amber-950">
              <AlertTriangle size={20} aria-hidden="true" className="mt-0.5 shrink-0" />
              <p>
                <strong className="font-medium">Draft for company review.</strong> This text has not yet been approved by Vrosk Energies or its legal advisers and must be reviewed before the website goes live.
              </p>
            </div>
            <div className="prose-vrosk mt-10">
              {sections.map((s, i) => (
                <section key={s.heading} id={`s${i + 1}`} className="scroll-mt-[calc(var(--header-h)+24px)]">
                  <h2>
                    {i + 1}. {s.heading}
                  </h2>
                  {s.body.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </section>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
