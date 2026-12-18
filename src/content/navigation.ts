import { photos, type Photo } from "./media";

export type NavLink = { label: string; href: string; description?: string };
export type NavItem = {
  label: string;
  href: string;
  children?: NavLink[];
  feature?: { title: string; text: string; href: string; photo: Photo };
};

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Our Company",
    href: "/our-company-overview/",
    children: [
      { label: "Company Overview", href: "/our-company-overview/", description: "Who we are, our vision and mission" },
      { label: "Our Business", href: "/our-business/", description: "How we serve our customers" },
      { label: "Our Operations", href: "/our-operation/", description: "Our strategic methods" },
      { label: "Our Core Values", href: "/our-core-values/", description: "The V-R-O-S-K principles" },
      { label: "Our Roadmap", href: "/our-roadmap/", description: "Where we are and where we’re going" },
      { label: "Our Competence", href: "/our-competence/", description: "Expertise across trading and supply" },
      { label: "Management Team", href: "/management-team/", description: "The people leading Vrosk" },
    ],
    feature: {
      title: "Building from downstream",
      text: "Our strategy is to grow organically from the downstream sector, then diversify across the energy space.",
      href: "/our-roadmap/",
      photo: photos.terminalAerial,
    },
  },
  { label: "Products & Services", href: "/our-products-services/" },
  {
    label: "Sustainability",
    href: "/sustainability/",
    children: [
      { label: "Community Relations & CSR", href: "/community-relations-csr/", description: "Partnership with our host communities" },
      { label: "Environmental Risks", href: "/environmental-risks/", description: "Identifying and managing our impact" },
      { label: "Health, Safety & Environment", href: "/health-safety-environment/", description: "Our HSE policy and standards" },
    ],
    feature: {
      title: "Responsible energy",
      text: "How we look after our people, our host communities and the environment.",
      href: "/sustainability/",
      photo: photos.mangroveShore,
    },
  },
  {
    label: "Partners",
    href: "/partners/",
    children: [
      { label: "Krosk Partners Limited", href: "/krosk-partners-limited/", description: "Inter-dealer brokerage" },
      { label: "Zrosk", href: "/zrosk/", description: "Alternative investment management" },
      { label: "Trosk", href: "/trosk/", description: "Dubai-based investment group" },
    ],
  },
  { label: "News & Insights", href: "/news-and-insights/" },
];

export const footerNav = {
  company: mainNav[1].children!,
  sustainability: [{ label: "Sustainability Overview", href: "/sustainability/" }, ...mainNav[3].children!],
  partners: [{ label: "All Partners", href: "/partners/" }, ...mainNav[4].children!],
  legal: [
    { label: "Privacy Policy", href: "/privacy-policy/" },
    { label: "Terms of Use", href: "/terms-of-use/" },
  ],
};
