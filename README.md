# Sas It Technology — Website Redesign (Next.js 16)

Complete redesign of **https://sasittechnology.com/** (Sas It Technology, Sector 63, Noida) built with **Next.js 16**, **App Router**, **TypeScript**, **Tailwind CSS v4**, **shadcn/ui (Radix primitives)**, **Motion**, **Lucide icons**, **Zod**, **Resend**, **MDX**, and **Vercel Analytics**.

> **Status:** Complete full-site build — Home, About, Work (+ 4 case studies), Services (+ all 27 dynamic service pages), Blog (+ 3 MDX guides), Contact, Privacy, Terms, 404, dynamic OG images per route, `sitemap.ts`, `robots.ts`, JSON-LD schemas, `/api/contact` lead form, and permanent 308 redirects for all legacy `.php`/`.html` URLs.

## Environment Variables

Copy `.env.example` to `.env.local` (for local testing) and add the same variables in your hosting dashboard:

```bash
RESEND_API_KEY=re_xxxxxxxxxxxxxxxxxxxxxxxxx
CONTACT_TO=sasittechnology@gmail.com
CONTACT_FROM="Sas It Technology Website <onboarding@resend.dev>"
NEXT_PUBLIC_SITE_URL=https://sasittechnology.com
```

For production email delivery, verify a domain you own in Resend and set `CONTACT_FROM` to an address on that domain (for example `leads@sasittechnology.com`).

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production Build

```bash
npm run build
npm run start
```

## Deploy to Vercel

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the repository into **Vercel** (framework preset: **Next.js**).
3. Add the environment variables from `.env.example` under **Project Settings → Environment Variables**.
4. Deploy and confirm `https://sasittechnology.com` points to Vercel DNS.
5. Verify in **Google Search Console** (verification meta tag `DGToYvnv5BpS8FLv3TWMAOHeplWzUlS8leg1NdQfqFI` is preserved in `src/app/layout.tsx`) and submit `https://sasittechnology.com/sitemap.xml`.
6. Spot-check permanent 308 redirects for legacy `.php`/`.html` URLs (including `/contant-marketing.php`, `/google-ads-managent.php`, `/megento-development.php`, and `/ui/ux-design.php`).

## Items Flagged `[CONFIRM]` Before Launch

- **Legacy About-page metrics:** `100+ clients`, `100+ projects`, and `8+ years` vs. founded `2015` timeline (11 years by 2026).
- **Testimonials:** Quotes & reviewer names (`Mahira S.`, `Sunil K.`, `Mohit T.`) carried over from the live homepage — confirm against Google Business Profile.
- **Portfolio spelling & scope:** `MySanjivni` / `My Sanjeevni` / `MY SANJEEVN`, `PBW` / `Prakritik Bharat`, `HeartKind Care Foundation`, and `GrowTek Media`.
- **Office location:** Confirm exact street address, building/floor, pin code, and Google Maps coordinates in Sector 63, Noida. (The previous site's embedded map pointed to Bangladesh/Bangalore and was replaced with Sector 63, Noida.)
- **Social media links:** Previous site links were `#` placeholders; add verified URLs to `src/data/site.ts`.
