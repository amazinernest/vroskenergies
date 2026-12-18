import Image from "next/image";
import Link from "next/link";
import { ArrowSwap } from "@/components/ui/Button";
import { Label } from "@/components/ui/SectionHeader";
import { photos } from "@/content/media";
import { leadershipQuote } from "@/content/site";

// The quotation and attribution are from the current homepage. The background is an industry
// photograph, deliberately not a person, as no approved portrait of the Managing Director exists yet.
export function LeadershipQuote() {
  return (
    <section aria-labelledby="quote-title" className="px-[var(--hero-inset)]">
      <figure className="relative isolate flex min-h-[640px] overflow-hidden rounded-[var(--radius-media)] bg-navy text-white lg:min-h-[760px]">
        <div className="absolute inset-x-0 -inset-y-[10%] -z-20" data-parallax="0.14">
          <Image src={photos.tankerHorizon.src} alt="" fill sizes="100vw" className="object-cover" />
        </div>
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgba(6,20,43,0.88)_0%,rgba(6,20,43,0.55)_55%,rgba(6,20,43,0.3)_100%)]" />

        <div className="container-x flex flex-col justify-between py-14 lg:py-20">
          <div>
            <Label tone="light">A word from our leadership</Label>
            <blockquote className="mt-8">
              <p id="quote-title" data-split className="t-h2 max-w-[24ch] text-white">
                “{leadershipQuote.quote}”
              </p>
            </blockquote>
          </div>

          <div className="mt-16 flex flex-col gap-8 border-t border-white/15 pt-8 sm:flex-row sm:items-end sm:justify-between" data-reveal>
            <figcaption>
              <span className="block text-lg tracking-[-0.02em] text-white">{leadershipQuote.name}</span>
              <span className="mt-1 block text-[15px] text-white/70">{leadershipQuote.role}</span>
            </figcaption>
            <Link href="/management-team/" className="group inline-flex items-center gap-3 text-[15px] text-white">
              <span className="underline-offset-4 group-hover:underline">Meet the management team</span>
              <span className="flex size-11 items-center justify-center rounded-full border border-white/25 transition-colors group-hover:border-brand-green group-hover:bg-brand-green group-hover:text-ink">
                <ArrowSwap size={16} />
              </span>
            </Link>
          </div>
        </div>
      </figure>
    </section>
  );
}
