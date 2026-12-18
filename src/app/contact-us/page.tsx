import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { Breadcrumbs } from "@/components/sections/PageHero";
import { ContactForm } from "@/components/forms/ContactForm";
import { Label } from "@/components/ui/SectionHeader";
import { Media } from "@/components/ui/Media";
import { photos } from "@/content/media";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact Us",
  description: "Contact Vrosk Energies about petroleum products, gas sales, trading, storage and delivery. Office: Lekki Phase 1, Lagos.",
  path: "/contact-us/",
});

export default function ContactPage() {
  return (
    <>
      <section className="pt-10 lg:pt-14">
        <div className="container-x">
          <Breadcrumbs crumbs={[{ label: "Contact Us" }]} />
          <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Label>Contact us</Label>
              <h1 data-split="immediate" className="t-h1 mt-6 max-w-[12ch] text-ink">
                Let’s talk energy.
              </h1>
              <p data-reveal className="t-lead mt-8 max-w-[44ch] text-slate">
                Get in touch using the form, or reach our team directly. We’ll respond to your enquiry as soon as we can.
              </p>

              <ul className="mt-12 divide-y divide-mist border-y border-mist" data-stagger>
                <li data-reveal className="flex gap-4 py-6">
                  <MapPin size={20} strokeWidth={1.6} aria-hidden="true" className="mt-0.5 shrink-0 text-green-deep" />
                  <div>
                    <p className="text-[14px] text-slate">Visit us</p>
                    <address className="mt-1 text-[17px] not-italic leading-[1.5] text-ink">
                      {site.address.lines.map((l) => (
                        <span key={l} className="block">{l}</span>
                      ))}
                    </address>
                    <a href={site.mapUrl} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-1 text-[15px] text-green-deep underline-offset-4 hover:underline">
                      Open in Google Maps <ArrowUpRight size={14} aria-hidden="true" />
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  </div>
                </li>
                <li data-reveal className="flex gap-4 py-6">
                  <Mail size={20} strokeWidth={1.6} aria-hidden="true" className="mt-0.5 shrink-0 text-green-deep" />
                  <div>
                    <p className="text-[14px] text-slate">Email us</p>
                    <a href={`mailto:${site.email}`} className="mt-1 block text-[17px] text-ink underline-offset-4 hover:underline">
                      {site.email}
                    </a>
                  </div>
                </li>
                <li data-reveal className="flex gap-4 py-6">
                  <Phone size={20} strokeWidth={1.6} aria-hidden="true" className="mt-0.5 shrink-0 text-green-deep" />
                  <div>
                    <p className="text-[14px] text-slate">Call us</p>
                    <a href={`tel:${site.phone.replace(/[^\d+]/g, "")}`} className="mt-1 block text-[17px] text-ink underline-offset-4 hover:underline">
                      {site.phone}
                    </a>
                  </div>
                </li>
              </ul>
            </div>
            <div className="lg:col-span-7" data-reveal>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
      <section aria-label="Lagos" className="section-y">
        <div className="px-[var(--hero-inset)]">
          <Media photo={photos.lagosBridge} sizes="100vw" reveal parallax={0.1} className="h-[clamp(280px,40vw,560px)]" overlay="bg-gradient-to-t from-[rgba(6,20,43,0.6)] to-transparent">
            <div className="container-x relative flex h-full items-end pb-8 text-white">
              <p className="t-h3 max-w-[20ch]">Based in Lagos, working across Africa.</p>
            </div>
          </Media>
        </div>
      </section>
    </>
  );
}
