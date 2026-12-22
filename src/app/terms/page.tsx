import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { getContactSettings } from "@/lib/cms-store";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const contact = await getContactSettings();
  return {
    title: "Terms & Conditions",
    description: `General website usage terms and engagement guidelines for ${contact.name}.`,
    alternates: { canonical: "/terms" },
  };
}

export default async function TermsPage() {
  const contact = await getContactSettings();

  return (
    <>
      <PageHero
        eyebrow="Legal · [CONFIRM]"
        title="Terms & Conditions"
        description={`General terms governing the use of the ${contact.name} website and informational materials.`}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Terms & Conditions" }]}
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-3xl space-y-8 px-5 text-[15.5px] leading-[1.78] text-[#3B4457] sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-amber-200 bg-amber-50/85 px-5 py-3.5 text-[13px] text-amber-950">
            <strong>[CONFIRM]</strong> Standard agency terms template — please have legal counsel review and confirm jurisdiction and effective date before production launch.
          </div>

          <div>
            <h2 className="font-heading text-2xl font-bold text-[#0B102D]">
              1. Informational Content
            </h2>
            <p className="mt-3">
              Content on {contact.url} describes our services, sample workflow visuals, and portfolio examples for informational purposes. Any dashboard preview labelled &ldquo;Illustrative&rdquo; represents example tracking layouts rather than guaranteed or live client results.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-2xl font-bold text-[#0B102D]">
              2. Project Scopes &amp; Agreements
            </h2>
            <p className="mt-3">
              Submitting a consultation form does not create a binding contract. Deliverables, timelines, payment schedules, and revision terms are governed strictly by a separate written proposal or statement of work agreed upon by both parties.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-2xl font-bold text-[#0B102D]">
              3. Intellectual Property
            </h2>
            <p className="mt-3">
              The {contact.name} name, logo, and original website copy and code belong to {contact.legalName}. Third-party client logos and project screenshots appear strictly as portfolio references and remain the property of their respective owners.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-2xl font-bold text-[#0B102D]">
              4. External Links &amp; Contact
            </h2>
            <p className="mt-3">
              Links to external services (such as Google Maps or WhatsApp) are provided for convenience. Questions regarding these terms can be directed to{" "}
              <a
                href={`mailto:${contact.email}`}
                className="font-semibold text-[#4F2FDA] underline underline-offset-4"
              >
                {contact.email}
              </a>{" "}
              or {contact.phoneDisplay}.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
