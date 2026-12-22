"use client";

import Link from "next/link";
import { motion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Globe,
  MessageCircle,
  Search,
  TrendingUp,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DEFAULT_CONTACT_SETTINGS,
  getTelUrl,
  getWhatsAppUrl,
  type ContactSettings,
} from "@/data/site";

const EASE = [0.22, 1, 0.36, 1] as const;

const CHART_POINTS = "0,118 46,108 92,112 138,88 184,94 230,66 276,72 322,42 368,48 414,22 440,18";
const CHART_AREA = `${CHART_POINTS} 440,140 0,140`;

function IllustrativeDashboard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 26, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.22, ease: EASE }}
      className="relative mx-auto w-full max-w-[540px] lg:ml-auto lg:mr-0"
    >
      {/* Ambient backlight behind console */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 rounded-[36px] bg-[radial-gradient(circle_at_30%_25%,rgba(109,94,248,0.34),transparent_60%),radial-gradient(circle_at_80%_75%,rgba(255,107,44,0.22),transparent_55%)] blur-2xl"
      />

      {/* Main Console Frame */}
      <div
        role="img"
        aria-label="Illustrative agency analytics dashboard preview showing example search visibility, paid campaigns, and lead funnel tracking."
        className="relative overflow-hidden rounded-[24px] border border-white/14 bg-[#0B142E]/90 p-5 shadow-[0_32px_90px_-24px_rgba(0,0,0,0.75)] backdrop-blur-xl sm:p-6"
      >
        {/* Top chrome bar */}
        <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <span className="ml-2 text-[12px] font-medium text-[#A8B2CA]">
              Growth Console
            </span>
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FF8A56]/40 bg-[#FF6B2C]/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#FFB08C]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#FF6B2C]" aria-hidden="true" />
            Illustrative
          </span>
        </div>

        {/* Summary Tiles */}
        <div className="mt-5 grid grid-cols-3 gap-2.5 sm:gap-3">
          <div className="rounded-[16px] border border-white/10 bg-white/[0.04] p-3">
            <p className="text-[11px] text-[#98A4BF]">Channels</p>
            <p className="mt-1 font-heading text-lg font-bold text-white sm:text-xl">
              SEO + Ads
            </p>
            <p className="mt-0.5 text-[11px] text-[#9A8FFF]">Unified view</p>
          </div>
          <div className="rounded-[16px] border border-white/10 bg-white/[0.04] p-3">
            <p className="text-[11px] text-[#98A4BF]">Speed target</p>
            <p className="mt-1 font-heading text-lg font-bold text-white sm:text-xl">
              90+
            </p>
            <p className="mt-0.5 text-[11px] text-[#6EE7B7]">Mobile goal</p>
          </div>
          <div className="rounded-[16px] border border-white/10 bg-white/[0.04] p-3">
            <p className="text-[11px] text-[#98A4BF]">Lead paths</p>
            <p className="mt-1 font-heading text-lg font-bold text-white sm:text-xl">
              3 Active
            </p>
            <p className="mt-0.5 text-[11px] text-[#FFB08C]">Form · Call · WA</p>
          </div>
        </div>

        {/* Chart Panel */}
        <div className="mt-4 rounded-[18px] border border-white/10 bg-[#070F24]/75 p-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="text-[12px] font-medium text-[#C8D0E4]">
                Search &amp; Inquiry Trend
              </p>
              <p className="text-[11px] text-[#8E99B3]">Sample reporting curve</p>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#6D5EF8]/18 px-2.5 py-1 text-[11px] font-semibold text-[#C2BAFF]">
              <TrendingUp className="h-3 w-3" aria-hidden="true" />
              Example Index
            </span>
          </div>

          <div className="mt-3">
            <svg
              viewBox="0 0 440 148"
              className="h-32 w-full overflow-visible sm:h-36"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="dashAreaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#6D5EF8" stopOpacity="0.42" />
                  <stop offset="65%" stopColor="#FF6B2C" stopOpacity="0.12" />
                  <stop offset="100%" stopColor="#070F24" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="dashLineGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#6D5EF8" />
                  <stop offset="55%" stopColor="#9A8FFF" />
                  <stop offset="100%" stopColor="#FF6B2C" />
                </linearGradient>
              </defs>

              {[30, 68, 106].map((y) => (
                <line
                  key={y}
                  x1="0"
                  y1={y}
                  x2="440"
                  y2={y}
                  stroke="rgba(255,255,255,0.07)"
                  strokeDasharray="4 6"
                />
              ))}

              <motion.polygon
                points={CHART_AREA}
                fill="url(#dashAreaGrad)"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.9, delay: 0.45 }}
              />
              <motion.polyline
                points={CHART_POINTS}
                fill="none"
                stroke="url(#dashLineGrad)"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.3, delay: 0.35, ease: EASE }}
              />
              <motion.circle
                cx="414"
                cy="22"
                r="5.5"
                fill="#FF6B2C"
                stroke="#070F24"
                strokeWidth="2.5"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 1.15, duration: 0.35 }}
              />
            </svg>
          </div>
        </div>

        {/* Channel Checklist Rows */}
        <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          <div className="flex items-center gap-3 rounded-[16px] border border-white/10 bg-white/[0.035] p-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#6D5EF8]/20 text-[#B4AAFF]">
              <Search className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="text-[13px] font-semibold text-white">
                Technical SEO
              </p>
              <p className="text-[11px] text-[#98A4BF]">Schema &middot; Speed</p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-[16px] border border-white/10 bg-white/[0.035] p-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FF6B2C]/18 text-[#FFB08C]">
              <Globe className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="text-[13px] font-semibold text-white">
                Fast Web Build
              </p>
              <p className="text-[11px] text-[#98A4BF]">Next.js &middot; Mobile UX</p>
            </div>
          </div>
        </div>

        {/* Subtle Tracking Footer */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3.5 text-[11px] text-[#98A4BF]">
          <span className="inline-flex items-center gap-1.5">
            <CheckCircle2 className="h-3.5 w-3.5 text-[#6EE7B7]" aria-hidden="true" />
            Illustrative preview — not live client data
          </span>
          <span className="inline-flex items-center gap-1 text-[#C8D0E4]">
            GA4 &amp; Lead Events
            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
          </span>
        </div>
      </div>

      {/* Clean lead-routing summary bar positioned below console with zero overlap */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.72, duration: 0.55, ease: EASE }}
        className="mt-3.5 flex items-center justify-between gap-3 rounded-[18px] border border-white/12 bg-[#0D1836]/90 px-4 py-3 shadow-[0_16px_40px_-20px_rgba(0,0,0,0.65)] backdrop-blur-xl"
      >
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#15803D]/25 text-[#86EFAC]">
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <p className="text-[12.5px] font-semibold text-white">Direct Lead Routing</p>
            <p className="text-[11px] text-[#A8B2CA]">Form, call &amp; WhatsApp wired end-to-end</p>
          </div>
        </div>
        <span className="hidden rounded-full border border-white/12 bg-white/[0.05] px-2.5 py-1 text-[11px] font-medium text-[#C8D0E4] sm:inline-flex">
          Ready
        </span>
      </motion.div>
    </motion.div>
  );
}

