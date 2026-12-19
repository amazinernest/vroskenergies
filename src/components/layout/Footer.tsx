import Link from "next/link";
import { footerNav } from "@/content/navigation";
import { serviceGroups } from "@/content/services";
import { site } from "@/content/site";
import { Logo } from "./Logo";
import { NewsletterForm } from "@/components/forms/NewsletterForm";
import { BackToTop, CurrentYear } from "./FooterClient";

const columns = [
  { title: "Company", links: footerNav.company },
  {
    title: "Products & Services",
    links: [
      ...serviceGroups.slice(0, 6).map((g) => ({ label: g.short, href: `/our-products-services/${g.slug}/` })),
      { label: "All services", href: "/our-products-services/" },
    ],
  },
  { title: "Sustainability", links: footerNav.sustainability },
  {
    title: "Partners & News",
    links: [...footerNav.partners, { label: "News & Insights", href: "/news-and-insights/" }],
  },
];

export function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="container-x pt-20 pb-8 lg:pt-24">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo tone="light" />
            <p className="mt-6 max-w-[34ch] text-[22px] leading-[1.25] tracking-[-0.035em] text-white">
              Reliable energy solutions across the oil and gas value chain.
            </p>
            <address className="mt-8 space-y-1 text-[15px] not-italic text-white/70">
              {site.address.lines.map((l) => (
                <span key={l} className="block">{l}</span>
              ))}
              <a href={`mailto:${site.email}`} className="mt-3 inline-block text-white underline-offset-4 hover:text-brand-green hover:underline">
                {site.email}
              </a>
            </address>
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4 lg:col-span-8">
            {columns.map((col) => (
              <nav key={col.title} aria-label={col.title}>
                <h2 className="text-[15px] text-white">{col.title}</h2>
                <ul className="mt-5 space-y-3">
                  {col.links.map((l) => (
                    <li key={l.href + l.label}>
                      <Link href={l.href} className="text-[15px] leading-snug text-white/60 transition-colors hover:text-white">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="mt-16 grid gap-10 border-t border-white/10 pt-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <NewsletterForm />
          </div>
          <div className="flex flex-wrap items-center gap-3 lg:col-span-6 lg:col-start-7 lg:justify-end">
            <Link href="/contact-us/" className="rounded-[var(--radius-button)] border border-white/20 px-5 py-3 text-[15px] transition-colors hover:border-white">
              Contact Us
            </Link>
            <BackToTop />
          </div>
        </div>

        <p aria-hidden="true" className="mt-14 select-none text-center text-[clamp(4rem,17.5vw,16rem)] leading-[0.8] tracking-[-0.075em] text-linen">
          VROSK
        </p>

        <div className="mt-10 flex flex-col gap-4 border-t border-white/10 pt-6 text-sm text-white/55 md:flex-row md:items-center md:justify-between">
          <p>
            © <CurrentYear /> {site.name}. All rights reserved.
          </p>
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:gap-8">
            <ul className="flex gap-6">
              {footerNav.legal.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <p>
              Designed and developed by{" "}
              <a
                href="https://www.e65web.com.ng/"
                target="_blank"
                rel="noopener"
                className="text-white underline-offset-4 transition-colors hover:text-brand-green hover:underline"
              >
                E65Web
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
