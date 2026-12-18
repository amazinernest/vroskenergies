import { PartnerDetail } from "@/components/sections/PartnerDetail";
import { getPartner } from "@/content/partners";
import { pageMetadata } from "@/lib/seo";

const partner = getPartner("krosk-partners-limited");
export const metadata = pageMetadata({ title: partner.name, description: partner.description[0], path: `/${partner.slug}/` });

export default function Page() {
  return <PartnerDetail partner={partner} />;
}
