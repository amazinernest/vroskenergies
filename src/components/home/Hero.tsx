import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { VideoBackground } from "@/components/media/VideoBackground";
import { footage } from "@/content/media";
import { businessAreas } from "@/content/site";
import { HeroPanel } from "./HeroPanel";

export function Hero() {
  return (
    <section aria-label="Introduction" className="px-[var(--hero-inset)] pb-[var(--hero-inset)]">
      <div className="relative isolate flex min-h-[max(640px,calc(100svh-var(--header-h)-var(--hero-inset)))] overflow-hidden rounded-[var(--radius-media)] bg-navy text-white">
        {/* Poster as a real image for fast first paint; the film fades in over it. */}
        <Image
          src={footage.hero.poster.src}
          alt=""
          fill
          priority
          sizes="100vw"
          quality={72}
          className="-z-20 object-cover"
        />
        <div className="absolute inset-0 -z-10">
          <VideoBackground
            footage={footage.hero}
            label="background film"
            controlClassName="absolute right-4 top-4 sm:right-6 sm:top-6"
          />
        </div>
        {/* Overlay: darker at the top-left for the headline and at the base for the panel */}
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(105deg,rgba(6,20,43,0.78)_0%,rgba(6,20,43,0.45)_45%,rgba(6,20,43,0.25)_100%)]" />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-gradient-to-t from-[rgba(6,20,43,0.7)] to-transparent" />

        <div className="container-x relative flex flex-col pt-[clamp(56px,9vh,96px)] pb-6 sm:pb-8 lg:pb-10">
          <div className="max-w-[920px]">
            <h1 data-split="immediate" className="t-display text-white">
              Powering Africa’s
              <br />
              Energy Future.
            </h1>
            <div data-reveal data-reveal-delay="0.55" className="mt-8 flex flex-wrap gap-3 lg:mt-10">
              <Button href="/our-business/" variant="light">
                Explore Our Business
              </Button>
              <Button href="/contact-us/" variant="ghost-light">
                Get in Touch
              </Button>
            </div>
          </div>

          <div className="flex flex-1 flex-col justify-end gap-8 pt-14 lg:flex-row lg:items-end lg:justify-between">
            <HeroPanel areas={businessAreas} />
            <p
              data-reveal
              data-reveal-delay="0.75"
              className="max-w-[400px] text-[17px] leading-[1.5] tracking-[-0.01em] text-white/85 lg:mb-[clamp(0px,14vh,170px)] lg:text-lg"
            >
              We deliver reliable and innovative energy solutions across the oil and gas value chain, supporting businesses and communities throughout Africa.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
