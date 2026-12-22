import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AlertCircle, ArrowLeft, ArrowRight, CheckCircle2, ExternalLink } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { SafeProjectImage } from "@/components/ui/safe-project-image";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";
import { getProjects } from "@/lib/cms-store";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const projects = await getProjects();
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: `${project.title} — Case Study`,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
  };
}

export default async function WorkDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const projects = await getProjects();
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const project = projects[index];
  const nextProject = projects.length > 1 ? projects[(index + 1) % projects.length] : null;
  const allScreens = [
    project.primaryImage,
    project.secondaryImage,
    ...project.gallery,
  ];

  return (
    <>
      <PageHero
        eyebrow={`${project.category} · Case Study`}
        title={project.title}
        description={project.summary}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Our Works", href: "/work" },
          { label: project.title },
        ]}
      >
        <Button asChild size="lg" variant="cta">
          <Link href="/contact">
            Build Something Similar
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Button>
        {project.liveUrl && (
          <Button asChild size="lg" variant="outlineDark">
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
              Visit Project
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </Button>
        )}
        <Button asChild size="lg" variant="outlineDark">
          <Link href="/work">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            All Projects
          </Link>
        </Button>
      </PageHero>

      <section className={`border-b border-[#E4E7F0] bg-gradient-to-br py-16 sm:py-20 ${project.surfaceTint}`}>
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <Reveal>
            <p className="text-center text-[12px] font-semibold uppercase tracking-[0.14em] text-[#525B6F]">
              Project screen showcase
            </p>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {allScreens.map((screen, i) => (
                <div
                  key={`${screen.src}-${i}`}
                  className="mx-auto w-full max-w-[300px] overflow-hidden rounded-[28px] border-[7px] border-[#0B102D] bg-[#0B102D] shadow-[0_26px_60px_-24px_rgba(7,15,36,0.45)]"
                >
                  <div
                    aria-hidden="true"
                    className="mx-auto mb-1.5 mt-1.5 h-1.5 w-14 rounded-full bg-white/18"
                  />
                  <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[18px] bg-white">
                    <SafeProjectImage
                      src={screen.src}
                      alt={screen.alt}
                      width={screen.width}
                      height={screen.height}
                      priority={i === 0}
                      sizes="(max-width: 640px) 85vw, 300px"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          {project.confirmNote && (
            <div className="mb-10 flex items-start gap-3 rounded-[18px] border border-amber-200 bg-amber-50/85 px-5 py-4 text-[13.5px] leading-snug text-amber-950">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" aria-hidden="true" />
              <span>{project.confirmNote}</span>
            </div>
          )}

          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-8 lg:col-span-7">
              <Reveal>
                <h2 className="font-heading text-2xl font-bold tracking-[-0.02em] text-[#0B102D] sm:text-3xl">
                  The Challenge
                </h2>
                <p className="mt-3 text-[16px] leading-[1.75] text-[#40495C]">
                  {project.challenge}
                </p>
              </Reveal>

              <Reveal delay={0.08}>
                <h2 className="font-heading text-2xl font-bold tracking-[-0.02em] text-[#0B102D] sm:text-3xl">
                  Our Approach
                </h2>
                <p className="mt-3 text-[16px] leading-[1.75] text-[#40495C]">
                  {project.solution}
                </p>
              </Reveal>
            </div>

            <Reveal delay={0.12} className="lg:col-span-5">
              <div className="rounded-[24px] border border-[#E4E7F0] bg-[#F7F8FA] p-7">
                <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#4F2FDA]">
                  Deliverables
                </p>
                <ul className="mt-5 space-y-3">
                  {project.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 rounded-[14px] border border-[#E4E7F0] bg-white px-4 py-3 text-[14.5px] text-[#162038]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#4F2FDA]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          {nextProject && (
            <div className="mt-16 flex flex-col items-start justify-between gap-4 rounded-[24px] border border-[#E4E7F0] bg-[#F7F8FA] p-7 sm:flex-row sm:items-center sm:p-9">
              <div>
                <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#525B6F]">
                  Next Case Study
                </p>
                <p className="mt-1 font-heading text-2xl font-bold text-[#0B102D]">
                  {nextProject.title}
                </p>
              </div>
              <Button asChild size="lg" variant="violet">
                <Link href={`/work/${nextProject.slug}`}>
                  View Project
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
