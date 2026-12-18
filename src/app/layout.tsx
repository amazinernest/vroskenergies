import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { site } from "@/content/site";
import { JsonLd, organizationJsonLd } from "@/lib/seo";

// Onest, self-hosted (variable weight) for performance and privacy.
const onest = localFont({
  src: [
    { path: "./fonts/onest-latin-wght-normal.woff2", weight: "100 900", style: "normal" },
    { path: "./fonts/onest-latin-ext-wght-normal.woff2", weight: "100 900", style: "normal" },
  ],
  variable: "--font-onest",
  display: "swap",
  fallback: ["system-ui", "Segoe UI", "Arial"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | Powering Africa’s Energy Future`, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  icons: { icon: "/brand/favicon.png", apple: "/brand/favicon.png" },
  openGraph: { siteName: site.name, locale: "en_GB", type: "website" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = { themeColor: "#0a1d3a", width: "device-width", initialScale: 1 };

// Adds the motion class before first paint (so reveal states don't flash), and removes it again
// if the animation layer hasn't started within 3.5s, so content can never stay hidden.
const motionBoot = `(function(){try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches){var d=document.documentElement;d.classList.add('js-motion');setTimeout(function(){if(!window.__vroskMotion)d.classList.remove('js-motion')},3500)}}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={onest.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionBoot }} />
        <JsonLd data={organizationJsonLd} />
      </head>
      <body>
        <Header />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer />
        <MotionProvider />
      </body>
    </html>
  );
}
