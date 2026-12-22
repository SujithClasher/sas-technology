import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { getContactSettings } from "@/lib/cms-store";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const contact = await getContactSettings();
  return {
    title: "Privacy Policy",
    description: `How ${contact.name} handles consultation form submissions, contact correspondence, analytics, and embedded map services.`,
    alternates: { canonical: "/privacy" },
  };
}

export default async function PrivacyPage() {
  const contact = await getContactSettings();

  return (
    <>
      <PageHero
        eyebrow="Legal · [CONFIRM]"
        title="Privacy Policy"
        description={`Plain-English overview of how this website collects and uses information when you reach out to ${contact.name}.`}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]}
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-3xl space-y-8 px-5 text-[15.5px] leading-[1.78] text-[#3B4457] sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-amber-200 bg-amber-50/85 px-5 py-3.5 text-[13px] text-amber-950">
            <strong>[CONFIRM]</strong> Standard agency privacy template — please have legal counsel review and confirm effective date before production launch.
          </div>

          <div>
            <h2 className="font-heading text-2xl font-bold text-[#0B102D]">
              1. Information You Share With Us
            </h2>
            <p className="mt-3">
              When you submit a consultation or contact inquiry on this website, we store the details you provide (name, phone number, email address, requested service, and project notes) so our team can review and respond to your request. You may also reach us directly via{" "}
              <a
                href={`mailto:${contact.email}`}
                className="font-semibold text-[#4F2FDA] underline underline-offset-4"
              >
                {contact.email}
              </a>{" "}
              or WhatsApp.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-2xl font-bold text-[#0B102D]">
              2. Spam Prevention &amp; Validation
            </h2>
            <p className="mt-3">
              Our inquiry form validates inputs with structured rules and includes a hidden honeypot field to filter automated spam without intrusive CAPTCHAs.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-2xl font-bold text-[#0B102D]">
              3. Analytics &amp; Embedded Services
            </h2>
            <p className="mt-3">
              In production, this site uses Vercel Analytics to measure aggregate traffic and performance trends without selling personal data. Clicking WhatsApp, phone, email, or embedded Google Maps links takes you to those respective third-party services under their own privacy policies.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-2xl font-bold text-[#0B102D]">
              4. Data Requests &amp; Contact
            </h2>
            <p className="mt-3">
              We do not sell or rent your contact details to third parties. To request correction or deletion of an inquiry you previously submitted, email{" "}
              <a
                href={`mailto:${contact.email}`}
                className="font-semibold text-[#4F2FDA] underline underline-offset-4"
              >
                {contact.email}
              </a>{" "}
              or call {contact.phoneDisplay}.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
