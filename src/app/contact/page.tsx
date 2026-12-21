import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { LeadFormSection } from "@/components/home/lead-form-section";
import { FaqSection } from "@/components/home/faq-section";

export const metadata: Metadata = {
  title: "Contact Us — Sector 63, Noida",
  description:
    "Contact Sas It Technology on +91 8168207399, WhatsApp, or email sasittechnology@gmail.com for SEO, Google Ads, web development, and UI/UX design projects.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact · Sector 63, Noida"
        title="Let's plan your next website or growth campaign."
        description="Send us a brief note, call directly on +91 8168207399, or tap WhatsApp. Every form submission routes straight to sasittechnology@gmail.com."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />
      <LeadFormSection />
      <FaqSection />
    </>
  );
}
