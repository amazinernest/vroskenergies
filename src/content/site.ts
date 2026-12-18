// Company facts, all taken from the existing vroskenergies.com website.
export const site = {
  name: "Vrosk Energies",
  legalName: "Vrosk Energies",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://vroskenergies.com",
  description:
    "Vrosk Energies is a Lagos-based energy company working across the oil and gas value chain: petroleum product trading, sourcing, storage and distribution, gas sales and marine deliveries.",
  tagline: "Powering Africa’s energy future.",
  email: "info@vroskenergies.com",
  // As listed on the current Contact page. Please confirm before launch (see docs/OUTSTANDING.md).
  phone: "631-696-7601",
  address: {
    lines: ["6 Tunde Fisayo, off Ayinde Akinmade", "Lekki Phase 1, Lagos, Nigeria"],
    street: "6 Tunde Fisayo, off Ayinde Akinmade",
    locality: "Lekki Phase 1, Lagos",
    region: "Lagos State",
    country: "NG",
  },
  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=6+Tunde+Fisayo+Street+Lekki+Phase+1+Lagos",
  vision:
    "To be recognised as one of the leading pioneers of innovative, forward-thinking energy solutions in Africa.",
  mission:
    "To deliver reliable, dependable and creative energy solutions, drawing on technology, our global network and innovative thinking to create maximum value for our clients.",
  // Social profiles: the current site shows icons without working links, so none are published yet.
  socials: [] as { label: string; href: string }[],
};

export const leadershipQuote = {
  quote: "I believe that the key to delivering sustainable energy solutions is to marry innovation with pragmatism.",
  name: "Kehinde Adams",
  role: "Managing Director / Director, Trading",
};

export const businessAreas = [
  {
    title: "Energy Trading",
    text: "Physical and paper trading of refined products, gas oil contracts and crude.",
  },
  {
    title: "Product Sourcing",
    text: "Securing the right petroleum products at competitive prices, on spot or term contracts.",
  },
  {
    title: "Storage & Distribution",
    text: "Importation, storage and distribution of white and heavy petroleum products.",
  },
  {
    title: "Gas Sales",
    text: "Supply of LPG, NGLs, LNG and CNG to commercial and industrial offtakers.",
  },
  {
    title: "Marine Deliveries",
    text: "Ship-to-ship and DAP deliveries, vessel and shipping operations.",
  },
];

export const productRange = [
  "Jet A-1",
  "Liquefied Petroleum Gas",
  "Gasoline",
  "Dual Purpose Kerosene",
  "Diesel",
  "Low and High Pour Fuel Oil",
  "Naphtha",
  "Base Oil",
  "Bitumen",
];
