import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AlertCircle, ArrowRight, CheckCircle2, MessageCircle } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { ServiceIcon } from "@/components/brand/service-icon";
import { LeadFormSection } from "@/components/home/lead-form-section";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Reveal } from "@/components/motion/reveal";
import { SERVICE_GROUPS } from "@/data/services";
import { getWhatsAppUrl } from "@/data/site";
import { getStore } from "@/lib/cms-store";
import { getServiceSchema } from "@/lib/schema";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const { services, contact } = await getStore();
  const service = services.find((s) => s.slug === slug);
  if (!service) return {};

  const title = service.seoTitle || `${service.name} in ${contact.address.city} & India`;
  const description = service.seoDescription || service.heroDescription;

  return {
    title,
    description,
    keywords: service.seoKeywords,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title,
      description,
      url: `${contact.url}/services/${service.slug}`,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { services, contact } = await getStore();
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();

  const group = SERVICE_GROUPS[service.group];
  const related = service.relatedSlugs
    .map((relSlug) => services.find((s) => s.slug === relSlug))
    .filter((s): s is NonNullable<typeof s> => Boolean(s))
    .slice(0, 3);

  const fallbackRelated =
    related.length > 0
      ? related
      : services
          .filter((s) => s.group === service.group && s.slug !== service.slug)
          .slice(0, 3);

  const serviceSchema = getServiceSchema(service, contact);
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: contact.url },
      { "@type": "ListItem", position: 2, name: "Services", item: `${contact.url}/services` },
      {
        "@type": "ListItem",
        position: 3,
        name: service.name,
        item: `${contact.url}/services/${service.slug}`,
      },
    ],
  };
  const faqSchema =
    service.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: service.faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.answer,
            },
          })),
        }
      : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}

      {/* 1. Hero */}
      <PageHero
        eyebrow={`${group.label} · ${contact.address.street}, ${contact.address.city}`}
        title={service.name}
        description={service.heroDescription}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: service.name },
        ]}
      >
        <Button asChild size="xl" variant="cta">
          <a href="#lead-form">
            Free Consultation
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </Button>
        <Button asChild size="xl" variant="outlineDark">
          <a
            href={getWhatsAppUrl(
              `Hello! I contacted you through the ${contact.name} website regarding ${service.name}.`,
              contact
            )}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle className="h-4 w-4 text-[#4ADE80]" aria-hidden="true" />
            WhatsApp About {service.shortName}
          </a>
        </Button>
      </PageHero>

      {/* 2. Optional SEO Overview */}
      {service.overview && (
        <section className="border-b border-[#E4E7F0] bg-[#F7F8FA] py-14 sm:py-16">
          <div className="mx-auto max-w-5xl px-5 sm:px-6 lg:px-8">
            <Reveal>
              <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#4F2FDA]">
                Overview
              </p>
              <h2 className="mt-2 font-heading text-2xl font-bold tracking-[-0.02em] text-[#0B102D] sm:text-3xl">
                Why businesses choose our {service.name}
              </h2>
              <p className="mt-4 text-[16px] leading-[1.78] text-[#3B4457]">
                {service.overview}
              </p>
            </Reveal>
          </div>
        </section>
      )}

      {/* 3. Problem + Deliverables */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <Reveal className="lg:col-span-5">
              <div className="rounded-[24px] border border-[#F5D3C2] bg-gradient-to-br from-[#FFF4EE] via-white to-[#FFF8F5] p-7 sm:p-8">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FF6B2C]/15 text-[#C2410C]">
                  <AlertCircle className="h-5 w-5" aria-hidden="true" />
                </span>
                <p className="mt-5 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#C2410C]">
                  The Challenge
                </p>
                <h2 className="mt-2 font-heading text-2xl font-bold tracking-[-0.02em] text-[#0B102D]">
                  What usually holds {service.shortName.toLowerCase()} back
                </h2>
                <p className="mt-4 text-[15.5px] leading-[1.7] text-[#3B4457]">
                  {service.problem}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-7">
              <div className="rounded-[24px] border border-[#E4E7F0] bg-[#F7F8FA] p-7 sm:p-9">
                <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#4F2FDA]">
                  What You Receive
                </p>
                <h2 className="mt-2 font-heading text-2xl font-bold tracking-[-0.02em] text-[#0B102D] sm:text-3xl">
                  Key deliverables included
                </h2>
                <p className="mt-2 text-[14.5px] text-[#4B5568]">
                  Exact scope and timelines are confirmed in writing after our kickoff discussion.
                </p>

                <ul className="mt-6 space-y-3.5">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3.5 rounded-[16px] border border-[#E4E7F0] bg-white px-4 py-3.5"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0 text-[#4F2FDA]"
                        aria-hidden="true"
                      />
                      <span className="text-[15px] leading-snug text-[#162038]">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4. Process */}
      <section className="border-y border-[#E4E7F0] bg-[#F7F8FA] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl">
            <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#4F2FDA]">
              How We Deliver
            </p>
            <h2 className="mt-2.5 font-heading text-[clamp(1.9rem,3.2vw,2.75rem)] font-bold tracking-[-0.025em] text-[#0B102D]">
              Our {service.process.length}-step workflow for {service.shortName}.
            </h2>
          </Reveal>

          <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {service.process.map((step, idx) => (
              <Reveal key={`${step.step}-${step.title}`} delay={idx * 0.06}>
                <li className="flex h-full flex-col rounded-[22px] border border-[#E4E7F0] bg-white p-6">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#070F24] font-heading text-sm font-bold text-[#C2BAFF]">
                    {step.step}
                  </span>
                  <h3 className="mt-5 font-heading text-lg font-bold text-[#0B102D]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-[#4B5568]">
                    {step.detail}
                  </p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* 5. FAQ */}
      {service.faqs.length > 0 && (
        <section className="bg-white py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-12">
              <Reveal className="lg:col-span-5">
                <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#C2410C]">
                  FAQ
                </p>
                <h2 className="mt-2.5 font-heading text-3xl font-bold tracking-[-0.025em] text-[#0B102D]">
                  Common questions about {service.name}.
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed text-[#4B5568]">
                  Have another question before scoping? Use the consultation form below or message us on WhatsApp.
                </p>
              </Reveal>
              <Reveal delay={0.08} className="lg:col-span-7">
                <Accordion type="single" collapsible defaultValue="sfaq-0" className="space-y-3">
                  {service.faqs.map((faq, idx) => (
                    <AccordionItem key={faq.question} value={`sfaq-${idx}`}>
                      <AccordionTrigger>{faq.question}</AccordionTrigger>
                      <AccordionContent>{faq.answer}</AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </Reveal>
            </div>
          </div>
        </section>
      )}

      {/* 6. Related Services */}
      {fallbackRelated.length > 0 && (
        <section className="border-t border-[#E4E7F0] bg-[#F7F8FA] py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
            <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#4F2FDA]">
                  Related Services
                </p>
                <h2 className="mt-2 font-heading text-2xl font-bold tracking-[-0.02em] text-[#0B102D] sm:text-3xl">
                  Often paired with {service.shortName}
                </h2>
              </div>
              <Link
                href="/services"
                className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#4F2FDA] hover:text-[#C2410C]"
              >
                Browse all {services.length} services
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Reveal>

            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {fallbackRelated.map((rel, idx) => (
                <Reveal key={rel.slug} delay={idx * 0.06}>
                  <Link
                    href={`/services/${rel.slug}`}
                    className="group flex h-full flex-col justify-between rounded-[22px] border border-[#E4E7F0] bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#4F2FDA]/35 hover:shadow-[0_18px_40px_-26px_rgba(7,15,36,0.22)]"
                  >
                    <div>
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F3F1FF] text-[#4F2FDA] transition-colors group-hover:bg-[#4F2FDA] group-hover:text-white">
                        <ServiceIcon name={rel.icon} className="h-5 w-5" />
                      </span>
                      <h3 className="mt-4 font-heading text-lg font-bold text-[#0B102D]">
                        {rel.name}
                      </h3>
                      <p className="mt-2 text-[14px] leading-relaxed text-[#4B5568]">
                        {rel.excerpt}
                      </p>
                    </div>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#4F2FDA]">
                      Learn more
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </span>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 7. Pre-selected Free Consultation Form */}
      <LeadFormSection
        services={services}
        contact={contact}
        defaultService={service.name}
        source={`Service Page: ${service.name}`}
      />
    </>
  );
}
