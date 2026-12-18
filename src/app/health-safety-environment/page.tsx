import { SustainabilityDetail } from "@/components/sections/SustainabilityDetail";
import { getSustainabilityArea } from "@/content/sustainability";
import { pageMetadata } from "@/lib/seo";

const area = getSustainabilityArea("health-safety-environment");
export const metadata = pageMetadata({ title: area.title, description: area.summary, path: `/${area.slug}/`, image: area.heroPhoto.src });

export default function Page() {
  return <SustainabilityDetail area={area} />;
}
