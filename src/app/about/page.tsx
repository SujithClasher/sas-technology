import type { Metadata } from "next";
import Link from "next/link";
import { AlertCircle, ArrowRight, Compass, Eye, HeartHandshake } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { ClientLogosSection } from "@/components/home/client-logos";
import { WhyUsSection } from "@/components/home/why-us-section";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";

export const metadata: Metadata = {
  title: "About Us — Sector 63, Noida Agency",
  description:
    "Learn about Sas It Technology, a Sector 63, Noida digital marketing, web development, and UI/UX design agency built around clear strategy and measurable execution.",
  alternates: { canonical: "/about" },
};

const VALUES = [
  {
    title: "Our Value",
    icon: HeartHandshake,
    description:
      "Every business has different buyers, margins, and constraints. We scope practical strategies tailored to your actual goals instead of copying generic agency templates.",
  },
  {
    title: "Our Mission",
    icon: Compass,
    description:
      "Help businesses across Noida, Delhi NCR, and India turn search visibility, paid media, and fast web experiences into steady, qualified customer inquiries.",
  },
  {
    title: "Our Vision",
    icon: Eye,
    description:
      "Build long-term digital partnerships grounded in transparent communication, maintainable engineering, and honest reporting.",
  },
];

// Pulled from the previous site's About page — explicitly marked [CONFIRM]
const LEGACY_TIMELINE = [
  {
    year: "2015",
    detail: "Founded with a focus on helping businesses grow online through digital marketing. [CONFIRM]",
  },
  {
    year: "2016",
    detail: "Expanded capabilities across SEO, paid campaigns, and web design. [CONFIRM]",
  },
  {
    year: "2017–2018",
    detail: "Broadened service offerings into full-stack web, CMS, and e-commerce builds. [CONFIRM]",
  },
  {
    year: "2019–2020",
    detail: "Strengthened client delivery across NCR businesses and digital foundations. [CONFIRM]",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Sas It Technology"
        title="One focused team for digital marketing, code, and design."
        description="Based in Sector 63, Noida, we partner with growing businesses, e-commerce brands, and nonprofits that want modern websites and marketing working together."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
      >
        <Button asChild size="lg" variant="cta">
          <Link href="/contact">
            Work With Us
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Button>
        <Button asChild size="lg" variant="outlineDark">
          <Link href="/work">View Selected Work</Link>
        </Button>
      </PageHero>

      <ClientLogosSection />

      {/* Value / Mission / Vision */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl">
            <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#4F2FDA]">
              How We Think
            </p>
            <h2 className="mt-2.5 font-heading text-[clamp(1.9rem,3.4vw,2.85rem)] font-bold tracking-[-0.025em] text-[#0B102D]">
              Principles behind every website and campaign.
            </h2>
          </Reveal>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {VALUES.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={idx * 0.08}>
                  <div className="flex h-full flex-col rounded-[24px] border border-[#E4E7F0] bg-[#F7F8FA] p-7">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#4F2FDA]/10 text-[#4F2FDA]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-5 font-heading text-xl font-bold text-[#0B102D]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-[15px] leading-relaxed text-[#4B5568]">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <WhyUsSection />

      {/* Historical Timeline (flagged [CONFIRM]) */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <Reveal className="max-w-2xl">
              <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#C2410C]">
                Our Journey
              </p>
              <h2 className="mt-2.5 font-heading text-[clamp(1.9rem,3.4vw,2.85rem)] font-bold tracking-[-0.025em] text-[#0B102D]">
                Background milestones from our previous site.
              </h2>
            </Reveal>
            <div className="flex max-w-md items-start gap-2.5 rounded-2xl border border-amber-200 bg-amber-50/85 px-4 py-3 text-[12.5px] leading-snug text-amber-950">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" aria-hidden="true" />
              <span>
                The old About page listed both <strong>founded 2015</strong> (11 yrs by 2026) and <strong>8+ years</strong> experience. Milestones below are held as <strong>[CONFIRM]</strong>.
              </span>
            </div>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {LEGACY_TIMELINE.map((milestone, idx) => (
              <Reveal key={milestone.year} delay={idx * 0.06}>
                <div className="flex h-full flex-col rounded-[22px] border border-[#E4E7F0] bg-[#F7F8FA] p-6">
                  <span className="font-heading text-2xl font-extrabold text-[#4F2FDA]">
                    {milestone.year}
                  </span>
                  <p className="mt-3 text-[14.5px] leading-relaxed text-[#4B5568]">
                    {milestone.detail}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
