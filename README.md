# Sas It Technology — Website Redesign (Next.js 16)

Complete redesign of **https://sasittechnology.com/** (Sas It Technology, Sector 63, Noida) built with **Next.js 16**, **App Router**, **TypeScript**, **Tailwind CSS v4**, **shadcn/ui (Radix primitives)**, **Motion**, **Lucide icons**, **Zod**, **MDX**, and **Vercel Analytics**.

> **Zero API keys required:** The site has **no `/api` routes** and **no required environment variables**. The lead form validates inputs client-side with Zod + honeypot, then opens a pre-filled email to `sasittechnology@gmail.com` or sends directly via WhatsApp (`+91 8168207399`).

## Included Pages

- `/` — Home (Hero with **Illustrative** dashboard, client logos, services bento + all 27 tabs, portfolio filter, 4-step process, why us, testimonials `[CONFIRM]`, FAQ, lead form + Sector 63 Noida map)
- `/about` — Company overview, mission/vision/value, legacy timeline `[CONFIRM]`
- `/services` — Directory of all 27 services (9 Marketing, 9 Development, 9 Design)
- `/services/[slug]` — 27 statically generated service pages from `src/data/services.ts`
- `/work` & `/work/[slug]` — Portfolio + 4 real case studies (`mysanjivni`, `prakritik-bharat`, `heartkind-care-foundation`, `growtek-media`)
- `/blog` & `/blog/[slug]` — 3 original MDX guides (`@next/mdx`)
- `/contact` — Lead form, direct contacts, Sector 63 Noida map, and FAQ
- `/privacy`, `/terms`, and custom `404`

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

## Deploy to Vercel (GitHub Import — Zero Env Setup)

1. Push/keep this repository on GitHub (`SujithClasher/sas-technology`).
2. Import the repository into **Vercel** (framework preset: **Next.js**).
3. Click **Deploy** — no API keys or secret environment variables are required. (Optionally set `NEXT_PUBLIC_SITE_URL=https://sasittechnology.com`.)
4. Connect `sasittechnology.com` in Vercel Domains.
5. Verify in **Google Search Console** (meta tag `DGToYvnv5BpS8FLv3TWMAOHeplWzUlS8leg1NdQfqFI` is preserved in `src/app/layout.tsx`) and submit `https://sasittechnology.com/sitemap.xml`.
6. Spot-check permanent 308 redirects for legacy `.php`/`.html` URLs (including `/contant-marketing.php`, `/google-ads-managent.php`, `/megento-development.php`, and `/ui/ux-design.php`).

## Items Flagged `[CONFIRM]` Before Launch

- **Legacy About-page metrics:** `100+ clients`, `100+ projects`, and `8+ years` vs. founded `2015` timeline (11 years by 2026).
- **Testimonials:** Quotes & reviewer names (`Mahira S.`, `Sunil K.`, `Mohit T.`) carried over from the live homepage — confirm against Google Business Profile.
- **Portfolio spelling & scope:** `MySanjivni` / `My Sanjeevni` / `MY SANJEEVN`, `PBW` / `Prakritik Bharat`, `HeartKind Care Foundation`, and `GrowTek Media`.
- **Office location:** Confirm exact street address, building/floor, pin code, and Google Maps coordinates in Sector 63, Noida. (The previous site's embedded map pointed to Bangladesh/Bangalore and was replaced with Sector 63, Noida.)
- **Social media links:** Previous site links were `#` placeholders; add verified URLs to `src/data/site.ts`.
