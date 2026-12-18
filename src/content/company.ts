import { photos } from "./media";

// Company pages content, edited from the existing website.

export const overview = {
  paragraphs: [
    "Our understanding of the energy sector and its core business drivers allows us to combine new technology, knowledge of the African region, access to capital and key partnerships to deliver innovative, practical solutions for our clients and customers.",
    "We aspire to make a meaningful impact on the African energy landscape through outstanding operational delivery across the entire oil and gas value chain, and we are committed to business practices that are dependable and built to stand the test of time.",
    "While we are committed to every sector of the energy industry, our strategy is to grow organically from the downstream sector before diversifying into other sectors. Vrosk Energies will be involved in the large-scale export and import of petroleum products, and in key investments across other energy sectors, with the aim of becoming a leading player in West Africa’s energy industry.",
    "We will trade an extensive range of refined petroleum products and crude oil throughout Africa.",
  ],
};

export const business = {
  lead: "We help our customers achieve the energy outcomes they need in the most efficient, effective and cost-conscious way.",
  body: "Our operations are built on developing and applying innovative thinking to deliver services across the oil and gas industry.",
};

export const operations = {
  intro:
    "At the core of our operations is a commitment to innovative thinking. We develop and apply new ideas to deliver services in the oil and gas industry that make a real difference, and our team is always looking for ways to improve our processes and better serve our clients.",
  methods: [
    {
      title: "Efficient procurement and supply",
      text: "We understand how important reliable, timely access to petroleum products is. We work closely with our partners so customers always have the fuel they need, whether that means sourcing new suppliers, negotiating better prices or streamlining logistics.",
      photo: photos.tankerAerial,
    },
    {
      title: "Strategic international partnerships",
      text: "We have built strong relationships with key industry players. Through these partnerships we combine our collective expertise and resources to deliver solutions that meet each customer’s needs.",
      photo: photos.boardroom,
    },
    {
      title: "Effective product storage",
      text: "Proper storage and handling are essential to product quality and safety. Our team has extensive experience designing and managing storage solutions tailored to each client’s requirements.",
      photo: photos.portStorage,
    },
    {
      title: "Commercial awareness",
      text: "We follow the market dynamics that drive the oil and gas industry closely. This allows us to give customers up-to-date market intelligence and help them make informed decisions in a fast-moving landscape.",
      photo: photos.tradingScreen,
    },
  ],
};

export const coreValues = [
  { letter: "V", title: "Vision", text: "We look ahead, building today for the energy needs of tomorrow." },
  { letter: "R", title: "Resourceful", text: "We find practical ways to deliver, whatever the market brings." },
  { letter: "O", title: "Optimise", text: "We continually refine how we work to create more value for clients." },
  { letter: "S", title: "Safety", text: "We protect our people, partners, communities and the environment." },
  { letter: "K", title: "Knowledgeable", text: "We bring deep market and operational expertise to every decision." },
];
// The current site lists the five value names only. The one-line descriptions above are
// new copy written for this redesign and are flagged for approval in docs/OUTSTANDING.md.

export const roadmap = {
  intro:
    "We are committed to expanding our services and capabilities to serve our clients better and stay ahead of the market. This is where we are, and where we are going.",
  stages: [
    "Product trading: importation, distribution and sales",
    "Crude brokerage and sales",
    "Gas sales and distribution: LPG, CNG and LNG",
    "Gas logistics",
    "Asset acquisition: terminal storage tanks",
    "Inland storage terminal for gas and products",
    "Vessel operations and shipping",
    "Marginal field investment",
    "Refinery acquisition",
  ],
};

export const competence = {
  intro:
    "Our team has wide experience in sourcing and placing cargoes on a spot or long-term contract basis, using the derivatives market to extract value when converting paper positions into physical deliveries, and structuring financing and pre-financing for product importation.",
  items: [
    "Sourcing and placement of cargoes on a spot or long-term contract basis",
    "Using the derivatives market to extract value when converting a paper position into physical deliveries",
    "A robust sales and distribution channel for petroleum products",
    "Access to government-allocated cargoes",
    "Strategic trading models that ensure cost-effective deliveries",
    "A strong open-market bulk sales model, with confirmed-order sales to credible major marketers and companies",
    "Oil price risk management products designed to remove or limit customer exposure",
    "Effective, efficient access to the global shipping network",
    "Marine product supply to international oil companies",
    "Structured financing and pre-financing for product importation",
  ],
};
