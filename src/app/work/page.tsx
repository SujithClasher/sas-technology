import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { SelectedWorkSection } from "@/components/home/selected-work";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Selected Work & Portfolio",
  description:
    "Explore real client projects from Sas It Technology including My Sanjeevni, Prakritik Bharat (PBW), HeartKind Care Foundation, and GrowTek Media.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title="Real websites built for real organizations."
        description="Filter by category to inspect mobile-first builds from the Sas It Technology portfolio—displayed in crisp device frames without stretched screenshots."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Work" }]}
      >
        <Button asChild size="lg" variant="cta">
          <Link href="/contact">
            Start Your Project
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Button>
      </PageHero>

      <SelectedWorkSection />
    </>
  );
}
