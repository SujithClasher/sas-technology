import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { LeadFormSection } from "@/components/home/lead-form-section";
import { FaqSection } from "@/components/home/faq-section";
import { getStore } from "@/lib/cms-store";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const { contact } = await getStore();
  return {
    title: `Contact Us & Free Consultation — ${contact.address.street}, ${contact.address.city}`,
    description: `Contact ${contact.name} on ${contact.phoneDisplay}, WhatsApp, or ${contact.email} for digital marketing, app & web development, CRM, marketplace account management, and GeM tender filing.`,
    alternates: { canonical: "/contact" },
  };
}

export default async function ContactPage() {
  const { services, contact } = await getStore();

  return (
    <>
      <PageHero
        eyebrow={`Contact Us · ${contact.address.street}, ${contact.address.city}`}
        title="Book your Free Consultation."
        description={`Send us your project details below, call ${contact.phoneDisplay}, or message us on WhatsApp. Every submission is saved directly for our team.`}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact Us" }]}
      />
      <LeadFormSection services={services} contact={contact} source="Contact Page Form" />
      <FaqSection contact={contact} />
    </>
  );
}
