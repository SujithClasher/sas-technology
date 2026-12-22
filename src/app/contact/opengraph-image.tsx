import { renderOgImage, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";
import { getContactSettings } from "@/lib/cms-store";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const dynamic = "force-dynamic";

export default async function OpenGraphImage() {
  const contact = await getContactSettings();
  return renderOgImage({
    eyebrow: "Contact Us · Free Consultation",
    title: `Start a Project With ${contact.name}.`,
    subtitle: `${contact.address.street}, ${contact.address.city} • ${contact.phoneDisplay} • ${contact.email}`,
    accent: "#FF6B2C",
  });
}
