import { Reveal } from "@/components/motion/reveal";
import { PROCESS_STEPS } from "@/data/home";

export function ProcessTimelineSection() {
  return (
    <section id="process" className="bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#4F2FDA]">
            How We Work
          </p>
          <h2 className="mt-3 font-heading text-[clamp(2rem,3.6vw,3.15rem)] font-bold leading-[1.07] tracking-[-0.03em] text-[#0B102D]">
            A connected 4-step process, zero guesswork.
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-[#4B5568]">
            Every website build and marketing engagement moves through four transparent checkpoints from initial audit to ongoing optimization.
          </p>
        </Reveal>

        <div className="relative mt-14">
          {/* Desktop horizontal connecting rail */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[10%] right-[10%] top-[27px] hidden h-[2px] bg-gradient-to-r from-[#4F2FDA] via-[#6D5EF8] to-[#FF6B2C] lg:block"
          />

          {/* Mobile vertical connecting rail */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-10 left-[27px] top-10 w-[2px] bg-gradient-to-b from-[#4F2FDA] via-[#6D5EF8] to-[#FF6B2C] lg:hidden"
          />

          <ol className="relative grid gap-6 lg:grid-cols-4 lg:gap-5">
            {PROCESS_STEPS.map((step, index) => (
              <Reveal key={step.number} delay={index * 0.08} className="relative">
                <li className="flex h-full flex-row gap-5 lg:flex-col lg:gap-6">
                  {/* Step Node */}
                  <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white bg-[#070F24] font-heading text-base font-bold text-white shadow-[0_14px_30px_-14px_rgba(79,47,218,0.55)] ring-4 ring-white lg:mx-auto">
                    <span className={index === 3 ? "text-[#FF8A56]" : "text-[#C2BAFF]"}>
                      {step.number}
                    </span>
                  </div>

                  {/* Step Card */}
                  <div className="flex flex-1 flex-col rounded-[22px] border border-[#E4E7F0] bg-[#F7F8FA] p-6 transition-all duration-200 hover:border-[#4F2FDA]/30 hover:bg-white hover:shadow-[0_18px_40px_-28px_rgba(7,15,36,0.25)]">
                    <h3 className="font-heading text-lg font-bold text-[#0B102D]">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 flex-1 text-[14px] leading-relaxed text-[#4B5568]">
                      {step.description}
                    </p>
                    <ul className="mt-5 flex flex-wrap gap-1.5 border-t border-[#E4E7F0] pt-4">
                      {step.outputs.map((output) => (
                        <li
                          key={output}
                          className="rounded-full border border-[#DDE2EE] bg-white px-2.5 py-1 text-[11px] font-medium text-[#3A4358]"
                        >
                          {output}
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
