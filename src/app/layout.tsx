import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { MotionProvider } from "@/components/providers/motion-provider";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { FloatingActions } from "@/components/layout/floating-actions";
import { SITE } from "@/data/site";
import { getStore } from "@/lib/cms-store";
import { getLocalBusinessSchema } from "@/lib/schema";
import "./globals.css";

export const dynamic = "force-dynamic";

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

export async function generateMetadata(): Promise<Metadata> {
  const { contact, services } = await getStore();
  let metadataBase: URL;
  try {
    metadataBase = new URL(contact.url || SITE.url);
  } catch {
    metadataBase = new URL(SITE.url);
  }

  return {
    metadataBase,
    title: {
      default: `${contact.name} — Digital Marketing, Development, CRM & Marketplace Agency`,
      template: `%s | ${contact.name}`,
    },
    description: `${contact.name} in ${contact.address.full} delivers ${services.length} SEO-ready services across digital marketing, app & web development, website design, custom CRM, quick-commerce/marketplace management, and GeM tender filing.`,
    alternates: {
      canonical: "/",
    },
    verification: {
      google: SITE.googleVerification,
    },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url: contact.url,
      siteName: contact.name,
      title: `${contact.name} — Digital Marketing, Development & Marketplace Agency`,
      description:
        "SEO, Google Ads, web & app development, custom CRM, Swiggy/Zomato/Zepto/Amazon/Flipkart account management, and Government/GeM tender filing.",
    },
    twitter: {
      card: "summary_large_image",
      title: `${contact.name} — Digital Marketing, Development & Marketplace Agency`,
      description:
        "SEO, Google Ads, web & app development, custom CRM, marketplace management, and GeM tender filing.",
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { services, contact } = await getStore();
  const localBusiness = getLocalBusinessSchema(contact);

  return (
    <html lang="en" className={`${inter.variable} ${jakarta.variable}`}>
      <body className="min-h-screen bg-white text-[#0B102D] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusiness) }}
        />
        <MotionProvider>
          <SiteHeader services={services} contact={contact} />
          <main id="main-content">{children}</main>
          <SiteFooter services={services} contact={contact} />
          <FloatingActions contact={contact} />
        </MotionProvider>
        {process.env.VERCEL === "1" && <Analytics />}
      </body>
    </html>
  );
}
