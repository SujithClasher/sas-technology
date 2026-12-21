import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumbs,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumbs?: BreadcrumbItem[];
  children?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-[#070F24] pb-16 pt-[124px] text-white sm:pb-20 sm:pt-[136px] lg:pb-24 lg:pt-[148px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-0 h-[380px] w-[380px] rounded-full bg-[radial-gradient(circle,rgba(79,47,218,0.42),transparent_68%)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-0 h-[340px] w-[340px] rounded-full bg-[radial-gradient(circle,rgba(255,107,44,0.22),transparent_68%)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-hero-grid [mask-image:radial-gradient(ellipse_78%_75%_at_50%_38%,#000_40%,transparent_100%)]"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-1.5 text-[13px] text-[#98A4BF]">
              {breadcrumbs.map((crumb, idx) => (
                <li key={`${crumb.label}-${idx}`} className="inline-flex items-center gap-1.5">
                  {idx > 0 && (
                    <ChevronRight className="h-3.5 w-3.5 text-white/30" aria-hidden="true" />
                  )}
                  {crumb.href ? (
                    <Link href={crumb.href} className="transition hover:text-white">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-[#DCE2F5]">{crumb.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}

        <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 text-[12px] font-semibold uppercase tracking-[0.1em] text-[#FF8A56]">
          {eyebrow}
        </p>
        <h1 className="mt-5 max-w-4xl font-heading text-[clamp(2.2rem,4.6vw,4rem)] font-extrabold leading-[1.06] tracking-[-0.032em] text-white">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl text-[16px] leading-[1.7] text-[#B8C2D9] sm:text-[18px]">
          {description}
        </p>

        {children && <div className="mt-8 flex flex-wrap items-center gap-3.5">{children}</div>}
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent"
      />
    </section>
  );
}
