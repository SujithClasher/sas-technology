import { renderOgImage, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";
import { SERVICE_GROUPS } from "@/data/services";
import { getServiceBySlug } from "@/lib/cms-store";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const dynamic = "force-dynamic";

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
  if (!service) {
    return renderOgImage({
      eyebrow: "Services",
      title: "Sas It Technology",
      subtitle: "Digital Marketing, Development, CRM, Marketplaces & Tenders.",
    });
  }
  const group = SERVICE_GROUPS[service.group];
  return renderOgImage({
    eyebrow: group.label,
    title: service.name,
    subtitle: service.tagline,
    accent: group.accent === "orange" ? "#FF6B2C" : "#6D5EF8",
  });
}
