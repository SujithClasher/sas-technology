export type ServiceGroup = "marketing" | "development" | "design";

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceItem {
  slug: string;
  name: string;
  shortName: string;
  group: ServiceGroup;
  legacyUrls: string[];
  tagline: string;
  excerpt: string;
  heroDescription: string;
  problem: string;
  deliverables: string[];
  process: { step: string; title: string; detail: string }[];
  faqs: ServiceFaq[];
  relatedSlugs: string[];
  icon:
    | "megaphone"
    | "file-text"
    | "search"
    | "mouse-pointer-click"
    | "share-2"
    | "users"
    | "target"
    | "shield-check"
    | "trending-up"
    | "code-2"
    | "smartphone"
    | "globe"
    | "terminal"
    | "database"
    | "shopping-bag"
    | "layers"
    | "store"
    | "building-2"
    | "package"
    | "sparkles"
    | "layout"
    | "monitor-smartphone"
    | "zap"
    | "pen-tool"
    | "rocket"
    | "palette"
    | "frame";
  featured?: boolean;
}

export const SERVICE_GROUPS: Record<
  ServiceGroup,
  { id: ServiceGroup; label: string; shortLabel: string; description: string; accent: string }
> = {
  marketing: {
    id: "marketing",
    label: "Digital Marketing",
    shortLabel: "Marketing",
    description:
      "Search visibility, paid acquisition, social channels, and reputation management engineered to bring qualified inquiries.",
    accent: "orange",
  },
  development: {
    id: "development",
    label: "Web & App Development",
    shortLabel: "Development",
    description:
      "Fast, maintainable websites, mobile applications, e-commerce stores, and B2B/B2C portals built around business workflows.",
    accent: "violet",
  },
  design: {
    id: "design",
    label: "UI/UX & Brand Design",
    shortLabel: "Design",
    description:
      "Clear visual identities, responsive web layouts, landing pages, and product interfaces designed to turn visitors into leads.",
    accent: "indigo",
  },
};

const defaultProcess = (discipline: string) => [
  {
    step: "01",
    title: "Discovery & Audit",
    detail: `We review your current ${discipline}, target audience, competitors, and conversion goals before recommending a scope.`,
  },
  {
    step: "02",
    title: "Strategy & Blueprint",
    detail: "We map clear deliverables, timelines, messaging hierarchy, and measurement criteria so expectations stay aligned.",
  },
  {
    step: "03",
    title: "Execution & QA",
    detail: "Our team builds, configures, and tests every asset across devices, channels, and tracking events prior to launch.",
  },
  {
    step: "04",
    title: "Reporting & Iteration",
    detail: "After launch, we share plain-English updates on what is working and refine priorities based on real user behavior.",
  },
];

