import { Button } from "@/components/ui/Button";
import { Label } from "@/components/ui/SectionHeader";
import { Media } from "@/components/ui/Media";
import { photos } from "@/content/media";
import { site } from "@/content/site";

export function Intro() {
  return (
    <section aria-labelledby="intro-title" className="section-y">
      <div className="container-x">
        <div className="mx-auto flex max-w-[980px] flex-col items-center text-center">
          <Label>About Vrosk Energies</Label>
          <h2 id="intro-title" data-scrub-words className="t-statement mt-8 text-balance text-ink">
            Connecting Africa’s energy needs with reliable solutions, from product sourcing and trading to storage, gas and marine delivery.
          </h2>
        </div>

        <div className="mt-16 grid gap-6 lg:mt-24 lg:grid-cols-12 lg:gap-5">
          <Media
            photo={photos.engineerBlueprint}
            sizes="(min-width: 1024px) 40vw, 100vw"
            reveal
            parallax={0.12}
            className="aspect-[4/5] sm:aspect-[16/11] lg:col-span-5 lg:aspect-auto lg:min-h-[560px]"
          />
          <div className="flex flex-col gap-5 lg:col-span-7">
            <Media
              photo={photos.terminalAerial}
              sizes="(min-width: 1024px) 55vw, 100vw"
              reveal
              parallax={0.1}
              className="aspect-[16/9] lg:aspect-auto lg:min-h-[300px] lg:flex-1"
            />
            <div className="grid gap-8 rounded-[var(--radius-media)] bg-linen p-7 sm:grid-cols-2 sm:p-9" data-stagger>
              <div data-reveal>
                <p className="text-[15px] text-green-deep">Our vision</p>
                <p className="mt-3 t-h4 text-ink">{site.vision}</p>
              </div>
              <div data-reveal>
                <p className="text-[15px] text-green-deep">Our mission</p>
                <p className="mt-3 text-[17px] leading-[1.55] text-slate">{site.mission}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 grid gap-8 lg:mt-16 lg:grid-cols-12" data-stagger>
          <p data-reveal className="t-lead text-slate lg:col-span-6">
            We combine knowledge of the African region, new technology, access to capital and key partnerships to deliver practical energy solutions. Our strategy is to grow organically from the downstream sector, then diversify across the energy industry.
          </p>
          <div data-reveal className="lg:col-span-4 lg:col-start-9 lg:justify-self-end">
            <Button href="/our-company-overview/" arrow>
              Discover Our Company
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
