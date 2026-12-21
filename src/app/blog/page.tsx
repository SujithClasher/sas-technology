import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { Reveal } from "@/components/motion/reveal";
import { BLOG_POSTS } from "@/data/blog";

export const metadata: Metadata = {
  title: "Blog — Practical SEO, Ads & Web Design Guides",
  description:
    "Actionable articles from Sas It Technology on technical SEO migrations, Google Ads landing pages, and mobile-first web design.",
  alternates: { canonical: "/blog" },
};

function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

export default function BlogIndexPage() {
  return (
    <>
      <PageHero
        eyebrow="Insights & Guides"
        title="Practical notes on SEO, ads, and web craft."
        description="Straightforward playbooks written by our team—no recycled filler articles, no invented stats."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Blog" }]}
      />

      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-3">
            {BLOG_POSTS.map((post, idx) => (
              <Reveal key={post.slug} delay={idx * 0.07}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="group flex h-full flex-col justify-between overflow-hidden rounded-[24px] border border-[#E4E7F0] bg-[#F7F8FA] p-7 transition-all duration-200 hover:-translate-y-1 hover:border-[#4F2FDA]/35 hover:bg-white hover:shadow-[0_22px_50px_-28px_rgba(7,15,36,0.25)]"
                >
                  <div>
                    <span
                      className="inline-flex items-center gap-2 rounded-full border border-[#E4E7F0] bg-white px-3 py-1 text-[11.5px] font-semibold uppercase tracking-[0.06em] text-[#0B102D]"
                    >
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: post.accentColor }}
                        aria-hidden="true"
                      />
                      {post.category}
                    </span>

                    <h2 className="mt-5 font-heading text-xl font-bold leading-snug tracking-[-0.015em] text-[#0B102D] transition-colors group-hover:text-[#4F2FDA]">
                      {post.title}
                    </h2>
                    <p className="mt-3 text-[14.5px] leading-relaxed text-[#4B5568]">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="mt-7 border-t border-[#E4E7F0] pt-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[12.5px] text-[#525B6F]">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                        {formatDate(post.publishedAt)}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        {post.readTime}
                      </span>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#4F2FDA]">
                      Read article
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