export const SERVICES: ServiceItem[] = [
  // ================= MARKETING (9) =================
  {
    slug: "digital-marketing",
    name: "Digital Marketing",
    shortName: "Digital Marketing",
    group: "marketing",
    legacyUrls: ["/digital-marketing.php", "/service4.php", "/service4.html"],
    tagline: "Integrated acquisition across search, paid ads, content, and social.",
    excerpt:
      "End-to-end digital campaigns uniting SEO, paid media, content, and social channels around qualified pipeline.",
    heroDescription:
      "Coordinated digital marketing built for Noida, NCR, and national businesses that want consistent visibility and measurable inquiries instead of disconnected vendor tasks.",
    problem:
      "Running SEO, ads, and social media in separate silos wastes budget and muddies attribution. When messaging and landing pages do not align, clicks rarely convert into conversations.",
    deliverables: [
      "Channel audit & competitor positioning review",
      "Unified SEO, paid search, and social media roadmap",
      "Conversion tracking & Google Analytics setup",
      "Landing page message alignment & funnel recommendations",
      "Monthly performance review with plain-English next steps",
    ],
    process: defaultProcess("digital marketing channels"),
    faqs: [
      {
        question: "Do we need every marketing channel right away?",
        answer:
          "No. We start with the channels that match how your buyers search and compare options, then expand once tracking confirms traction.",
      },
      {
        question: "How is progress reported?",
        answer:
          "You receive clear summaries covering traffic sources, search visibility, campaign spend, and inquiries rather than vanity metrics alone.",
      },
    ],
    relatedSlugs: ["seo-services", "performance-marketing", "content-marketing"],
    icon: "megaphone",
    featured: true,
  },
  {
    slug: "content-marketing",
    name: "Content Marketing",
    shortName: "Content Marketing",
    group: "marketing",
    legacyUrls: ["/contant-marketing.php", "/contant-marketing", "/content-marketing.php"],
    tagline: "Clear, search-informed content that earns trust and supports sales.",
    excerpt:
      "Service pages, editorial guides, and campaign copy structured for real readers and search intent.",
    heroDescription:
      "We plan, write, and optimize practical content that answers buyer questions, strengthens organic search presence, and guides visitors toward contacting your team.",
    problem:
      "Thin, generic, or keyword-stuffed copy fails to differentiate your business and rarely ranks or converts. Buyers leave quickly when pages sound copied from a template.",
    deliverables: [
      "Topic & search-intent research roadmap",
      "Service page & landing page copywriting",
      "Editorial blog posts & evergreen guides",
      "Content refresh & internal linking updates",
      "On-page readability and metadata optimization",
    ],
    process: defaultProcess("content library"),
    faqs: [
      {
        question: "Do you write content specific to our industry?",
        answer:
          "Yes. Every brief is based on your services, audience objections, and review input from your team before publishing.",
      },
      {
        question: "Can you optimize our existing pages too?",
        answer:
          "Yes. Updating weak service pages and tightening structure is often one of the fastest ways to improve clarity and search relevance.",
      },
    ],
    relatedSlugs: ["seo-services", "digital-marketing", "smo-services"],
    icon: "file-text",
  },
  {
    slug: "seo-services",
    name: "SEO Services",
    shortName: "SEO Services",
    group: "marketing",
    legacyUrls: ["/seo-services.php", "/service2.php", "/service2.html"],
    tagline: "Technical SEO, on-page structure, and local visibility built to compound.",
    excerpt:
      "Keyword strategy, technical fixes, content optimization, and local SEO for sustainable organic traffic.",
    heroDescription:
      "Structured search engine optimization covering technical site health, search-intent mapping, on-page copy, schema markup, and local visibility across Noida, NCR, and beyond.",
    problem:
      "Slow templates, broken links, missing metadata, and vague service pages keep qualified buyers from finding your website on Google.",
    deliverables: [
      "Technical SEO & Core Web Vitals audit",
      "Search-intent keyword research & page mapping",
      "On-page titles, headings, metadata & internal links",
      "Structured data (LocalBusiness, Service, FAQ) setup",
      "Local SEO guidance & Search Console monitoring",
    ],
    process: defaultProcess("website and search footprint"),
    faqs: [
      {
        question: "How long does SEO take to show meaningful movement?",
        answer:
          "Technical fixes improve crawlability right away, while competitive organic rankings typically build over several months of consistent content and optimization.",
      },
      {
        question: "Do you guarantee #1 rankings?",
        answer:
          "No ethical agency can guarantee a specific Google position because search algorithms evolve. We focus on durable technical quality, relevance, and qualified inquiries.",
      },
    ],
    relatedSlugs: ["content-marketing", "local-seo", "google-ads-management"].map((s) =>
      s === "local-seo" ? "digital-marketing" : s
    ),
    icon: "search",
    featured: true,
  },
  {
    slug: "ppc-services",
    name: "PPC Services",
    shortName: "PPC Services",
    group: "marketing",
    legacyUrls: ["/ppc-services.php", "/service3.php", "/service3.html"],
    tagline: "Intent-driven paid campaigns focused on lead quality, not just clicks.",
    excerpt:
      "Account structure, bidding, negative keywords, and conversion tracking designed to protect ad spend.",
    heroDescription:
      "Pay-per-click management across search and social ad platforms, pairing tightly scoped targeting with conversion-focused landing pages and clean attribution.",
    problem:
      "Broad keyword matching, missing negative keywords, and sending paid traffic to a generic homepage burn ad budgets without generating sales-ready leads.",
    deliverables: [
      "Account audit & wasted-spend review",
      "Campaign structure, keyword & negative keyword lists",
      "Ad copy variations & extension setup",
      "Conversion tracking across forms, calls & WhatsApp",
      "Bid & budget pacing optimization",
    ],
    process: defaultProcess("paid ad accounts"),
    faqs: [
      {
        question: "Is ad spend included in your management fee?",
        answer:
          "No. You pay Google or Meta directly from your own ad account so spend transparency stays 100% under your control.",
      },
      {
        question: "Do you help improve the landing page too?",
        answer:
          "Yes. Ad relevance and landing page clarity directly affect both Quality Score and conversion rate.",
      },
    ],
    relatedSlugs: ["google-ads-management", "performance-marketing", "landing-page-design"],
    icon: "mouse-pointer-click",
    featured: true,
  },
  {
    slug: "smm-services",
    name: "SMM Services",
    shortName: "SMM Services",
    group: "marketing",
    legacyUrls: ["/smm-services.php", "/service5.php", "/service5.html"],
    tagline: "Consistent creative and paid social campaigns across key platforms.",
    excerpt:
      "Audience targeting, creative planning, and social campaign management that strengthen brand recall and inquiries.",
    heroDescription:
      "Social media marketing tailored to the platforms your buyers actually use—combining clear visual direction, purposeful messaging, and paid reach where it makes sense.",
    problem:
      "Random festival posts and untargeted boosts rarely build trust or move inquiries. Brands need a repeatable content rhythm tied to actual offers.",
    deliverables: [
      "Platform & audience strategy",
      "Monthly content calendar & caption copy",
      "Branded visual & carousel creative direction",
      "Paid social campaign setup & audience testing",
      "Engagement & inquiry performance summary",
    ],
    process: defaultProcess("social presence"),
    faqs: [
      {
        question: "Which platforms do you manage?",
        answer:
          "We focus on Instagram, Facebook, LinkedIn, and YouTube depending on whether your audience is B2C or B2B.",
      },
      {
        question: "Do you design the post creatives?",
        answer:
          "Yes. Our design team produces cohesive graphics matching your brand guidelines alongside copy and scheduling.",
      },
    ],
    relatedSlugs: ["smo-services", "graphic-design", "performance-marketing"],
    icon: "share-2",
  },
  {
    slug: "smo-services",
    name: "SMO Services",
    shortName: "SMO Services",
    group: "marketing",
    legacyUrls: ["/smo-services.php"],
    tagline: "Profile optimization and organic habits that sharpen brand credibility.",
    excerpt:
      "Cohesive bios, visual consistency, highlights, and posting hygiene across your social profiles.",
    heroDescription:
      "Social media optimization ensures every prospect who checks your Instagram, LinkedIn, or Facebook profile immediately understands what you do, where you operate, and how to reach you.",
    problem:
      "Outdated bios, broken website links, inconsistent branding, and inactive pages make legitimate businesses look unestablished when prospects research them.",
    deliverables: [
      "Full social profile audit & positioning refresh",
      "Bio, keyword, CTA & contact link optimization",
      "Cover banners, highlight covers & visual templates",
      "Hashtag, topic & posting cadence guidelines",
      "Cross-channel link consistency with your website",
    ],
    process: defaultProcess("social profiles"),
    faqs: [
      {
        question: "How is SMO different from SMM?",
        answer:
          "SMO focuses on optimizing your organic profiles and brand presentation, while SMM adds ongoing campaign execution and paid social advertising.",
      },
      {
        question: "Can we bundle SMO with Graphic Design?",
        answer:
          "Yes—many clients pair SMO with a brand visual refresh so profiles and website match cleanly.",
      },
    ],
    relatedSlugs: ["smm-services", "orm-services", "brand-logo-design"],
    icon: "users",
  },
  {
    slug: "google-ads-management",
    name: "Google Ads Management",
    shortName: "Google Ads",
    group: "marketing",
    legacyUrls: [
      "/google-ads-management.php",
      "/google-ads-managent.php",
      "/google-ads-managent",
    ],
    tagline: "Dedicated Search, Display, and remarketing management with clean tracking.",
    excerpt:
      "High-intent search campaigns structured around call, form, and WhatsApp conversions.",
    heroDescription:
      "Hands-on Google Ads management for businesses competing in local and national search—built around clean keyword intent, transparent reporting, and ongoing search-term pruning.",
    problem:
      "Default smart-campaign settings often chase irrelevant queries and inflate cost per inquiry. Without proper conversion tracking, Google optimizes for the wrong actions.",
    deliverables: [
      "Search & remarketing campaign architecture",
      "Exact, phrase & negative keyword management",
      "Responsive search ads & asset extensions",
      "GA4 & Google Ads conversion import setup",
      "Weekly search-term review & cost control",
    ],
    process: defaultProcess("Google Ads account"),
    faqs: [
      {
        question: "Will we keep ownership of our Google Ads account?",
        answer:
          "Yes, always. We work inside your account so historical data, billing, and control stay with your business.",
      },
      {
        question: "Can you fix an underperforming existing account?",
        answer:
          "Yes. We start with an audit to identify wasted queries, tracking gaps, and landing page friction before restructuring.",
      },
    ],
    relatedSlugs: ["ppc-services", "landing-page-design", "seo-services"],
    icon: "target",
  },
  {
    slug: "orm-services",
    name: "ORM Services",
    shortName: "ORM Services",
    group: "marketing",
    legacyUrls: ["/orm-services.php"],
    tagline: "Protect brand trust across search results, listings, and reviews.",
    excerpt:
      "Online reputation monitoring, review response workflows, and authoritative brand search presence.",
    heroDescription:
      "Online reputation management helps ensure prospective customers find accurate, up-to-date, and trustworthy information when they search your company name online.",
    problem:
      "Unanswered reviews, outdated directory listings, or thin brand search results create hesitation right before a buyer picks up the phone.",
    deliverables: [
      "Brand SERP & business-listing audit",
      "Google review response playbook & workflow",
      "NAP (Name, Address, Phone) consistency cleanup",
      "Authoritative brand profile & content guidance",
      "Ongoing brand mention monitoring summary",
    ],
    process: defaultProcess("brand reputation footprint"),
    faqs: [
      {
        question: "Do you create fake reviews or suppress real feedback?",
        answer:
          "Never. We follow platform guidelines—helping you collect genuine customer feedback, respond constructively, and strengthen verified brand properties.",
      },
      {
        question: "What platforms do you audit?",
        answer:
          "We review Google Business Profile, Google search results, major industry directories, and public social channels relevant to your market.",
      },
    ],
    relatedSlugs: ["smo-services", "seo-services", "digital-marketing"],
    icon: "shield-check",
  },
  {
    slug: "performance-marketing",
    name: "Performance Marketing",
    shortName: "Performance Marketing",
    group: "marketing",
    legacyUrls: ["/performance-marketing-services.php"],
    tagline: "Full-funnel paid acquisition tied to conversion data and lead quality.",
    excerpt:
      "Iterative testing across ads, audiences, creatives, and landing pages to improve acquisition efficiency.",
    heroDescription:
      "Performance marketing combines paid media, landing page optimization, and conversion tracking in a disciplined testing loop so every budget decision is backed by real data.",
    problem:
      "Scaling ad spend without testing landing pages, creatives, and lead quality simply multiplies acquisition costs.",
    deliverables: [
      "Funnel & attribution measurement blueprint",
      "Multi-channel paid test plan (Google & Meta)",
      "Creative & landing-page A/B test hypotheses",
      "Cost-per-lead & lead-quality feedback loop",
      "Structured weekly/monthly optimization cadence",
    ],
    process: defaultProcess("acquisition funnel"),
    faqs: [
      {
        question: "What metrics do you track in performance marketing?",
        answer:
          "Beyond CTR and CPC, we track qualified form leads, calls, WhatsApp inquiries, and feedback from your sales team on lead quality.",
      },
      {
        question: "Is a dedicated landing page recommended?",
        answer:
          "Yes—focused landing pages almost always outperform sending paid clicks to general multi-purpose homepages.",
      },
    ],
    relatedSlugs: ["ppc-services", "google-ads-management", "landing-page-design"],
    icon: "trending-up",
  },

  // ================= DEVELOPMENT (9) =================
  {
    slug: "web-development",
    name: "Web Development",
    shortName: "Web Development",
    group: "development",
    legacyUrls: ["/web-development.php"],
    tagline: "Fast, accessible, SEO-ready websites engineered for modern devices.",
    excerpt:
      "Custom Next.js, React, PHP, and CMS websites structured for speed, security, and lead conversion.",
    heroDescription:
      "From marketing sites to scalable web applications, we build clean, responsive websites with solid technical SEO, fast load times, and simple content workflows.",
    problem:
      "Bloated themes, fragile plugins, and slow mobile loading cost you both rankings and impatient visitors before they ever read your pitch.",
    deliverables: [
      "Information architecture & responsive UI implementation",
      "Mobile-first, accessible front-end & backend build",
      "Technical SEO fundamentals, schema & sitemap",
      "Forms, CRM/email integration & analytics setup",
      "Deployment, SSL & handover documentation",
    ],
    process: defaultProcess("web platform"),
    faqs: [
      {
        question: "Which tech stack do you use?",
        answer:
          "We choose what fits your team and goals—including Next.js/TypeScript for performance-critical sites, as well as WordPress, PHP, and e-commerce platforms.",
      },
      {
        question: "Will the website work smoothly on mobile?",
        answer:
          "Yes. Every layout is built and checked across mobile, tablet, and desktop breakpoints before handover.",
      },
    ],
    relatedSlugs: ["custom-website-design", "ecommerce-development", "seo-services"],
    icon: "code-2",
    featured: true,
  },
  {
    slug: "app-development",
    name: "App Development",
    shortName: "App Development",
    group: "development",
    legacyUrls: ["/app-development.php"],
    tagline: "Mobile apps engineered for usability, reliability, and clear journeys.",
    excerpt:
      "Android, iOS, and cross-platform mobile applications tailored to customer and operational workflows.",
    heroDescription:
      "We scope, design, and build mobile apps that solve concrete customer or internal workflow problems—from initial clickable prototype to store-ready builds.",
    problem:
      "Jumping straight into app coding without clear user flows, API contracts, and release milestones leads to delays and bloated maintenance costs.",
    deliverables: [
      "Feature scoping & interactive wireframes",
      "UI design system for mobile screens",
      "Cross-platform or native app engineering",
      "Backend API, auth & notification integration",
      "QA testing & Play Store / App Store submission guidance",
    ],
    process: defaultProcess("mobile product idea"),
    faqs: [
      {
        question: "Should we build native or cross-platform?",
        answer:
          "Cross-platform frameworks save time for most business apps, while hardware-heavy or specialized products may benefit from native code. We advise based on scope.",
      },
      {
        question: "Do you support API and admin panel integration?",
        answer:
          "Yes. Most mobile apps pair with a secure backend API and lightweight admin interface for managing content or orders.",
      },
    ],
    relatedSlugs: ["ui-ux-design", "web-development", "b2c-portal-development"],
    icon: "smartphone",
  },
  {
    slug: "wordpress-development",
    name: "WordPress Development",
    shortName: "WordPress",
    group: "development",
    legacyUrls: ["/wordpress-development.php"],
    tagline: "Clean, editable WordPress sites without bloated page-builder drag.",
    excerpt:
      "Custom themes, WooCommerce stores, performance cleanup, and easy editorial management.",
    heroDescription:
      "We build lightweight WordPress websites your team can update effortlessly—keeping plugin counts lean, security hardened, and page speeds competitive.",
    problem:
      "Off-the-shelf themes stacked with 30+ plugins slow down pages, break during updates, and expose avoidable security risks.",
    deliverables: [
      "Custom theme or lean block-based build",
      "ACF / structured content types for easy edits",
      "Speed, caching & image optimization setup",
      "Security hardening, backups & update guidance",
      "SEO plugin & form delivery configuration",
    ],
    process: defaultProcess("WordPress site"),
    faqs: [
      {
        question: "Can our team edit text and blogs without coding?",
        answer:
          "Yes. We structure reusable editing fields and provide a brief walkthrough so day-to-day updates stay simple.",
      },
      {
        question: "Can you migrate or speed up an existing WordPress site?",
        answer:
          "Yes. We audit heavy plugins, assets, and hosting bottlenecks and recommend either targeted cleanup or a clean rebuild.",
      },
    ],
    relatedSlugs: ["cms-web-development", "ecommerce-development", "seo-services"],
    icon: "globe",
  },
  {
    slug: "php-development",
    name: "PHP Development",
    shortName: "PHP Development",
    group: "development",
    legacyUrls: ["/php-development.php"],
    tagline: "Custom PHP web applications, APIs, and legacy maintenance.",
    excerpt:
      "Structured server-side development for custom business logic, portals, and integrations.",
    heroDescription:
      "We engineer maintainable PHP backends and web applications, and help modernize existing PHP sites with better security, validation, and database performance.",
    problem:
      "Unstructured legacy PHP scripts make simple feature requests risky, slow down queries, and complicate hosting upgrades.",
    deliverables: [
      "Backend architecture & database schema design",
      "Custom web modules, dashboards & admin panels",
      "Third-party payment, email & CRM API integrations",
      "Input validation, auth & security hardening",
      "Legacy PHP upgrade & bug-fix support",
    ],
    process: defaultProcess("PHP application"),
    faqs: [
      {
        question: "Can you take over an existing PHP codebase?",
        answer:
          "Yes. We review the codebase, PHP version, and database first so we can flag risks and plan clean improvements.",
      },
      {
        question: "Do you handle form security and validation?",
        answer:
          "Yes—server-side validation, prepared SQL queries, CSRF protection, and sanitized output are standard.",
      },
    ],
    relatedSlugs: ["web-development", "b2b-portal-development", "cms-web-development"],
    icon: "terminal",
  },
  {
    slug: "cms-web-development",
    name: "CMS Web Development",
    shortName: "CMS Development",
    group: "development",
    legacyUrls: ["/cms-web-development.php"],
    tagline: "Flexible content systems tailored to how your team publishes.",
    excerpt:
      "Structured WordPress, headless CMS, and MDX setups built for effortless editing and fast delivery.",
    heroDescription:
      "We implement content management systems that empower marketing teams to launch pages, articles, and updates quickly—without breaking design consistency.",
    problem:
      "Rigid hardcoded pages slow marketing down, while overly permissive editors quickly lead to broken spacing and inconsistent fonts.",
    deliverables: [
      "CMS selection matched to team workflow",
      "Structured content schemas & reusable blocks",
      "Editorial roles, drafts & preview workflow",
      "SEO fields, redirects & media optimization",
      "Team onboarding & publishing guide",
    ],
    process: defaultProcess("content workflow"),
    faqs: [
      {
        question: "Do you recommend headless CMS or WordPress?",
        answer:
          "If speed, custom React UI, and strict design control lead the list, headless CMS or MDX shines. If non-technical plugin flexibility matters most, clean WordPress works great.",
      },
      {
        question: "Will redirects and metadata stay intact?",
        answer:
          "Yes. SEO metadata fields, canonical URLs, and 301/308 redirect management are included in every migration plan.",
      },
    ],
    relatedSlugs: ["wordpress-development", "web-development", "content-marketing"],
    icon: "database",
  },
  {
    slug: "ecommerce-development",
    name: "E-Commerce Development",
    shortName: "E-Commerce",
    group: "development",
    legacyUrls: ["/ecommerce-development.php"],
    tagline: "Storefronts designed for smooth browsing, mobile checkout, and trust.",
    excerpt:
      "Catalog architecture, payment gateways, shipping rules, and conversion-focused product pages.",
    heroDescription:
      "We build online stores on WooCommerce, Magento, Shopify, or custom stacks—focusing on fast product discovery, clear pricing, and frictionless checkout on mobile.",
    problem:
      "Confusing navigation, slow category filters, and clunky checkout forms cause shoppers to abandon carts right when intent is highest.",
    deliverables: [
      "Storefront UX, product & category templates",
      "Payment gateway & shipping integration",
      "Cart, coupon & order notification workflows",
      "Structured product schema & search filters",
      "Checkout QA across mobile and desktop",
    ],
    process: defaultProcess("online store"),
    faqs: [
      {
        question: "Which e-commerce platform is right for us?",
        answer:
          "It depends on catalog size, integrations, and internal team comfort—we compare WooCommerce, Shopify, Magento, and custom headless options candidly.",
      },
      {
        question: "Do you integrate Indian payment gateways?",
        answer:
          "Yes, including Razorpay, Cashfree, Stripe, and standard UPI/card/COD flows as required by your business.",
      },
    ],
    relatedSlugs: ["magento-development", "wordpress-development", "ui-ux-design"],
    icon: "shopping-bag",
    featured: true,
  },
  {
    slug: "magento-development",
    name: "Magento Development",
    shortName: "Magento",
    group: "development",
    legacyUrls: ["/megento-development.php", "/megento-development", "/magento-development.php"],
    tagline: "Enterprise-ready Magento catalogs, extensions, and store optimization.",
    excerpt:
      "Custom storefront theming, catalog structure, payment integrations, and performance tuning for Magento.",
    heroDescription:
      "We support growing and complex online retailers running Magento (Adobe Commerce)—covering storefront customization, integrations, migrations, and speed tuning.",
    problem:
      "Large SKU catalogs and layered extensions slow Magento down quickly when caching, indexing, and theme assets are not properly engineered.",
    deliverables: [
      "Magento theme & responsive storefront build",
      "Attribute, category & multi-store configuration",
      "ERP, CRM, shipping & payment integrations",
      "Caching, indexing & Core Web Vitals optimization",
      "Ongoing maintenance & upgrade planning",
    ],
    process: defaultProcess("Magento storefront"),
    faqs: [
      {
        question: "Can you optimize a slow existing Magento store?",
        answer:
          "Yes. We audit extensions, full-page caching, images, and database queries to pinpoint what is slowing page loads.",
      },
      {
        question: "Should smaller catalogs use Magento or WooCommerce/Shopify?",
        answer:
          "Magento shines for complex B2B/multi-store catalogs. For smaller stores, leaner platforms typically lower hosting and maintenance costs.",
      },
    ],
    relatedSlugs: ["ecommerce-development", "b2b-portal-development", "web-development"],
    icon: "layers",
  },
  {
    slug: "b2c-portal-development",
    name: "B2C Portal Development",
    shortName: "B2C Portals",
    group: "development",
    legacyUrls: ["/b2c-portal-development.php"],
    tagline: "Consumer-facing marketplaces, booking platforms, and service portals.",
    excerpt:
      "Account onboarding, search/filtering, payments, and mobile-first journeys built for everyday users.",
    heroDescription:
      "We build consumer portals that keep browsing, account management, bookings, and transactions fast, clear, and trustworthy across mobile and desktop.",
    problem:
      "Consumer visitors have zero patience for cluttered forms, slow filters, or unclear order status—small UX gaps quickly erode trust and repeat visits.",
    deliverables: [
      "User journey mapping & portal wireframes",
      "Account auth, profile & order/booking dashboards",
      "Fast search, filters & listing templates",
      "Payment, invoice & notification workflows",
      "Admin moderation & reporting dashboard",
    ],
    process: defaultProcess("B2C portal concept"),
    faqs: [
      {
        question: "Can we launch an MVP first and expand later?",
        answer:
          "Yes. We recommend phasing core user flows first so you can validate real usage before building secondary features.",
      },
      {
        question: "Do you handle mobile responsiveness?",
        answer:
          "Yes—consumer portals are designed mobile-first because most B2C traffic originates on phones.",
      },
    ],
    relatedSlugs: ["b2b-portal-development", "ecommerce-development", "app-development"],
    icon: "store",
  },
  {
    slug: "b2b-portal-development",
    name: "B2B Portal Development",
    shortName: "B2B Portals",
    group: "development",
    legacyUrls: ["/b2b-portal-development.php"],
    tagline: "Trade portals, dealer dashboards, RFQ workflows, and tiered pricing.",
    excerpt:
      "Self-service ordering, role-based access, quotes, and catalog tools for business buyers.",
    heroDescription:
      "We engineer B2B portals that streamline distributor inquiries, bulk catalogs, quote approvals, and account-specific workflows while integrating with your team's operations.",
    problem:
      "Managing wholesale quotes, repeat orders, and dealer updates purely over spreadsheets and chat slows sales cycles and introduces errors.",
    deliverables: [
      "Role-based buyer, dealer & admin access",
      "Bulk catalog, MOQ & inquiry/RFQ workflows",
      "Account-specific pricing & order history",
      "Document, invoice & approval tracking",
      "API integration with CRM or inventory systems",
    ],
    process: defaultProcess("B2B workflow"),
    faqs: [
      {
        question: "Can different buyers see different catalogs or rates?",
        answer:
          "Yes. Role-based permissions allow customer groups to view approved products, pricing tiers, and order history.",
      },
      {
        question: "Do you integrate with existing CRM or ERP tools?",
        answer:
          "Yes, when those systems provide APIs or structured import/export pipelines.",
      },
    ],
    relatedSlugs: ["b2c-portal-development", "php-development", "web-development"],
    icon: "building-2",
  },

  // ================= DESIGN (9) =================
  {
    slug: "website-design-package",
    name: "Website Design Package",
    shortName: "Design Packages",
    group: "design",
    legacyUrls: ["/Website-design-package.php", "/website-design-package.php"],
    tagline: "Clear, scoped website packages matched to business stage and goals.",
    excerpt:
      "Transparent deliverables for startups, growing service brands, and established organizations.",
    heroDescription:
      "Structured website design packages that make it easy to plan pages, design scope, timelines, and handover—without hidden surprises or bloated add-ons.",
    problem:
      "Vague agency quotes make it hard to compare what is actually included—from responsive layouts and copy structure to SEO metadata and launch testing.",
    deliverables: [
      "Scoped sitemap & page-count plan",
      "Responsive visual design & component system",
      "Contact/lead form & WhatsApp integration",
      "On-page SEO metadata & mobile QA",
      "Custom quote tailored to your exact scope",
    ],
    process: defaultProcess("website package requirements"),
    faqs: [
      {
        question: "Why don't you list fixed placeholder prices?",
        answer:
          "Every business needs a different mix of pages, custom UI, CMS tools, and integrations. We provide a clear written scope and quote after a quick discovery call.",
      },
      {
        question: "Can we upgrade a package later as we grow?",
        answer:
          "Yes. Our component-driven builds make adding new service pages, blogs, or landing pages straightforward.",
      },
    ],
    relatedSlugs: ["custom-website-design", "responsive-website-design", "static-website-design"],
    icon: "package",
  },
  {
    slug: "brand-logo-design",
    name: "Brand Logo Design",
    shortName: "Brand & Logo",
    group: "design",
    legacyUrls: ["/brand-logo-design.php"],
    tagline: "Distinctive marks and cohesive identity systems built for digital and print.",
    excerpt:
      "Original logo marks, typography pairings, color palettes, and clean usage guidelines.",
    heroDescription:
      "We design memorable, scalable logos and practical brand basics that stay legible everywhere—from a 16px favicon and social avatar to signage and pitch decks.",
    problem:
      "Clip-art logos, inconsistent colors, and low-resolution files blur across web headers and erode credibility before a single word is read.",
    deliverables: [
      "Brand discovery & visual direction moodboard",
      "Original logo concepts & refinement rounds",
      "Light, dark & monochrome logo variations",
      "Typography & accessible color palette sheet",
      "Print & web-ready SVG, PNG, and PDF exports",
    ],
    process: defaultProcess("brand identity"),
    faqs: [
      {
        question: "Do we receive vector source files?",
        answer:
          "Yes. Final deliverables include editable vector formats alongside transparent PNGs sized for web and social profiles.",
      },
      {
        question: "Will the logo work on both dark and light headers?",
        answer:
          "Yes—every identity package includes dark-background and light-background lockups so contrast stays sharp.",
      },
    ],
    relatedSlugs: ["graphic-design", "ui-ux-design", "smo-services"],
    icon: "sparkles",
  },
  {
    slug: "static-website-design",
    name: "Static Website Design",
    shortName: "Static Websites",
    group: "design",
    legacyUrls: ["/static-website-design.php"],
    tagline: "Ultra-fast, low-maintenance sites ideal for focused business profiles.",
    excerpt:
      "Lightweight statically generated pages with crisp typography, strong security, and minimal upkeep.",
    heroDescription:
      "Static websites—now powered by modern frameworks like Next.js—deliver near-instant load times, minimal attack surface, and sharp presentation for service businesses.",
    problem:
      "Not every company needs a heavy database or weekly plugin patching. Over-engineered CMS builds add cost and slowdown without real benefit.",
    deliverables: [
      "Custom visual design for core business pages",
      "Statically generated, fast-loading front end",
      "Lead form, call & WhatsApp action integration",
      "Basic schema, sitemap & meta tag setup",
      "Clean hosting deployment & SSL setup",
    ],
    process: defaultProcess("static site scope"),
    faqs: [
      {
        question: "Are static sites good for SEO?",
        answer:
          "Yes—search engines love clean, pre-rendered HTML and fast Core Web Vitals.",
      },
      {
        question: "Can we still add a blog or CMS later?",
        answer:
          "Yes. Modern static architectures support adding MDX articles or a CMS smoothly whenever you need it.",
      },
    ],
    relatedSlugs: ["responsive-website-design", "dynamic-website-design", "web-development"],
    icon: "layout",
  },
  {
    slug: "responsive-website-design",
    name: "Responsive Website Design",
    shortName: "Responsive Design",
    group: "design",
    legacyUrls: ["/responsive-website-design.php"],
    tagline: "Fluid layouts crafted for 360px phones, tablets, and wide displays.",
    excerpt:
      "Mobile-first grids, legible type scales, and touch-friendly controls tested across real breakpoints.",
    heroDescription:
      "We design and verify interfaces across small phones, tablets, laptops, and large monitors so visitors enjoy a seamless, readable experience on every device.",
    problem:
      "Desktop-only layouts shrink text, break menus, and push CTAs off-screen on mobile—driving away the majority of modern local and ad traffic.",
    deliverables: [
      "Mobile-first wireframes & responsive grids",
      "Touch-friendly navigation & mobile drawers",
      "Fluid typography & optimized responsive images",
      "Cross-breakpoint QA (360px, 768px, 1440px+)",
      "Accessibility & contrast verification",
    ],
    process: defaultProcess("multi-device layout"),
    faqs: [
      {
        question: "Can you make our existing site responsive?",
        answer:
          "Yes—either by refactoring the current front end or rebuilding the templates cleanly around mobile-first layouts.",
      },
      {
        question: "Does responsiveness help Google rankings?",
        answer:
          "Yes. Google evaluates pages mobile-first, so smooth mobile usability and speed directly support search performance.",
      },
    ],
    relatedSlugs: ["custom-website-design", "ui-ux-design", "static-website-design"],
    icon: "monitor-smartphone",
  },
  {
    slug: "dynamic-website-design",
    name: "Dynamic Website Design",
    shortName: "Dynamic Websites",
    group: "design",
    legacyUrls: ["/dynamic-website-design.php"],
    tagline: "Data-driven sites with editable catalogs, blogs, filters, and portals.",
    excerpt:
      "Interactive, easily updatable web experiences built for growing content and product libraries.",
    heroDescription:
      "Dynamic websites give your team control over frequently changing content—service catalogs, case studies, team updates, job listings, and filtered directories.",
    problem:
      "Waiting on developers to publish every portfolio update, article, or catalog item slows down sales and marketing teams.",
    deliverables: [
      "Dynamic templates & filterable listings",
      "Admin/CMS workflow for easy content updates",
      "Search, categorization & structured detail pages",
      "SEO-friendly URLs, sitemaps & metadata",
      "Form & notification automation hooks",
    ],
    process: defaultProcess("dynamic site requirements"),
    faqs: [
      {
        question: "What is the difference between static and dynamic sites?",
        answer:
          "Dynamic sites manage changing records like catalogs, filters, or user accounts through a database or CMS, while static sites serve pre-built pages for maximum simplicity and speed.",
      },
      {
        question: "Will dynamic pages still load fast?",
        answer:
          "Yes—using incremental static generation and smart caching keeps dynamic sites fast for users and crawlers.",
      },
    ],
    relatedSlugs: ["cms-web-development", "web-development", "wordpress-development"],
    icon: "zap",
  },
  {
    slug: "ui-ux-design",
    name: "UI/UX Design",
    shortName: "UI/UX Design",
    group: "design",
    legacyUrls: ["/ui-ux-design.php", "/ui/ux-design.php"],
    tagline: "Interfaces grounded in clear user flows, hierarchy, and visual craft.",
    excerpt:
      "Wireframes, clickable prototypes, design systems, and high-contrast interface screens.",
    heroDescription:
      "We turn complex products and service offerings into intuitive, uncluttered web and mobile interfaces—reducing friction from first click to completed inquiry.",
    problem:
      "Confusing navigation, cramped typography, and competing buttons force users to think too hard, lowering conversion rates regardless of how much traffic you buy.",
    deliverables: [
      "User flows, sitemap & low-fidelity wireframes",
      "Interactive clickable prototypes for review",
      "Design system tokens (type, color, spacing, states)",
      "Responsive web & mobile UI screen specs",
      "Developer-ready component handover",
    ],
    process: defaultProcess("product experience"),
    faqs: [
      {
        question: "Can we test designs before development starts?",
        answer:
          "Yes. Reviewing wireframes and interactive screens first prevents expensive rework during engineering.",
      },
      {
        question: "Do you follow accessibility contrast standards?",
        answer:
          "Yes—we design around clear type scales, keyboard focus states, and WCAG AA contrast ratios.",
      },
    ],
    relatedSlugs: ["custom-website-design", "landing-page-design", "app-development"],
    icon: "pen-tool",
    featured: true,
  },
  {
    slug: "landing-page-design",
    name: "Landing Page Design",
    shortName: "Landing Pages",
    group: "design",
    legacyUrls: ["/landing-page-design.php"],
    tagline: "Focused campaign pages engineered to turn ad clicks into inquiries.",
    excerpt:
      "Single-goal page layouts pairing clear headlines, social proof, FAQ, and fast lead capture.",
    heroDescription:
      "Purpose-built landing pages for Google Ads, Meta campaigns, and product launches—crafted to match search intent and make contacting your team effortless.",
    problem:
      "Sending paid ad clicks to a busy homepage dilutes attention across dozens of links and drags down conversion rates.",
    deliverables: [
      "Conversion-focused page outline & copy structure",
      "Custom hero, proof, benefits & FAQ layout",
      "Validated lead form, call & WhatsApp CTAs",
      "Fast mobile loading & conversion-event hooks",
      "Variant-ready layout for future A/B tests",
    ],
    process: defaultProcess("campaign offer"),
    faqs: [
      {
        question: "Should each ad campaign have its own landing page?",
        answer:
          "For distinct high-intent services, yes—matching the headline and proof directly to the ad query lifts relevance and conversions.",
      },
      {
        question: "Do you deliver code or design files?",
        answer:
          "We can deliver either design mockups or complete, deployed production pages wired directly to your email/CRM.",
      },
    ],
    relatedSlugs: ["google-ads-management", "ppc-services", "performance-marketing"],
    icon: "rocket",
  },
  {
    slug: "graphic-design",
    name: "Graphic Design",
    shortName: "Graphic Design",
    group: "design",
    legacyUrls: ["/graphic-design.php"],
    tagline: "Cohesive marketing visuals for social, ads, decks, and brand collateral.",
    excerpt:
      "Sharp ad creatives, social carousels, brochures, and presentation assets aligned with your brand.",
    heroDescription:
      "We produce clean, on-brand visual assets that strengthen every customer touchpoint—from paid social creatives to downloadable PDFs and sales decks.",
    problem:
      "Mismatched fonts, cluttered flyers, and recycled stock templates dilute brand recognition and weaken campaign click-through rates.",
    deliverables: [
      "Social media post & carousel template sets",
      "Performance ad creative variations",
      "Brochures, one-pagers & pitch deck slides",
      "Banner, thumbnail & event collateral",
      "Organized print and digital export packages",
    ],
    process: defaultProcess("visual collateral"),
    faqs: [
      {
        question: "Do you support ongoing monthly creative needs?",
        answer:
          "Yes—many clients pair Graphic Design with SMM or Performance Marketing for steady campaign creative refreshes.",
      },
      {
        question: "Will creatives match our existing brand guidelines?",
        answer:
          "Yes. We work directly within your color palette, typography, and logo rules—or help refine them if needed.",
      },
    ],
    relatedSlugs: ["brand-logo-design", "smm-services", "smo-services"],
    icon: "palette",
  },
  {
    slug: "custom-website-design",
    name: "Custom Website Design",
    shortName: "Custom Websites",
    group: "design",
    legacyUrls: ["/custom-website-design.php"],
    tagline: "Original, brand-specific websites designed from a blank canvas.",
    excerpt:
      "Tailored visual identity, layout rhythm, and interactive polish—zero cookie-cutter templates.",
    heroDescription:
      "When your brand has outgrown generic templates, we design and build bespoke websites shaped specifically around your positioning, audience, and conversion goals.",
    problem:
      "Cookie-cutter templates make competitors look interchangeable and limit how clearly you can explain complex services or real case studies.",
    deliverables: [
      "Brand & competitor visual positioning study",
      "Bespoke page concepts & motion direction",
      "Custom responsive component architecture",
      "Accessible, performance-tuned build",
      "SEO setup, redirects & post-launch QA",
    ],
    process: defaultProcess("custom website vision"),
    faqs: [
      {
        question: "Do you reuse pre-bought HTML templates?",
        answer:
          "No. Custom projects are designed and coded from scratch around your brand colors, content, and real imagery.",
      },
      {
        question: "Can you migrate our existing URLs without losing SEO?",
        answer:
          "Yes. We crawl legacy URLs and map permanent redirects so search equity and bookmarks transition cleanly.",
      },
    ],
    relatedSlugs: ["ui-ux-design", "web-development", "brand-logo-design"],
    icon: "frame",
    featured: true,
  },
];

export const SERVICES_BY_SLUG: Record<string, ServiceItem> = Object.fromEntries(
  SERVICES.map((s) => [s.slug, s])
);

export function getServicesByGroup(group: ServiceGroup) {
  return SERVICES.filter((s) => s.group === group);
}

export function getRelatedServices(service: ServiceItem) {
  return service.relatedSlugs
    .map((slug) => SERVICES_BY_SLUG[slug])
    .filter((s): s is ServiceItem => Boolean(s));
}
