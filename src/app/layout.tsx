import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { MotionProvider } from "@/components/providers/motion-provider";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { FloatingActions } from "@/components/layout/floating-actions";
import { SITE } from "@/data/site";
import { getLocalBusinessSchema } from "@/lib/schema";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#070F24",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Sas It Technology — Digital Marketing & Web Development Agency, Noida",
    template: "%s | Sas It Technology",
  },
  description:
    "Sas It Technology is a Sector 63, Noida agency delivering SEO, paid marketing, custom web & app development, and UI/UX design built to generate qualified leads.",
  alternates: {
    canonical: "/",
  },
  verification: {
    google: SITE.googleVerification,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE.url,
    siteName: SITE.name,
    title: "Sas It Technology — Digital Marketing & Web Development Agency",
    description:
      "SEO, Google Ads, custom websites, e-commerce, and UI/UX design from Sector 63, Noida.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sas It Technology — Digital Marketing & Web Development Agency",
    description:
      "SEO, Google Ads, custom websites, e-commerce, and UI/UX design from Sector 63, Noida.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const localBusiness = getLocalBusinessSchema();

  return (
    <html lang="en" className={`${inter.variable} ${jakarta.variable}`}>
      <body className="min-h-screen bg-white text-[#0B102D] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusiness) }}
        />
        <MotionProvider>
          <SiteHeader />
          <main id="main-content">{children}</main>
          <SiteFooter />
          <FloatingActions />
        </MotionProvider>
        {process.env.VERCEL === "1" && <Analytics />}
      </body>
    </html>
  );
}
