import { renderOgImage, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function OpenGraphImage() {
  return renderOgImage({
    eyebrow: "Selected Work",
    title: "Real Client Builds Across E-Commerce, NGOs & Agencies.",
    subtitle: "My Sanjeevni • Prakritik Bharat • HeartKind Care • GrowTek Media",
    accent: "#FF6B2C",
  });
}
