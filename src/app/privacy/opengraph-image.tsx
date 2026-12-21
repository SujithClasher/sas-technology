import { renderOgImage, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function OpenGraphImage() {
  return renderOgImage({
    eyebrow: "Legal",
    title: "Privacy Policy",
    subtitle: "How Sas It Technology handles inquiry details and website data.",
    accent: "#4F2FDA",
  });
}
