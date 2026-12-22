import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { ServiceIcon } from "@/components/brand/service-icon";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";
import { SERVICE_GROUP_ORDER, SERVICE_GROUPS } from "@/data/services";
import { getServices } from "@/lib/cms-store";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const services = await getServices();
  return {
    title: `All ${services.length} Services — Marketing, Development, CRM, Marketplaces & Tenders`,
    description: `Explore all ${services.length} dedicated service pages across Digital Marketing, App & Web Development, Website Design Package, CRM Development, Quick-Commerce/Marketplace Management, and Government/GeM Tender Filing.`,
    alternates: { canonical: "/services" },
  };
}

export default async function ServicesPage() {
  const services = await getServices();
  const nonEmptyGroups = SERVICE_GROUP_ORDER.filter((groupId) =>
    services.some((s) => s.group === groupId)
  );

  return (
    <>
      <PageHero
        eyebrow={`All ${services.length} Services`}
        title="Marketing, apps, CRM, marketplaces, and tenders under one roof."
        description="Every service opens on its own SEO-friendly dedicated page with tailored deliverables, workflow steps, FAQs, and direct consultation links."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
      >
        <Button asChild size="lg" variant="cta">
          <Link href="/contact">
            Free Consultation
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Button>
        {nonEmptyGroups.map((g) => {
          const count = services.filter((s) => s.group === g).length;
          return (
            <Button key={g} asChild size="lg" variant="outlineDark">
              <a href={`#${g}`}>
                {SERVICE_GROUPS[g].shortLabel} ({count})
              </a>
            </Button>
          );
        })}
      </PageHero>

      <div className="bg-white">
        {nonEmptyGroups.map((groupId, groupIndex) => {
          const group = SERVICE_GROUPS[groupId];
          const items = services.filter((s) => s.group === groupId);
          return (
            <section
              key={groupId}
              id={groupId}
              className={
                groupIndex % 2 === 1
                  ? "border-y border-[#E4E7F0] bg-[#F7F8FA] py-20 sm:py-24"
                  : "bg-white py-20 sm:py-24"
              }
            >
              <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
                <Reveal className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
                  <div className="max-w-2xl">
                    <p
                      className={`text-[12px] font-semibold uppercase tracking-[0.14em] ${
                        group.accent === "orange" ? "text-[#C2410C]" : "text-[#4F2FDA]"
                      }`}
                    >
                      0{groupIndex + 1} &middot; {group.shortLabel} &middot; {items.length}{" "}
                      {items.length === 1 ? "Service" : "Services"}
                    </p>
                    <h2 className="mt-2 font-heading text-[clamp(1.85rem,3.2vw,2.75rem)] font-bold tracking-[-0.025em] text-[#0B102D]">
                      {group.label}
                    </h2>
                  </div>
                  <p className="max-w-md text-[15px] leading-relaxed text-[#4B5568]">
                    {group.description}
                  </p>
                </Reveal>

                <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {items.map((service, idx) => (
                    <Reveal key={service.slug} delay={Math.min(idx * 0.03, 0.25)}>
                      <Link
                        href={`/services/${service.slug}`}
                        className="group flex h-full flex-col justify-between rounded-[22px] border border-[#E4E7F0] bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#4F2FDA]/35 hover:shadow-[0_18px_42px_-26px_rgba(7,15,36,0.22)]"
                      >
                        <div>
                          <span
                            className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl transition-colors ${
                              group.accent === "orange"
                                ? "bg-[#FFF1EB] text-[#C2410C] group-hover:bg-[#FF6B2C] group-hover:text-[#070F24]"
                                : "bg-[#F3F1FF] text-[#4F2FDA] group-hover:bg-[#4F2FDA] group-hover:text-white"
                            }`}
                          >
                            <ServiceIcon name={service.icon} className="h-5 w-5" />
                          </span>
                          <h3 className="mt-5 font-heading text-lg font-bold text-[#0B102D]">
                            {service.name}
                          </h3>
                          <p className="mt-2 text-[14px] leading-relaxed text-[#4B5568]">
                            {service.excerpt}
                          </p>
                        </div>

                        <span className="mt-5 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#4F2FDA] transition group-hover:text-[#C2410C]">
                          Explore service
                          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                        </span>
                      </Link>
                    </Reveal>
                  ))}
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
}
