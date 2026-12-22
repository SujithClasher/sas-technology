"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { BrandLogo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import type { ServiceItem } from "@/data/services";
import {
  DEFAULT_CONTACT_SETTINGS,
  getTelUrl,
  getWhatsAppUrl,
  type ContactSettings,
} from "@/data/site";

export function SiteFooter({
  services,
  contact = DEFAULT_CONTACT_SETTINGS,
}: {
  services: ServiceItem[];
  contact?: ContactSettings;
}) {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) {
    return null;
  }

  const marketing = services.filter((s) => s.group === "marketing").slice(0, 6);
  const development = services.filter((s) => s.group === "development").slice(0, 6);
  const marketplaceAndCrm = [
    ...services.filter((s) => s.group === "crm").slice(0, 2),
    ...services.filter((s) => s.group === "marketplace").slice(0, 4),
  ];
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-[#070F24] text-white">
      {/* Subtle radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(109,94,248,0.22),transparent_70%)] blur-2xl"
      />

      {/* Pre-Footer Dark CTA Band */}
      <div className="relative mx-auto max-w-7xl px-5 pt-20 sm:px-6 lg:px-8 lg:pt-24">
        <div className="relative overflow-hidden rounded-[24px] border border-white/12 bg-gradient-to-br from-[#0F1B3D] via-[#0B1430] to-[#17123A] p-8 sm:p-12 lg:p-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-hero-grid opacity-50"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#FF6B2C]/20 blur-3xl"
          />

          <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.1em] text-[#FF8A56]">
                {contact.address.street}, {contact.address.city}
              </p>
              <h2 className="mt-4 font-heading text-[clamp(1.85rem,3.4vw,2.75rem)] font-bold leading-[1.1] tracking-[-0.025em] text-white">
                Ready to scale your website, CRM, or marketplace accounts?
              </h2>
              <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-[#B4BCD0]">
                Book a free consultation for marketing, development, custom CRM, quick-commerce account management, or GeM tender filing.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap items-center gap-3 lg:flex-nowrap">
              <Button asChild size="xl" variant="cta">
                <Link href="/contact">
                  Free Consultation
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild size="xl" variant="outlineDark">
                <a
                  href={getWhatsAppUrl(undefined, contact)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="h-4 w-4 text-[#4ADE80]" aria-hidden="true" />
                  WhatsApp
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="relative mx-auto max-w-7xl px-5 pb-24 pt-16 sm:px-6 lg:px-8 lg:pb-20">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link href="/" aria-label={`${contact.name} Home`} className="inline-block">
              <BrandLogo variant="dark" className="h-10" />
            </Link>
            <p className="mt-5 max-w-xs text-[14px] leading-relaxed text-[#A8B2CA]">
              {contact.tagline}
            </p>
            <ul className="mt-6 space-y-3 text-[14px] text-[#C8D0E4]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#9A8FFF]" aria-hidden="true" />
                <span>{contact.address.full}</span>
              </li>
              <li>
                <a
                  href={getTelUrl(contact)}
                  className="inline-flex items-center gap-2.5 transition hover:text-white"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#FF8A56]" aria-hidden="true" />
                  <span>{contact.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${contact.email}`}
                  className="inline-flex items-center gap-2.5 transition hover:text-white"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#9A8FFF]" aria-hidden="true" />
                  <span>{contact.email}</span>
                </a>
              </li>
            </ul>
            {contact.socials.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-2">
                {contact.socials.map((s) => (
                  <a
                    key={`${s.label}-${s.href}`}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-white/15 bg-white/[0.05] px-3 py-1 text-xs font-medium text-[#D4DBF0] transition hover:bg-white/12 hover:text-white"
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            )}
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-heading text-sm font-semibold text-white">Company</h3>
            <ul className="mt-4 space-y-2.5 text-[14px] text-[#A8B2CA]">
              <li><Link href="/" className="transition hover:text-white">Home</Link></li>
              <li><Link href="/about" className="transition hover:text-white">About</Link></li>
              <li><Link href="/services" className="transition hover:text-white">All {services.length} Services</Link></li>
              <li><Link href="/work" className="transition hover:text-white">Our Works</Link></li>
              <li><Link href="/blog" className="transition hover:text-white">Blog</Link></li>
              <li><Link href="/contact" className="transition hover:text-white">Contact Us</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-heading text-sm font-semibold text-white">Marketing</h3>
            <ul className="mt-4 space-y-2.5 text-[14px] text-[#A8B2CA]">
              {marketing.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="transition hover:text-white">
                    {s.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-heading text-sm font-semibold text-white">Development</h3>
            <ul className="mt-4 space-y-2.5 text-[14px] text-[#A8B2CA]">
              {development.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="transition hover:text-white">
                    {s.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-heading text-sm font-semibold text-white">CRM &amp; Marketplaces</h3>
            <ul className="mt-4 space-y-2.5 text-[14px] text-[#A8B2CA]">
              {marketplaceAndCrm.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="transition hover:text-white">
                    {s.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-[13px] text-[#8E99B3] sm:flex-row sm:items-center">
          <p>&copy; {year} {contact.name}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-6">
            <Link href="/privacy" className="transition hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition hover:text-white">
              Terms &amp; Conditions
            </Link>
            <Link href="/admin" className="transition hover:text-[#FFB08C]">
              Admin Panel
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
