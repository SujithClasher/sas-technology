import { renderOgImage, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";
import { SERVICE_GROUPS, SERVICES_BY_SLUG } from "@/data/services";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICES_BY_SLUG[slug];
  if (!service) {
    return renderOgImage({
      eyebrow: "Services",
      title: "Sas It Technology",
      subtitle: "Digital Marketing, Web Development & Design in Noida.",
    });
  }
  const group = SERVICE_GROUPS[service.group];
  return renderOgImage({
    eyebrow: group.label,
    title: service.name,
    subtitle: service.tagline,
    accent: service.group === "marketing" ? "#FF6B2C" : "#6D5EF8",
  });
}
