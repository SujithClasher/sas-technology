"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { SafeProjectImage } from "@/components/ui/safe-project-image";
import { Reveal } from "@/components/motion/reveal";
import type { WorkCategory, WorkProject } from "@/data/work";
import { cn } from "@/lib/utils";

function PhoneMockup({
  src,
  alt,
  width,
  height,
  className,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-[26px] border-[6px] border-[#0B102D] bg-[#0B102D] shadow-[0_26px_55px_-22px_rgba(7,15,36,0.45)] ring-1 ring-white/25",
        className
      )}
    >
      <div
        aria-hidden="true"
        className="mx-auto mb-1 mt-1.5 h-1.5 w-14 rounded-full bg-white/18"
      />
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[18px] bg-white">
        <SafeProjectImage
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes="(max-width: 768px) 48vw, 240px"
          className="h-full w-full object-cover object-top"
        />
      </div>
    </div>
  );
}

export function SelectedWorkSection({
  projects,
}: {
  projects: WorkProject[];
}) {
  const [filter, setFilter] = useState<"All" | WorkCategory>("All");

  const categories = useMemo(() => {
    const unique = Array.from(new Set(projects.map((p) => p.category)));
    return ["All", ...unique] as ("All" | WorkCategory)[];
  }, [projects]);

  const activeFilter = categories.includes(filter) ? filter : "All";

  const visibleProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  return (
    <section
      id="work"
      className="border-y border-[#E4E7F0] bg-[#F7F8FA] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#C2410C]">
              Our Works &middot; {projects.length} Projects
            </p>
            <h2 className="mt-3 font-heading text-[clamp(2rem,3.6vw,3.15rem)] font-bold leading-[1.07] tracking-[-0.03em] text-[#0B102D]">
              Real client builds, framed across devices.
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#4B5568]">
              Every project opens on its own dedicated case-study page and can be added or updated directly from the Admin Panel.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter portfolio by category"
            className="inline-flex w-fit max-w-full flex-wrap gap-1 rounded-2xl border border-[#DCE1EE] bg-white p-1"
          >
            {categories.map((category) => {
              const active = activeFilter === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(category)}
                  className={cn(
                    "relative rounded-xl px-4 py-2 text-[13px] font-semibold transition-colors cursor-pointer",
                    active ? "text-white" : "text-[#4B5568] hover:text-[#0B102D]"
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="work-filter-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-xl bg-[#4F2FDA]"
                    />
                  )}
                  <span className="relative z-10 whitespace-nowrap">{category}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-2 lg:gap-7">
          {visibleProjects.map((project) => (
            <motion.article
              key={project.slug}
              layout
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="group flex h-full flex-col overflow-hidden rounded-[24px] border border-[#E4E7F0] bg-white shadow-[0_18px_46px_-30px_rgba(7,15,36,0.22)] transition-all duration-300 hover:-translate-y-1 hover:border-[#4F2FDA]/30 hover:shadow-[0_28px_62px_-30px_rgba(7,15,36,0.3)]"
            >
              <div
                className={cn(
                  "relative overflow-hidden bg-gradient-to-br px-5 pt-8 sm:px-8 sm:pt-10",
                  project.surfaceTint
                )}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-light-grid opacity-55"
                />
                <div className="relative mx-auto flex max-w-[430px] items-end justify-center gap-3 sm:gap-5">
                  <PhoneMockup
                    src={project.primaryImage.src}
                    alt={project.primaryImage.alt}
                    width={project.primaryImage.width}
                    height={project.primaryImage.height}
                    className="w-[52%] translate-y-4 transition-transform duration-500 group-hover:-translate-y-1 sm:w-[49%]"
                  />
                  <PhoneMockup
                    src={project.secondaryImage.src}
                    alt={project.secondaryImage.alt}
                    width={project.secondaryImage.width}
                    height={project.secondaryImage.height}
                    className="w-[46%] translate-y-9 transition-transform duration-500 group-hover:translate-y-2 sm:w-[44%]"
                  />
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 rounded-full border border-[#E4E7F0] bg-[#F7F8FA] px-3 py-1 text-[12px] font-semibold text-[#0B102D]">
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: project.accentColor }}
                        aria-hidden="true"
                      />
                      {project.category}
                    </span>
                    <span className="text-[12px] font-medium text-[#525B6F]">
                      {project.tags.slice(0, 2).join(" · ")}
                    </span>
                  </div>

                  <h3 className="mt-4 font-heading text-2xl font-bold tracking-[-0.02em] text-[#0B102D]">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-[#4B5568]">
                    {project.summary}
                  </p>

                  {project.confirmNote && (
                    <p className="mt-3 rounded-xl border border-amber-200/80 bg-amber-50/75 px-3 py-2 text-[12px] leading-snug text-amber-950">
                      {project.confirmNote}
                    </p>
                  )}
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#ECEFF6] pt-5">
                  <span className="text-[13px] font-medium text-[#525B6F]">
                    {project.deliverables.length} key deliverables
                  </span>
                  <Link
                    href={`/work/${project.slug}`}
                    className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#4F2FDA] transition hover:text-[#FF6B2C]"
                  >
                    View case study
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