export function HeroSection({
  contact = DEFAULT_CONTACT_SETTINGS,
  serviceCount = 40,
}: {
  contact?: ContactSettings;
  serviceCount?: number;
}) {
  return (
    <section className="relative overflow-hidden bg-[#070F24] pb-20 pt-[124px] text-white sm:pb-24 sm:pt-[136px] lg:pb-28 lg:pt-[152px]">
      {/* Animated gradient mesh orbs */}
      <div
        aria-hidden="true"
        className="animate-orb-a pointer-events-none absolute -left-24 top-10 h-[440px] w-[440px] rounded-full bg-[radial-gradient(circle,rgba(79,47,218,0.44),transparent_68%)] blur-3xl lg:h-[580px] lg:w-[580px]"
      />
      <div
        aria-hidden="true"
        className="animate-orb-b pointer-events-none absolute -right-28 top-24 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(255,107,44,0.26),transparent_68%)] blur-3xl lg:h-[540px] lg:w-[540px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/3 h-[280px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(109,94,248,0.22),transparent_70%)] blur-3xl"
      />

      {/* Subtle architectural grid faded by radial mask */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-hero-grid [mask-image:radial-gradient(ellipse_78%_70%_at_50%_38%,#000_45%,transparent_100%)]"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Copy Column */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: EASE }}
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 text-[12px] font-medium text-[#DCE2F5] backdrop-blur-sm">
                <span className="h-2 w-2 rounded-full bg-[#FF6B2C]" aria-hidden="true" />
                {contact.address.street}, {contact.address.city} &middot; Full-Service Digital Agency
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: EASE }}
              className="mt-6 font-heading text-[clamp(2.55rem,5.2vw,4.65rem)] font-extrabold leading-[1.03] tracking-[-0.036em] text-white"
            >
              Websites &amp; marketing built to{" "}
              <span className="bg-gradient-to-r from-[#FF8A56] via-[#FFB08C] to-[#9A8FFF] bg-clip-text text-transparent">
                earn real leads.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.16, ease: EASE }}
              className="mt-6 max-w-xl text-[16px] leading-[1.7] text-[#B8C2D9] sm:text-[18px]"
            >
              {contact.name} unites SEO, paid advertising, app &amp; web development, custom CRM, quick-commerce/marketplace management, and GeM tender filing—each with dedicated strategy and reporting.
            </motion.p>

            {/* Primary 2 CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.24, ease: EASE }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <Button asChild size="xl" variant="cta">
                <Link href="/contact">
                  Free Consultation
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild size="xl" variant="outlineDark">
                <Link href="/work">Our Works</Link>
              </Button>
            </motion.div>

            {/* Quiet utility contact strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.36 }}
              className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/10 pt-6 text-[13px] text-[#A8B2CA]"
            >
              <a
                href={getTelUrl(contact)}
                className="font-medium text-[#E2E7F7] transition hover:text-[#FF8A56]"
              >
                Call {contact.phoneDisplay}
              </a>
              <span aria-hidden="true" className="hidden text-white/25 sm:inline">
                &bull;
              </span>
              <a
                href={getWhatsAppUrl(undefined, contact)}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#E2E7F7] transition hover:text-[#86EFAC]"
              >
                Message on WhatsApp
              </a>
              <span aria-hidden="true" className="hidden text-white/25 sm:inline">
                &bull;
              </span>
              <span>{serviceCount} dedicated services across 5 divisions</span>
            </motion.div>
          </div>

          {/* Right Illustrative Dashboard Column */}
          <div className="lg:col-span-5">
            <IllustrativeDashboard />
          </div>
        </div>
      </div>

      {/* Smooth bottom gradient fade edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent"
      />
    </section>
  );
}
