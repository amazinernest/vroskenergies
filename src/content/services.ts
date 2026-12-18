import { photos, type Photo } from "./media";

// The twelve service lines published on the current Products & Services page, edited for
// clarity and grouped into seven areas. Nothing has been added that the original does not state.
export type ServiceLine = { name: string; text: string };

export type ServiceGroup = {
  slug: string;
  number: string;
  title: string;
  short: string;
  summary: string;
  intro: string;
  lines: ServiceLine[];
  products?: string[];
  photo: Photo;
  detailPhoto: Photo;
};

export const serviceGroups: ServiceGroup[] = [
  {
    slug: "petroleum-products",
    number: "01",
    title: "Import, storage & distribution",
    short: "Petroleum products",
    summary:
      "We import, store and distribute white and heavy petroleum products, from PMS, AGO, Jet A-1 and naphtha to base oils, bitumen and fuel oils.",
    intro:
      "Reliable access to petroleum products underpins every business we serve. We manage the importation, storage and onward distribution of both white and heavy products with precision and care.",
    lines: [
      {
        name: "White products",
        text: "Efficient, dependable import, storage and distribution of white products such as PMS, AGO, jet fuel and naphtha.",
      },
      {
        name: "Heavy products",
        text: "Import, storage and distribution of heavy products including base oils, bitumen and fuel oils, handled with precision and care.",
      },
    ],
    products: ["PMS", "AGO", "Jet fuel", "Naphtha", "Base oils", "Bitumen", "Fuel oils"],
    photo: photos.refineryDay,
    detailPhoto: photos.terminalAerial,
  },
  {
    slug: "product-sourcing-and-trading",
    number: "02",
    title: "Product sourcing & trading",
    short: "Sourcing & trading",
    summary:
      "Our team sources the right products at competitive prices and trades in bulk and ex-tank, so our clients can focus on growing their business.",
    intro:
      "We find the right products at competitive prices and open up new opportunities for our clients, whether they are buying or selling.",
    lines: [
      {
        name: "Product sourcing",
        text: "We handle your product sourcing and identify new opportunities, securing the best products at competitive prices so you can concentrate on growth.",
      },
      {
        name: "Bulk and ex-tank trading",
        text: "Bulk and ex-tank trading that streamlines operations and helps you find the best deals, whether you are buying or selling.",
      },
    ],
    photo: photos.tankerAerial,
    detailPhoto: photos.tankerHorizon,
  },
  {
    slug: "gas-sales",
    number: "03",
    title: "Gas sales",
    short: "LPG, NGLs, LNG & CNG",
    summary:
      "We help clients navigate the gas market and secure the best terms for LPG, NGLs, LNG, CNG and related products.",
    intro:
      "Gas is central to Africa’s energy future. We support clients across the gas market, helping them get the most from their gas products.",
    lines: [
      {
        name: "LPG, NGLs, LNG and CNG",
        text: "Expert support for the sale of liquefied petroleum gas, natural gas liquids, liquefied natural gas and compressed natural gas, helping you navigate the market and secure the best deals.",
      },
    ],
    products: ["LPG", "NGLs", "LNG", "CNG"],
    photo: photos.gasCarriers,
    detailPhoto: photos.gasCarriers,
  },
  {
    slug: "crude-sales-and-brokerage",
    number: "04",
    title: "Crude sales & brokerage",
    short: "Crude oil",
    summary:
      "We guide clients through the complexities of crude oil trading to achieve the best prices and terms.",
    intro:
      "Crude oil trading is complex. Our team helps clients through every stage, with a focus on achieving the best prices and terms.",
    lines: [
      {
        name: "Crude sales and brokerage",
        text: "Support across the crude oil trading process, helping you secure the best prices and deals for your business.",
      },
    ],
    photo: photos.offshoreDusk,
    detailPhoto: photos.offshoreHaze,
  },
  {
    slug: "risk-management-and-derivatives",
    number: "05",
    title: "Risk management & derivatives",
    short: "Structuring & paper trading",
    summary:
      "Structuring, product delivery risk management and gas oil derivatives and futures trading to reduce risk and protect margins.",
    intro:
      "Markets move quickly. We help clients understand their exposure and build tailored solutions that reduce risk and protect value.",
    lines: [
      {
        name: "Structuring and product delivery risk management",
        text: "Structuring and delivery risk management that helps you navigate market complexity and develop tailored solutions to mitigate risk.",
      },
      {
        name: "Gas oil derivatives and futures (paper trading)",
        text: "Derivatives and futures trading for gas oil contracts, with tailored strategies to manage risk and capture value through paper trading.",
      },
    ],
    photo: photos.tradingScreen,
    detailPhoto: photos.tradingScreen,
  },
  {
    slug: "storage-shipping-and-deliveries",
    number: "06",
    title: "Storage, shipping & deliveries",
    short: "STS, DAP & vessel operations",
    summary:
      "Storage solutions, ship-to-ship and DAP deliveries to offtakers, and shipping, vessel and delivery operations.",
    intro:
      "Getting product to the right place, safely and on time, is where value is protected. We manage storage and every stage of marine and onward delivery.",
    lines: [
      {
        name: "Storage solutions",
        text: "Secure storage arrangements that keep products in optimal condition, supported by a team dedicated to reliable, efficient service.",
      },
      {
        name: "STS and DAP deliveries",
        text: "Ship-to-ship and delivered-at-place deliveries to offtakers, ensuring products arrive safely and on time.",
      },
      {
        name: "Shipping, vessel and delivery operations",
        text: "Streamlined shipping, vessel and delivery operations so that products are delivered safely and efficiently.",
      },
    ],
    photo: photos.terminalAerial,
    detailPhoto: photos.shipSunset,
  },
  {
    slug: "marginal-field-and-asset-acquisition",
    number: "07",
    title: "Marginal field & asset acquisition",
    short: "Upstream opportunities",
    summary:
      "Support for marginal field and asset acquisition, helping clients identify opportunities and expand their operations.",
    intro:
      "We help clients unlock new opportunities through marginal field and asset acquisition, from identifying targets to securing the right terms.",
    lines: [
      {
        name: "Marginal field and asset acquisition",
        text: "Expert guidance on marginal field and asset acquisition, helping you find the best opportunities and expand your operations.",
      },
    ],
    photo: photos.pumpjack,
    detailPhoto: photos.pumpjack,
  },
];

export const getServiceGroup = (slug: string) => serviceGroups.find((g) => g.slug === slug);
export const serviceLineCount = serviceGroups.reduce((n, g) => n + g.lines.length, 0);
