import { renderOgImage, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function OpenGraphImage() {
  return renderOgImage({
    eyebrow: "Blog",
    title: "Practical SEO, Google Ads & Web Design Guides.",
    subtitle: "Written by Sas It Technology — Sector 63, Noida.",
    accent: "#4F2FDA",
  });
}
