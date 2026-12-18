// Partner information as published on the current Vrosk Energies partner pages.
// Figures are the partners' own published figures, quoted from the current site.
export type Partner = {
  slug: string;
  name: string;
  short: string;
  logo?: { src: string; width: number; height: number };
  website?: string;
  highlight: { value: number; prefix?: string; suffix: string; label: string };
  description: string[];
};

export const partners: Partner[] = [
  {
    slug: "krosk-partners-limited",
    name: "Krosk Partners Limited",
    short: "Inter-dealer brokerage",
    logo: { src: "/brand/krosk-logo.svg", width: 960, height: 330 },
    website: "https://www.kroskpartners.com/",
    highlight: {
      value: 15,
      prefix: "₦",
      suffix: " trillion+",
      label: "in financial instruments traded over five years",
    },
    description: [
      "Incorporated in May 2015, Krosk Partners Limited (KPL) is a Nigerian inter-dealer brokerage company. It acts as an intermediary, facilitating trade executions between FMDQ-licensed dealing members and other financial institutions, including pension fund administrators.",
      "KPL is registered with the Securities and Exchange Commission (SEC) and licensed by FMDQ Securities Exchange.",
    ],
  },
  {
    slug: "zrosk",
    name: "Zrosk",
    short: "Alternative investment management",
    logo: { src: "/brand/zrosk-logo.png", width: 518, height: 366 },
    website: "https://www.zrosk.com/",
    highlight: { value: 150, prefix: "$", suffix: "m", label: "approximate assets under management" },
    description: [
      "Zrosk Investment Management is an SEC-licensed alternative investment management company focused on deploying capital in underserved markets and communities.",
      "The business operates across four verticals: venture capital, private credit, strategic investments and proprietary trading. Across all strategies, the company manages approximately $150 million of assets.",
    ],
  },
  {
    slug: "trosk",
    name: "Trosk",
    short: "Dubai-based investment group",
    highlight: { value: 200, prefix: "$", suffix: "m+", label: "in direct and indirect investment portfolios" },
    description: [
      "Trosk is a Dubai-registered business with an investment portfolio across West Africa and global markets, valued at more than $200 million, with key investments in oil and gas, commodities, finance and manufacturing, among other sectors.",
      "Vrosk Energies was born of Trosk’s ambition not only to hold third-party investments in oil and gas, but to participate directly in West Africa’s energy sector.",
    ],
  },
];

export const getPartner = (slug: string) => partners.find((p) => p.slug === slug)!;
