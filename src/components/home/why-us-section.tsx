import { AlertCircle, Gauge, Layers, MapPin, ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { AGENCY_FACTS_CONFIRM, WHY_US_PILLARS } from "@/data/home";

const PILLAR_ICONS = {
  layers: Layers,
  gauge: Gauge,
  shield: ShieldCheck,
  "map-pin": MapPin,
};

export function WhyUsSection() {
  return (
    <section
      id="why-us"
      className="border-y border-[#E4E7F0] bg-[#F7F8FA] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Sticky Editorial Intro + Transparency Box */}
          <Reveal className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#4F2FDA]">
                Why Sas It Technology
              </p>
              <h2 className="mt-3 font-heading text-[clamp(2rem,3.4vw,2.9rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[#0B102D]">
                Practical execution instead of agency buzzwords.
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[#4B5568]">
                Good marketing breaks when websites are slow, and great websites underperform when search and tracking are afterthoughts. We ship them together.
              </p>

              {/* Unverified historical figures flagged transparently */}
              <div className="mt-8 rounded-[22px] border border-amber-200/90 bg-white p-5 shadow-[0_12px_32px_-24px_rgba(7,15,36,0.16)]">
                <div className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.08em] text-amber-900">
                  <AlertCircle className="h-4 w-4 shrink-0 text-amber-600" aria-hidden="true" />
                  <span>Claims awaiting confirmation</span>
                </div>
                <dl className="mt-4 grid grid-cols-3 gap-3 border-t border-[#ECEFF6] pt-4">
                  {AGENCY_FACTS_CONFIRM.map((fact) => (
                    <div key={fact.label}>
                      <dt className="text-[11px] font-medium text-[#525B6F]">
                        {fact.label}
                      </dt>
                      <dd className="mt-1 font-heading text-lg font-bold text-[#0B102D]">
                        {fact.value}
                      </dd>
                      <span className="mt-1 inline-block rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-semibold text-amber-950">
                        {fact.status}
                      </span>
                    </div>
                  ))}
                </dl>
                <p className="mt-3 text-[12px] leading-snug text-[#525B6F]">
                  These figures appeared on the previous website&apos;s About page and are held for client sign-off before publishing as verified claims.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Right 2x2 Pillars Grid */}
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {WHY_US_PILLARS.map((pillar, index) => {
              const Icon = PILLAR_ICONS[pillar.icon];
              return (
                <Reveal key={pillar.title} delay={index * 0.07}>
                  <div className="flex h-full flex-col rounded-[22px] border border-[#E4E7F0] bg-white p-7 shadow-[0_14px_38px_-28px_rgba(7,15,36,0.18)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#4F2FDA]/30">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F3F1FF] text-[#4F2FDA]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-5 font-heading text-xl font-bold tracking-[-0.015em] text-[#0B102D]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#4B5568]">
                      {pillar.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
