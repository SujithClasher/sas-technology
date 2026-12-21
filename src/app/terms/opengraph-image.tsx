import { renderOgImage, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function OpenGraphImage() {
  return renderOgImage({
    eyebrow: "Legal",
    title: "Terms & Conditions",
    subtitle: "Website usage terms and engagement guidelines for Sas It Technology.",
    accent: "#4F2FDA",
  });
}
