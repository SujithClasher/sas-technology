import { ImageResponse } from "next/og";
import { getStore } from "@/lib/cms-store";

export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";
export const dynamic = "force-dynamic";

export default async function OpenGraphImage() {
  const { contact, services } = await getStore();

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
            {contact.name} &middot; {contact.address.street}, {contact.address.city}
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "960px" }}>
          <div style={{ fontSize: "62px", fontWeight: 800, lineHeight: 1.05, letterSpacing: "-0.03em" }}>
            Marketing, Web, CRM, Marketplaces &amp; Tenders.
          </div>
          <div style={{ fontSize: "26px", color: "#B4BCD0", lineHeight: 1.4 }}>
            {services.length} Dedicated SEO Pages &bull; Swiggy, Zomato, Zepto, Amazon, Flipkart &amp; GeM
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: "22px", color: "#9A8FFF" }}>
          <span>{contact.url.replace(/^https?:\/\//, "")}</span>
          <span style={{ color: "#FF8A56" }}>{contact.phoneDisplay}</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
