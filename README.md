# Sas It Technology — Website & Admin CMS (Next.js 16)

Full-service agency website for **Sas It Technology** (Sector 63, Noida) built with **Next.js 16**, **App Router**, **TypeScript**, **Tailwind CSS v4**, **Radix primitives**, **Motion**, **Lucide icons**, **Zod**, **MDX**, and **Vercel Analytics**.

## Key Features

- **40 Dedicated SEO-Friendly Service Pages** (`/services` & `/services/[slug]`) with custom titles, meta descriptions, keywords, `Service` + `FAQPage` + `BreadcrumbList` JSON-LD schema, dynamic OG images, and pre-selected consultation forms:
  - **Digital Marketing (9):** Digital Marketing, Content Marketing, SEO Services, PPC Services, SMM Services, SMO Services, Google Ads Management, ORM Services, Performance Marketing Services
  - **App & Web Development (8):** App Development, WordPress Development, PHP Development, CMS Web Development, E-Commerce Development, Magento Development, B2C Portal Development, B2B Portal Development
  - **Website Design Package (9):** Website Design Package, Brand Logo Design, Static Website Design, Responsive Website Design, Dynamic Website Design, UI/UX Design, Landing Page Design, Graphic Design, Custom Website Design
  - **CRM Development (2):** CRM Development, Custom CRM Development
  - **Marketplace & Tender Management (12):** Swiggy Restaurant Account Management, Zomato Restaurant Account Management, Zepto Account Management, Amazon Minutes / Amazon Now Account Management, Flipkart Minutes Account Management, Nykaa Seller Account Management, Myntra Seller Account Management, Meesho Account Management, Flipkart Seller Account Management, Amazon Seller Account Management, Government Tender Filing, GeM Tender Filing
- **Portfolio / Our Works** (`/work` & `/work/[slug]`): Dynamic case studies with dedicated URLs, device showcase frames, and category filtering.
- **Navigation & Direct Contact:** `Home`, `Services` (5-group mega menu), `About`, `Our Works`, `Blog`, `Contact Us`, and `Free Consultation` CTA, with phone **`+91 816-8207-399`** and floating Call/WhatsApp actions.
- **Admin Panel (`/admin`):** Manage **Services**, **Projects**, **Leads** (captured automatically from Home, Contact, and all Service forms + CSV export), and **Contact Details** (plus JSON backup Export/Import/Reset). No login wall is enabled right now — protect `/admin` with authentication before long-term public production use.
- **MDX Blog** (`/blog` & `/blog/[slug]`): Technical guides with `@next/mdx`.

## Storage & Vercel Deployment

The site builds and deploys on **Vercel with zero required environment variables**:

- **Local dev / Node server / VPS:** Persists permanently to `data/cms-store.json` (git-ignored).
- **Vercel (no DB env vars):** Uses warm runtime storage (`/tmp/sas-it-cms-store.json`) out of the box, with one-click **Export / Import JSON Backup** inside `/admin`.
- **Vercel (permanent multi-region persistence):** Add `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` (or `KV_REST_API_URL` / `KV_REST_API_TOKEN`) in Vercel Environment Variables — the app switches automatically with zero code changes.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000` and `http://localhost:3000/admin`.

## Production Build

```bash
npm run build
npm run start
```
