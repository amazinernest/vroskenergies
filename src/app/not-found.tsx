import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { photos } from "@/content/media";

export const metadata = { title: "Page not found", robots: { index: false } };

const suggestions = [
  { label: "Company Overview", href: "/our-company-overview/" },
  { label: "Products & Services", href: "/our-products-services/" },
  { label: "Sustainability", href: "/sustainability/" },
  { label: "News & Insights", href: "/news-and-insights/" },
];

export default function NotFound() {
  return (
    <section className="px-[var(--hero-inset)] pb-[var(--hero-inset)]">
      <div className="relative isolate flex min-h-[calc(100svh-var(--header-h)-var(--hero-inset))] overflow-hidden rounded-[var(--radius-media)] bg-navy text-white">
        <Image src={photos.offshoreHaze.src} alt="" fill priority sizes="100vw" className="-z-20 object-cover" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(105deg,rgba(6,20,43,0.88)_0%,rgba(6,20,43,0.5)_100%)]" />
        <div className="container-x flex flex-col justify-center py-20">
          <p className="text-[15px] text-brand-green">Error 404</p>
          <h1 className="t-display mt-6 max-w-[12ch]">This page has drifted off course.</h1>
          <p className="mt-6 max-w-[48ch] text-[17px] leading-[1.6] text-white/80">The page you’re looking for may have moved or no longer exists. Try one of these instead.</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button href="/" variant="light">
              Back to home
            </Button>
            <Button href="/contact-us/" variant="ghost-light">
              Contact us
            </Button>
          </div>
          <ul className="mt-14 flex flex-wrap gap-x-8 gap-y-3 border-t border-white/15 pt-8">
            {suggestions.map((s) => (
              <li key={s.href}>
                <Link href={s.href} className="text-[15px] text-white/80 underline-offset-4 hover:text-white hover:underline">
                  {s.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
