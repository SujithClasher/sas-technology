import Link from "next/link";
import { ArrowRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { BrandLogo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import { getServicesByGroup } from "@/data/services";
import { getTelUrl, getWhatsAppUrl, SITE } from "@/data/site";

export function SiteFooter() {
  const marketing = getServicesByGroup("marketing").slice(0, 6);
  const development = getServicesByGroup("development").slice(0, 6);
  const design = getServicesByGroup("design").slice(0, 6);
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
                Sector 63, Noida &middot; NCR
              </p>
              <h2 className="mt-4 font-heading text-[clamp(1.85rem,3.4vw,2.75rem)] font-bold leading-[1.1] tracking-[-0.025em] text-white">
                Ready to build a sharper web presence that brings real inquiries?
              </h2>
              <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-[#B4BCD0]">
                Tell us what you are building, redesigning, or scaling. You will hear directly from our team with clear next steps.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap items-center gap-3 lg:flex-nowrap">
              <Button asChild size="xl" variant="cta">
                <Link href="/#lead-form">
                  Request a Proposal
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild size="xl" variant="outlineDark">
                <a
                  href={getWhatsAppUrl()}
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
            <Link href="/" aria-label="Sas It Technology Home" className="inline-block">
              <BrandLogo variant="dark" className="h-10" />
            </Link>
            <p className="mt-5 max-w-xs text-[14px] leading-relaxed text-[#A8B2CA]">
              Digital marketing, web development, and UI/UX design agency helping businesses across Noida, Delhi NCR, and India turn traffic into inquiries.
            </p>
            <ul className="mt-6 space-y-3 text-[14px] text-[#C8D0E4]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#9A8FFF]" aria-hidden="true" />
                <span>{SITE.address.full}</span>
              </li>
              <li>
                <a
                  href={getTelUrl()}
                  className="inline-flex items-center gap-2.5 transition hover:text-white"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#FF8A56]" aria-hidden="true" />
                  <span>{SITE.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  className="inline-flex items-center gap-2.5 transition hover:text-white"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#9A8FFF]" aria-hidden="true" />
                  <span>{SITE.email}</span>
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-heading text-sm font-semibold text-white">Company</h3>
            <ul className="mt-4 space-y-2.5 text-[14px] text-[#A8B2CA]">
              <li><Link href="/" className="transition hover:text-white">Home</Link></li>
              <li><Link href="/about" className="transition hover:text-white">About Us</Link></li>
              <li><Link href="/services" className="transition hover:text-white">All 27 Services</Link></li>
              <li><Link href="/work" className="transition hover:text-white">Selected Work</Link></li>
              <li><Link href="/blog" className="transition hover:text-white">Blog</Link></li>
              <li><Link href="/contact" className="transition hover:text-white">Contact</Link></li>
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
            <h3 className="font-heading text-sm font-semibold text-white">Design</h3>
            <ul className="mt-4 space-y-2.5 text-[14px] text-[#A8B2CA]">
              {design.map((s) => (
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
          <p>&copy; {year} {SITE.name}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-6">
            <Link href="/privacy" className="transition hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition hover:text-white">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
