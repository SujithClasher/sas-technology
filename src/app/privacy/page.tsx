import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${SITE.name} handles inquiry form submissions, email correspondence, analytics, and embedded map services.`,
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal · [CONFIRM]"
        title="Privacy Policy"
        description="Plain-English overview of how this website collects and uses information when you reach out to Sas It Technology."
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
              When you submit the inquiry form on our website, we collect your name, phone number, email address, selected service, and project message solely to respond to your request. Submissions are delivered to{" "}
              <a
                href={`mailto:${SITE.email}`}
                className="font-semibold text-[#4F2FDA] underline underline-offset-4"
              >
                {SITE.email}
              </a>{" "}
              via our transactional email provider (Resend).
            </p>
          </div>

          <div>
            <h2 className="font-heading text-2xl font-bold text-[#0B102D]">
              2. Spam Prevention &amp; Validation
            </h2>
            <p className="mt-3">
              Our lead form uses server-side input validation and a hidden honeypot field to block automated spam submissions without requiring intrusive CAPTCHAs.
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
                href={`mailto:${SITE.email}`}
                className="font-semibold text-[#4F2FDA] underline underline-offset-4"
              >
                {SITE.email}
              </a>{" "}
              or call {SITE.phoneDisplay}.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
