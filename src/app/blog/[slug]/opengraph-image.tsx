import { renderOgImage, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";
import { BLOG_POSTS_BY_SLUG } from "@/data/blog";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = BLOG_POSTS_BY_SLUG[slug];
  if (!post) {
    return renderOgImage({
      eyebrow: "Blog",
      title: "Sas It Technology Insights",
      subtitle: "Practical digital marketing and web engineering notes.",
    });
  }
  return renderOgImage({
    eyebrow: `${post.category} · Guide`,
    title: post.title,
    subtitle: `${post.readTime} · ${post.author}`,
    accent: post.accentColor,
  });
}
