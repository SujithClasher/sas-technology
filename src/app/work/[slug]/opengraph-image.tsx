import { renderOgImage, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";
import { WORK_PROJECTS } from "@/data/work";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = WORK_PROJECTS.find((p) => p.slug === slug);
  if (!project) {
    return renderOgImage({
      eyebrow: "Case Study",
      title: "Sas It Technology Work",
      subtitle: "Real portfolio builds from Sector 63, Noida.",
    });
  }
  return renderOgImage({
    eyebrow: `${project.category} · Case Study`,
    title: project.title,
    subtitle: project.summary,
    accent: project.accentColor,
  });
}
