import { renderOgImage, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";
import { getServices } from "@/lib/cms-store";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const dynamic = "force-dynamic";

export default async function OpenGraphImage() {
  const services = await getServices();
  return renderOgImage({
    eyebrow: `All ${services.length} Services`,
    title: "Marketing, Dev, CRM, Marketplaces & Tenders.",
    subtitle: "Dedicated SEO-ready service pages delivered from Sector 63, Noida.",
    accent: "#4F2FDA",
  });
}
