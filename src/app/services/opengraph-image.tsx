import { renderOgImage, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function OpenGraphImage() {
  return renderOgImage({
    eyebrow: "All 27 Services",
    title: "Digital Marketing, Development & Design.",
    subtitle: "9 Marketing • 9 Development • 9 Design — delivered from Sector 63, Noida.",
    accent: "#4F2FDA",
  });
}
