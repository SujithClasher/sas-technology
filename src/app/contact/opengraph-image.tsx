import { renderOgImage, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function OpenGraphImage() {
  return renderOgImage({
    eyebrow: "Contact Us",
    title: "Start a Project With Sas It Technology.",
    subtitle: "Sector 63, Noida • +91 8168207399 • sasittechnology@gmail.com",
    accent: "#FF6B2C",
  });
}
