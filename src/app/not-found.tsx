import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[78vh] items-center justify-center overflow-hidden bg-[#070F24] px-5 pt-28 pb-20 text-white">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-hero-grid opacity-40" />
      <div className="relative mx-auto max-w-xl text-center">
        <p className="inline-flex rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#FF8A56]">
          404 &middot; Page Not Found
        </p>
        <h1 className="mt-6 font-heading text-4xl font-bold tracking-[-0.03em] sm:text-5xl">
          This page moved or isn&apos;t ready yet.
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#B4BCD0]">
          Head back to our homepage to explore services, selected work, or send an inquiry to our Sector 63, Noida team.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button asChild size="lg" variant="cta">
            <Link href="/">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to Home
            </Link>
          </Button>
          <Button asChild size="lg" variant="outlineDark">
            <Link href="/#lead-form">
              Start a Project
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
