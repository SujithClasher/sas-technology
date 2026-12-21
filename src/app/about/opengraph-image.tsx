import { renderOgImage, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function OpenGraphImage() {
  return renderOgImage({
    eyebrow: "About Us",
    title: "Sas It Technology — Sector 63, Noida.",
    subtitle: "Digital marketing, web engineering, and UI/UX design under one roof.",
    accent: "#6D5EF8",
  });
}
