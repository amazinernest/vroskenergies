import { Button } from "@/components/ui/Button";
import { VideoBackground } from "@/components/media/VideoBackground";
import { footage } from "@/content/media";

type Props = {
  title?: string;
  text?: string;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
  /** Colour of the band above the card, so it blends with the previous section */
  topColor?: string;
};

/** Closing cinematic band that hands over into the navy footer. */
export function CallToAction({
  title = "Let’s power what comes next.",
  text = "Speak with our team about your energy requirements, product sourcing and business opportunities.",
  primary = { label: "Start a Conversation", href: "/contact-us/" },
  secondary = { label: "Explore Our Services", href: "/our-products-services/" },
  topColor = "#ffffff",
}: Props) {
  return (
    <section aria-labelledby="cta-title" className="px-[var(--hero-inset)]"
      style={{ background: `linear-gradient(to bottom, ${topColor} 55%, var(--color-navy) 55%)` }}>
      <div className="relative isolate overflow-hidden rounded-[var(--radius-media)] bg-navy text-white">
        <div className="absolute inset-0 -z-10">
          <VideoBackground footage={footage.closing} label="closing film" controlClassName="absolute right-4 top-4 sm:right-6 sm:top-6" />
        </div>
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(6,20,43,0.55)_0%,rgba(6,20,43,0.8)_70%)]" />
        <div className="container-x flex min-h-[560px] flex-col items-center justify-center py-24 text-center lg:min-h-[640px]">
          <h2 id="cta-title" data-split className="t-h2 max-w-[18ch] text-white">
            {title}
          </h2>
          <p data-reveal className="mt-6 max-w-[52ch] text-[17px] leading-[1.6] text-white/80">
            {text}
          </p>
          <div data-reveal className="mt-10 flex flex-wrap justify-center gap-3">
            <Button href={primary.href} variant="light">
              {primary.label}
            </Button>
            <Button href={secondary.href} variant="ghost-light">
              {secondary.label}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
