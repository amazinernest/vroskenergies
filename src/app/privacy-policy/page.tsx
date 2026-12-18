import type { Metadata } from "next";
import { LegalPage } from "@/components/sections/LegalPage";
import { site } from "@/content/site";

// DRAFT — requires review by Vrosk Energies and its legal advisers (see docs/OUTSTANDING.md).
export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Vrosk Energies handles personal information submitted through this website.",
  alternates: { canonical: "/privacy-policy/" },
  robots: { index: false, follow: true },
};

export default function PrivacyPage() {
  return (
    <LegalPage
      crumb="Privacy Policy"
      title="Privacy Policy"
      updated="December 2026"
      sections={[
        {
          heading: "Who we are",
          body: [`This website is operated by ${site.name}, ${site.address.lines.join(", ")}. You can contact us about privacy at ${site.email}.`],
        },
        {
          heading: "Information we collect",
          body: [
            "When you use our contact form we collect the details you provide: your name, email address and, if you choose to give them, your phone number, company name, enquiry type and message.",
            "When you subscribe to our newsletter we collect your email address.",
            "Our hosting provider records standard technical information, such as IP addresses and browser type, to keep the website secure and working.",
          ],
        },
        {
          heading: "How we use your information",
          body: [
            "We use the information you submit only to respond to your enquiry, to send you the newsletter you asked for, and to protect the website from abuse and spam.",
            "We do not sell your personal information.",
          ],
        },
        {
          heading: "Legal basis",
          body: ["We process your information with your consent and for our legitimate interest in responding to business enquiries, in line with the Nigeria Data Protection Act 2023 and other applicable law."],
        },
        {
          heading: "Service providers",
          body: ["We use trusted providers to host this website, deliver email and protect forms from spam. They process information only on our instructions."],
        },
        {
          heading: "How long we keep information",
          body: ["We keep enquiry details only for as long as needed to deal with your enquiry and any follow-up, and newsletter details until you unsubscribe."],
        },
        {
          heading: "Your rights",
          body: [`You can ask to access, correct or delete your personal information, withdraw your consent, or unsubscribe from the newsletter at any time by emailing ${site.email}.`],
        },
        {
          heading: "Changes to this policy",
          body: ["We may update this policy from time to time. The latest version will always be available on this page."],
        },
      ]}
    />
  );
}
