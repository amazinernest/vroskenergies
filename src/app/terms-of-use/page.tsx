import type { Metadata } from "next";
import { LegalPage } from "@/components/sections/LegalPage";
import { site } from "@/content/site";

// DRAFT — requires review by Vrosk Energies and its legal advisers (see docs/OUTSTANDING.md).
export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms governing the use of the Vrosk Energies website.",
  alternates: { canonical: "/terms-of-use/" },
  robots: { index: false, follow: true },
};

export default function TermsPage() {
  return (
    <LegalPage
      crumb="Terms of Use"
      title="Terms of Use"
      updated="December 2026"
      sections={[
        { heading: "About these terms", body: [`These terms apply to your use of this website, operated by ${site.name}. By using the website you agree to them.`] },
        {
          heading: "Information on this website",
          body: [
            "The content on this website is for general information only. It does not constitute an offer, investment advice or a commitment to supply any product or service.",
            "Photography is used to illustrate the industry and does not necessarily show assets owned or operated by Vrosk Energies.",
          ],
        },
        { heading: "Intellectual property", body: ["The Vrosk Energies name, logo and website content belong to Vrosk Energies or its licensors and may not be used without permission. Photography is used under licence from its owners."] },
        { heading: "Links to other websites", body: ["Links to third-party websites, including our partners’ websites, are provided for convenience. We are not responsible for their content."] },
        { heading: "Acceptable use", body: ["You must not misuse this website, attempt to gain unauthorised access to it, or use it to send unsolicited or unlawful material."] },
        { heading: "Liability", body: ["We work to keep the website accurate and available but cannot guarantee that it will always be error-free or uninterrupted. To the extent permitted by law, we are not liable for losses arising from its use."] },
        { heading: "Governing law", body: ["These terms are governed by the laws of the Federal Republic of Nigeria."] },
        { heading: "Contact", body: [`Questions about these terms can be sent to ${site.email}.`] },
      ]}
    />
  );
}
