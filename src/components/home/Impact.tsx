import { Button } from "@/components/ui/Button";
import { Label } from "@/components/ui/SectionHeader";
import { Media } from "@/components/ui/Media";
import { photos } from "@/content/media";
import { competence, coreValues, roadmap } from "@/content/company";
import { serviceLineCount } from "@/content/services";

// Every figure here is a count of Vrosk's own published content (service lines, competences,
// roadmap stages, values), not an operational statistic. No business figures are invented.
const stats = [
  { value: serviceLineCount, label: "Service lines across the oil and gas value chain" },
  { value: competence.items.length, label: "Core trading, supply and finance competences" },
  { value: roadmap.stages.length, label: "Milestones on our growth roadmap" },
  { value: coreValues.length, label: "Core values that guide every decision" },
];

const highlights = [
  "Access to government-allocated cargoes",
  "Marine product supply to international oil companies",
  "Structured financing and pre-financing for imports",
  "Oil price risk management for customers",
];

export function Impact() {
  return (
    <section aria-labelledby="impact-title" className="section-y">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <Label>Our operations</Label>
          </div>
          <div className="lg:col-span-7">
            <h2 id="impact-title" data-split className="t-h2 max-w-[17ch] text-ink">
              Delivering energy with precision and purpose.
            </h2>
            <p data-reveal className="t-lead mt-8 max-w-[56ch] text-slate">
              Efficient procurement, strategic international partnerships, effective storage and sharp commercial awareness: the four methods at the heart of how we work.
            </p>
          </div>
          <div data-reveal className="lg:col-span-2 lg:justify-self-end">
            <Button href="/our-operation/">Know More</Button>
          </div>
        </div>

        <div className="mt-14 grid gap-4 md:grid-cols-12 lg:mt-20">
          <Media photo={photos.tankerAerial} sizes="(min-width: 768px) 40vw, 100vw" reveal zoom className="aspect-[4/3] md:col-span-5 md:aspect-auto md:min-h-[460px]" />
          <Media photo={photos.refineryNight} sizes="(min-width: 768px) 58vw, 100vw" reveal zoom className="aspect-[4/3] md:col-span-7 md:aspect-auto md:min-h-[460px]">
            <div className="absolute inset-x-4 bottom-4 rounded-[10px] border border-white/15 bg-[rgba(10,29,58,0.55)] p-5 text-white backdrop-blur-xl sm:inset-x-auto sm:left-6 sm:bottom-6 sm:max-w-[360px]">
              <p className="text-[13px] text-white/70">Competence highlights</p>
              <ul className="mt-3 space-y-2">
                {highlights.map((h) => (
                  <li key={h} className="flex gap-2.5 text-[15px] leading-snug">
                    <span aria-hidden="true" className="mt-[7px] size-1.5 shrink-0 rounded-full bg-brand-green" />
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          </Media>
        </div>

        <dl className="mt-4 grid grid-cols-2 border-t border-mist lg:grid-cols-4" data-stagger>
          {stats.map((s, i) => (
            <div key={s.label} data-reveal className={`py-8 pr-6 lg:py-10 ${i % 2 ? "pl-6" : ""} ${i > 0 ? "lg:border-l lg:border-mist lg:pl-8" : ""} ${i % 2 ? "border-l border-mist lg:border-l" : ""}`}>
              <dt className="sr-only">{s.label}</dt>
              <dd>
                <span data-count={s.value} className="block text-[clamp(2.75rem,2rem+2.5vw,4.5rem)] leading-none tracking-[-0.06em] text-ink tabular-nums">
                  {s.value}
                </span>
                <span aria-hidden="true" className="mt-4 block max-w-[24ch] text-[15px] leading-snug text-slate">{s.label}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
