export interface BlogPostMeta {
  slug: string;
  title: string;
  excerpt: string;
  category: "SEO" | "Paid Marketing" | "Web Design";
  publishedAt: string;
  readTime: string;
  author: string;
  accentColor: string;
}

export const BLOG_POSTS: BlogPostMeta[] = [
  {
    slug: "technical-seo-checklist-for-redesigns",
    title: "Technical SEO Checklist Before Redesigning a PHP Website",
    excerpt:
      "How to migrate legacy .php and .html URLs, catch broken links and typos, preserve Search Console verification, and launch cleanly on Next.js.",
    category: "SEO",
    publishedAt: "2026-12-15",
    readTime: "6 min read",
    author: "Sas It Technology Team",
    accentColor: "#4F2FDA",
  },
  {
    slug: "google-ads-landing-pages-for-local-services",
    title: "Why Sending Google Ads Traffic to Your Homepage Wastes Budget",
    excerpt:
      "A practical breakdown of matching search intent, sharpening the above-the-fold offer, wiring conversion tracking, and removing friction on mobile.",
    category: "Paid Marketing",
    publishedAt: "2026-12-08",
    readTime: "5 min read",
    author: "Sas It Technology Team",
    accentColor: "#C2410C",
  },
  {
    slug: "mobile-first-web-design-noida-businesses",
    title: "Designing Mobile-First Websites That Actually Convert Inquiries",
    excerpt:
      "Key layout, typography, contact-routing, and speed decisions that turn 360px smartphone visitors into phone calls, WhatsApp chats, and form leads.",
    category: "Web Design",
    publishedAt: "2026-12-01",
    readTime: "5 min read",
    author: "Sas It Technology Team",
    accentColor: "#0B102D",
  },
];

export const BLOG_POSTS_BY_SLUG: Record<string, BlogPostMeta> = Object.fromEntries(
  BLOG_POSTS.map((post) => [post.slug, post])
);
