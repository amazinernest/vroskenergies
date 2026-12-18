import { photos } from "./media";
import type { RelatedItem } from "@/components/sections/RelatedLinks";

const all: RelatedItem[] = [
  { title: "Company Overview", text: "Who we are, our vision and our mission.", href: "/our-company-overview/", photo: photos.lagosSkyline, eyebrow: "Our company" },
  { title: "Our Business", text: "How we help customers reach their energy goals.", href: "/our-business/", photo: photos.boardroom, eyebrow: "Our company" },
  { title: "Our Operations", text: "The strategic methods behind our work.", href: "/our-operation/", photo: photos.portStorage, eyebrow: "Our company" },
  { title: "Our Core Values", text: "Vision, Resourceful, Optimise, Safety, Knowledgeable.", href: "/our-core-values/", photo: photos.engineerAtWork, eyebrow: "Our company" },
  { title: "Our Roadmap", text: "Where we are, and where we are going.", href: "/our-roadmap/", photo: photos.shipSunset, eyebrow: "Our company" },
  { title: "Our Competence", text: "Expertise across trading, supply and finance.", href: "/our-competence/", photo: photos.tradingScreen, eyebrow: "Our company" },
  { title: "Management Team", text: "The people leading Vrosk Energies.", href: "/management-team/", photo: photos.meeting, eyebrow: "Our company" },
  { title: "Products & Services", text: "Twelve service lines across the value chain.", href: "/our-products-services/", photo: photos.gasCarriers, eyebrow: "What we do" },
  { title: "Sustainability", text: "Communities, environment, health and safety.", href: "/sustainability/", photo: photos.mangroveShore, eyebrow: "Sustainability" },
];

export const related = (hrefs: string[]) => hrefs.map((h) => all.find((a) => a.href === h)!).filter(Boolean);
