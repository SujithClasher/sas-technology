import { renderOgImage, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";
import { getProjectBySlug } from "@/lib/cms-store";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const dynamic = "force-dynamic";

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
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
