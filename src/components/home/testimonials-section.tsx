import { Quote } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { TESTIMONIALS } from "@/data/home";

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#C2410C]">
              Client Feedback
            </p>
            <h2 className="mt-3 font-heading text-[clamp(2rem,3.6vw,3.1rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[#0B102D]">
              What clients shared on the previous site.
            </h2>
          </div>
          <p className="max-w-sm rounded-2xl border border-amber-200 bg-amber-50/80 px-4 py-2.5 text-[12.5px] leading-snug text-amber-950">
            Quotes and names carried over from the live homepage — marked{" "}
            <strong className="font-semibold">[CONFIRM]</strong> pending Google Business Profile verification.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {TESTIMONIALS.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.08}>
              <figure className="flex h-full flex-col justify-between rounded-[24px] border border-[#E4E7F0] bg-[#F7F8FA] p-7 transition-colors hover:border-[#4F2FDA]/30">
                <div>
                  <span
                    aria-hidden="true"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#4F2FDA]/10 text-[#4F2FDA]"
                  >
                    <Quote className="h-4 w-4" />
                  </span>
                  <blockquote className="mt-5 text-[15.5px] leading-[1.68] text-[#1A243C]">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                </div>

                <figcaption className="mt-7 flex items-end justify-between gap-3 border-t border-[#E4E7F0] pt-5">
                  <div>
                    <p className="font-heading text-[15px] font-bold text-[#0B102D]">
                      {item.author}
                    </p>
                    <p className="mt-0.5 text-[12px] text-[#525B6F]">{item.source}</p>
                  </div>
                  <span className="shrink-0 rounded-full bg-amber-100 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.04em] text-amber-950">
                    {item.confirmLabel}
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
