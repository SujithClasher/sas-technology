"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { ServiceIcon } from "@/components/brand/service-icon";
import { Reveal } from "@/components/motion/reveal";
import {
  SERVICE_GROUP_ORDER,
  SERVICE_GROUPS,
  type ServiceGroup,
  type ServiceItem,
} from "@/data/services";
import { cn } from "@/lib/utils";

export function ServicesBentoSection({
  services,
}: {
  services: ServiceItem[];
}) {
  const [activeGroup, setActiveGroup] = useState<ServiceGroup>("marketing");

  const byGroup = (group: ServiceGroup) =>
    services.filter((s) => s.group === group);

  const activeServices = byGroup(activeGroup);

  const pick = (slug: string, fallbackGroup: ServiceGroup) =>
    services.find((s) => s.slug === slug) ??
    byGroup(fallbackGroup)[0] ??
    services[0];

  const devLead = pick("app-development", "development");
  const seo = pick("seo-services", "marketing");
  const crm = pick("custom-crm-development", "crm");
  const marketplace = pick("amazon-seller-account-management", "marketplace");
  const design = pick("ui-ux-design", "design");

  const devCount = byGroup("development").length;
  const marketplaceCount = byGroup("marketplace").length;

  return (
    <section id="services" className="bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#4F2FDA]">
              Capabilities &middot; {services.length} Dedicated Service Pages
            </p>
            <h2 className="mt-3 font-heading text-[clamp(2rem,3.6vw,3.15rem)] font-bold leading-[1.07] tracking-[-0.03em] text-[#0B102D]">
              One partner for growth, apps, CRM, marketplaces &amp; tenders.
            </h2>
          </div>
          <p className="max-w-md text-[15px] leading-relaxed text-[#4B5568]">
            Five specialized teams—Marketing, App &amp; Web Development, Design, CRM Development, and Marketplace &amp; Tender Management—each with its own SEO-friendly page.
          </p>
        </Reveal>

        {/* Bento Grid */}
        <div className="mt-12 grid gap-4 md:grid-cols-6 lg:gap-5">
          {/* Card 1 — Large dark featured card (App & Web Development) */}
          {devLead && (
            <Reveal className="md:col-span-4">
              <Link
                href={`/services/${devLead.slug}`}
                className="group relative flex h-full min-h-[290px] flex-col justify-between overflow-hidden rounded-[24px] bg-[#070F24] p-7 text-white shadow-[0_24px_60px_-30px_rgba(7,15,36,0.55)] transition-all duration-300 hover:-translate-y-1 sm:p-9"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-hero-grid opacity-45"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#6D5EF8]/35 blur-3xl transition-transform duration-500 group-hover:scale-125"
                />
                <div className="relative flex items-start justify-between gap-4">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-white/15 bg-white/[0.08] text-[#B4AAFF]">
                    <ServiceIcon name={devLead.icon} className="h-5 w-5" />
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.05] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#DCE2F5]">
                    Development &middot; {devCount} Services
                  </span>
                </div>

                <div className="relative mt-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
                  <div className="max-w-lg">
                    <h3 className="font-heading text-2xl font-bold tracking-[-0.02em] sm:text-3xl">
                      App &amp; Web Development
                    </h3>
                    <p className="mt-2.5 text-[15px] leading-relaxed text-[#B8C2D9]">
                      {devLead.excerpt}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {["Mobile Apps", "WordPress", "PHP & CMS", "Magento & Portals"].map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-white/12 bg-white/[0.06] px-3 py-1 text-[12px] text-[#DCE2F5]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#FF6B2C] text-[#070F24] transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1">
                    <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </Reveal>
          )}

          {/* Card 2 — Highlight orange-tinted Marketing card (SEO) */}
          {seo && (
            <Reveal delay={0.06} className="md:col-span-2">
              <Link
                href={`/services/${seo.slug}`}
                className="group relative flex h-full min-h-[290px] flex-col justify-between overflow-hidden rounded-[24px] border border-[#F5D3C2] bg-gradient-to-br from-[#FFF4EE] via-white to-[#FFF8F5] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#FF6B2C]/60 hover:shadow-[0_22px_50px_-28px_rgba(255,107,44,0.35)]"
              >
                <div className="flex items-start justify-between">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FF6B2C]/15 text-[#C2410C]">
                    <ServiceIcon name={seo.icon} className="h-5 w-5" />
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#C2410C]">
                    Marketing
                  </span>
                </div>
                <div className="mt-8">
                  <h3 className="font-heading text-xl font-bold tracking-[-0.02em] text-[#0B102D]">
                    {seo.name}
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-[#4B5568]">
                    {seo.excerpt}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#C2410C]">
                    Explore SEO
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </Reveal>
          )}

          {/* Card 3 — Marketplace & Quick-Commerce + Tenders */}
          {marketplace && (
            <Reveal delay={0.08} className="md:col-span-2">
              <Link
                href={`/services/${marketplace.slug}`}
                className="group flex h-full min-h-[235px] flex-col justify-between rounded-[24px] border border-[#E4E7F0] bg-[#F7F8FA] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#FF6B2C]/45 hover:bg-white hover:shadow-[0_22px_48px_-28px_rgba(255,107,44,0.28)]"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FF6B2C]/15 text-[#C2410C]">
                    <ServiceIcon name={marketplace.icon} className="h-5 w-5" />
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#C2410C]">
                    {marketplaceCount} Services
                  </span>
                </div>
                <div className="mt-6">
                  <h3 className="font-heading text-lg font-bold text-[#0B102D]">
                    Marketplaces &amp; Tenders
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-[#4B5568]">
                    Swiggy, Zomato, Zepto, Amazon, Flipkart, Meesho, Myntra, Nykaa, plus Govt &amp; GeM Tender Filing.
                  </p>
                </div>
              </Link>
            </Reveal>
          )}

          {/* Card 4 — Custom CRM Development */}
          {crm && (
            <Reveal delay={0.12} className="md:col-span-2">
              <Link
                href={`/services/${crm.slug}`}
                className="group flex h-full min-h-[235px] flex-col justify-between rounded-[24px] border border-[#E4E7F0] bg-[#F7F8FA] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#4F2FDA]/35 hover:bg-white hover:shadow-[0_22px_48px_-28px_rgba(79,47,218,0.28)]"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#0B102D]/8 text-[#0B102D]">
                    <ServiceIcon name={crm.icon} className="h-5 w-5" />
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#6B7487] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#4F2FDA]" aria-hidden="true" />
                </div>
                <div className="mt-6">
                  <h3 className="font-heading text-lg font-bold text-[#0B102D]">
                    {crm.name}
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-[#4B5568]">
                    {crm.excerpt}
                  </p>
                </div>
              </Link>
            </Reveal>
          )}

          {/* Card 5 — Website Design Package & UI/UX */}
          {design && (
            <Reveal delay={0.16} className="md:col-span-2">
              <Link
                href={`/services/${design.slug}`}
                className="group flex h-full min-h-[235px] flex-col justify-between rounded-[24px] border border-[#D8D3FF] bg-gradient-to-br from-[#F3F1FF] via-white to-[#EEF0FF] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#4F2FDA]/55 hover:shadow-[0_22px_50px_-28px_rgba(79,47,218,0.34)]"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#4F2FDA] text-white">
                    <ServiceIcon name={design.icon} className="h-5 w-5" />
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#4F2FDA] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </div>
                <div className="mt-6">
                  <h3 className="font-heading text-lg font-bold text-[#0B102D]">
                    Website Design &amp; UI/UX
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-[#4B5568]">
                    {design.excerpt}
                  </p>
                </div>
              </Link>
            </Reveal>
          )}
        </div>

        {/* Interactive Explorer of ALL Services across all 5 Groups */}
        <Reveal delay={0.1} className="mt-14 overflow-hidden rounded-[24px] border border-[#E4E7F0] bg-[#F7F8FA] p-4 sm:p-8">
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
            <div>
              <h3 className="font-heading text-xl font-bold text-[#0B102D]">
                Browse all {services.length} services
              </h3>
              <p className="mt-1 text-[14px] text-[#4B5568]">
                Click any service to open its dedicated SEO-friendly page with deliverables, workflow, and FAQs.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Service categories"
              className="inline-flex w-fit max-w-full flex-wrap gap-1 rounded-2xl border border-[#DCE1EE] bg-white p-1"
            >
              {SERVICE_GROUP_ORDER.map((groupId) => {
                const count = byGroup(groupId).length;
                if (count === 0) return null;
                const isSelected = activeGroup === groupId;
                return (
                  <button
                    key={groupId}
                    role="tab"
                    type="button"
                    aria-selected={isSelected}
                    onClick={() => setActiveGroup(groupId)}
                    className={cn(
                      "relative rounded-xl px-3.5 py-2 text-[12.5px] font-semibold transition-colors cursor-pointer sm:text-[13px]",
                      isSelected ? "text-white" : "text-[#4B5568] hover:text-[#0B102D]"
                    )}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="service-group-pill"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                        className="absolute inset-0 rounded-xl bg-[#070F24]"
                      />
                    )}
                    <span className="relative z-10 whitespace-nowrap">
                      {SERVICE_GROUPS[groupId].shortLabel} ({count})
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div
            role="tabpanel"
            aria-label={SERVICE_GROUPS[activeGroup].label}
            className="mt-6 grid w-full min-w-0 grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3"
          >
            {activeServices.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group flex min-w-0 w-full items-start gap-3.5 rounded-[18px] border border-[#E4E7F0] bg-white p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#4F2FDA]/35 hover:shadow-[0_14px_34px_-22px_rgba(7,15,36,0.22)]"
              >
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F3F1FF] text-[#4F2FDA] transition-colors group-hover:bg-[#4F2FDA] group-hover:text-white">
                  <ServiceIcon name={service.icon} className="h-4 w-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <span className="font-heading text-[15px] font-semibold leading-snug text-[#0B102D]">
                      {service.name}
                    </span>
                    <ArrowRight className="mt-1 h-3.5 w-3.5 shrink-0 text-[#8A94A9] transition-transform group-hover:translate-x-0.5 group-hover:text-[#4F2FDA]" aria-hidden="true" />
                  </div>
                  <p className="mt-1 line-clamp-2 text-[13px] leading-snug text-[#525B6F]">
                    {service.tagline}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
