import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          background:
            "radial-gradient(circle at 82% 18%, rgba(109,94,248,0.42), transparent 45%), radial-gradient(circle at 18% 85%, rgba(255,107,44,0.28), transparent 42%), #070F24",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div
            style={{
              width: "16px",
              height: "16px",
              borderRadius: "9999px",
              background: "#FF6B2C",
            }}
          />
          <span
            style={{
              fontSize: "24px",
              fontWeight: 700,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "#C8D0E4",
            }}
          >
            Sas It Technology &middot; Sector 63, Noida
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "920px" }}>
          <div style={{ fontSize: "66px", fontWeight: 800, lineHeight: 1.05, letterSpacing: "-0.03em" }}>
            Websites &amp; Digital Marketing Built to Convert Leads.
          </div>
          <div style={{ fontSize: "28px", color: "#B4BCD0", lineHeight: 1.4 }}>
            SEO &bull; Google Ads &bull; Web &amp; App Development &bull; UI/UX Design
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: "22px", color: "#9A8FFF" }}>
          <span>sasittechnology.com</span>
          <span style={{ color: "#FF8A56" }}>+91 8168207399</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
