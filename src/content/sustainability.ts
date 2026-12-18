import { photos, type Photo } from "./media";

export type SustainabilityArea = {
  slug: string;
  number: string;
  title: string;
  summary: string;
  photo: Photo;
  heroPhoto: Photo;
  body: string[];
  commitments?: string[];
};

export const sustainabilityAreas: SustainabilityArea[] = [
  {
    slug: "community-relations-csr",
    number: "01",
    title: "Community Relations & CSR",
    summary:
      "Building long-lasting relationships with the communities where we operate, and delivering value beyond our core business.",
    photo: photos.forestAerial,
    heroPhoto: photos.lagosCity,
    body: [
      "Community relations and corporate social responsibility play a vital role in our operations. We are committed to building long-lasting relationships with the communities in which we operate, and to delivering value beyond our core business.",
      "Our community relations strategy centres on fostering partnerships with local communities and stakeholders, promoting open communication, and ensuring our operations are carried out with respect for the environment and the people who live in it.",
      "We recognise that our operations can affect the environment, and we are committed to minimising that impact through responsible operational practices.",
      "For us, CSR is not a box-ticking exercise. It is a fundamental part of our business philosophy, and we are committed to making a positive impact on the communities in which we operate.",
    ],
    commitments: [
      "Partnerships with local communities and stakeholders",
      "Open, two-way communication",
      "Operations that respect people and the environment",
      "Responsible practices that minimise our impact",
    ],
  },
  {
    slug: "environmental-risks",
    number: "02",
    title: "Environmental Risk Management",
    summary:
      "Identifying, assessing and managing the environmental risks associated with our activities across the value chain.",
    photo: photos.mangroves,
    heroPhoto: photos.mangroveShore,
    body: [
      "We recognise the importance of protecting the environment and managing the environmental risks associated with our operations, and we are committed to carrying out our work in a way that is environmentally responsible and sustainable.",
      "As an energy company, we understand that our operations can affect the environment. We have therefore put in place policies and procedures to identify, assess and manage environmental risks associated with our activities across the entire oil and gas value chain.",
      "We work closely with regulatory bodies and environmental experts to ensure our operations comply with relevant laws and regulations, and we continually review and improve our environmental management systems to minimise our impact, conserve natural resources and reduce emissions.",
    ],
    commitments: [
      "Identify, assess and manage environmental risk",
      "Work with regulators and environmental experts",
      "Comply with relevant laws and regulations",
      "Continually improve our environmental management systems",
    ],
  },
  {
    slug: "health-safety-environment",
    number: "03",
    title: "Health, Safety & Environment",
    summary:
      "Safety procedures based on the requirements of ISO 9001 and the UK Health and Safety Executive HS(G) guidelines.",
    photo: photos.safetyTeam,
    heroPhoto: photos.safetyNight,
    body: [
      "We recognise the importance of our host communities, the environment, the health and safety of our staff and partners, and the general wellbeing of all our stakeholders. Our HSE policy is driven by a commitment to treat our stakeholders and immediate communities with equity, respect and honesty.",
      "Our safety procedures incorporate all aspects of HSE and are based on the requirements of ISO 9001 and the UK Health and Safety Executive HS(G) guidelines for effective safety management and environmental standards.",
      "Our health, safety, environment and quality standards are of paramount importance. Through dedicated HSE management, we will maintain highly effective, proactive health, safety, environmental and quality systems and practices, guided by the procedures set out in our HSE manual.",
    ],
    commitments: [
      "Treat stakeholders and communities with equity, respect and honesty",
      "Procedures based on ISO 9001 requirements",
      "Aligned with UK HSE HS(G) guidelines",
      "Proactive HSE and quality systems, guided by our HSE manual",
    ],
  },
];

export const getSustainabilityArea = (slug: string) => sustainabilityAreas.find((a) => a.slug === slug)!;
