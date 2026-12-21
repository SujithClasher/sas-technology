import type { MDXComponents } from "mdx/types";
import Link from "next/link";

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h2: ({ children }) => (
      <h2 className="mt-10 font-heading text-2xl font-bold tracking-[-0.02em] text-[#0B102D] sm:text-[1.75rem]">
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="mt-7 font-heading text-xl font-bold text-[#0B102D]">
        {children}
      </h3>
    ),
    p: ({ children }) => (
      <p className="mt-4 text-[16px] leading-[1.8] text-[#353F54]">{children}</p>
    ),
    ul: ({ children }) => (
      <ul className="mt-4 space-y-2.5 pl-5 text-[16px] leading-[1.75] text-[#353F54] list-disc marker:text-[#4F2FDA]">
        {children}
      </ul>
    ),
    ol: ({ children }) => (
      <ol className="mt-4 space-y-2.5 pl-5 text-[16px] leading-[1.75] text-[#353F54] list-decimal marker:font-semibold marker:text-[#4F2FDA]">
        {children}
      </ol>
    ),
    li: ({ children }) => <li className="pl-1">{children}</li>,
    strong: ({ children }) => (
      <strong className="font-semibold text-[#0B102D]">{children}</strong>
    ),
    blockquote: ({ children }) => (
      <blockquote className="my-6 rounded-r-2xl border-l-4 border-[#4F2FDA] bg-[#F7F8FA] px-5 py-4 text-[15.5px] italic text-[#2B3447]">
        {children}
      </blockquote>
    ),
    a: ({ href = "/", children }) =>
      href.startsWith("/") ? (
        <Link
          href={href}
          className="font-semibold text-[#4F2FDA] underline underline-offset-4 transition hover:text-[#FF6B2C]"
        >
          {children}
        </Link>
      ) : (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-[#4F2FDA] underline underline-offset-4 transition hover:text-[#FF6B2C]"
        >
          {children}
        </a>
      ),
    code: ({ children }) => (
      <code className="rounded-md border border-[#E4E7F0] bg-[#F3F5FA] px-1.5 py-0.5 font-mono text-[13.5px] text-[#0B102D]">
        {children}
      </code>
    ),
    ...components,
  };
}
