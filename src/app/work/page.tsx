import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { SelectedWorkSection } from "@/components/home/selected-work";
import { Button } from "@/components/ui/button";
import { getProjects } from "@/lib/cms-store";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Our Works & Portfolio",
  description:
    "Explore client projects, websites, e-commerce builds, and case studies from Sas It Technology.",
  alternates: { canonical: "/work" },
};

export default async function WorkPage() {
  const projects = await getProjects();

  return (
    <>
      <PageHero
        eyebrow="Our Works"
        title="Real websites and solutions built for real organizations."
        description="Filter by category to explore individual case-study pages managed directly from our portfolio panel."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Our Works" }]}
      >
        <Button asChild size="lg" variant="cta">
          <Link href="/contact">
            Start Your Project
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Button>
      </PageHero>

      <SelectedWorkSection projects={projects} />
    </>
  );
}
