export type ServiceGroup =
  | "marketing"
  | "development"
  | "design"
  | "crm"
  | "marketplace";

export type ServiceIconName =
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
  | "frame"
  | "workflow"
  | "settings"
  | "utensils"
  | "flame"
  | "clock"
  | "shopping-cart"
  | "shirt"
  | "tag"
  | "package-check"
  | "badge-check"
  | "landmark"
  | "file-check-2"
  | "briefcase";

export const SERVICE_ICON_NAMES: ServiceIconName[] = [
  "megaphone",
  "file-text",
  "search",
  "mouse-pointer-click",
  "share-2",
  "users",
  "target",
  "shield-check",
  "trending-up",
  "code-2",
  "smartphone",
  "globe",
  "terminal",
  "database",
  "shopping-bag",
  "layers",
  "store",
  "building-2",
  "package",
  "sparkles",
  "layout",
  "monitor-smartphone",
  "zap",
  "pen-tool",
  "rocket",
  "palette",
  "frame",
  "workflow",
  "settings",
  "utensils",
  "flame",
  "clock",
  "shopping-cart",
  "shirt",
  "tag",
  "package-check",
  "badge-check",
  "landmark",
  "file-check-2",
  "briefcase",
];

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
  icon: ServiceIconName;
  featured?: boolean;
  seoTitle?: string;
  seoDescription?: string;
  seoKeywords?: string[];
  overview?: string;
}

export const SERVICE_GROUP_ORDER: ServiceGroup[] = [
  "marketing",
  "development",
  "design",
  "crm",
  "marketplace",
];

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
    label: "App & Web Development",
    shortLabel: "Development",
    description:
      "Mobile apps, WordPress, PHP, CMS websites, e-commerce stores, Magento, and B2B/B2C portals built around business workflows.",
    accent: "violet",
  },
  design: {
    id: "design",
    label: "Website Design Package",
    shortLabel: "Design",
    description:
      "Clear visual identities, responsive web layouts, landing pages, and product interfaces designed to turn visitors into leads.",
    accent: "indigo",
  },
  crm: {
    id: "crm",
    label: "CRM Development",
    shortLabel: "CRM",
    description:
      "Lead tracking, sales pipelines, follow-up automation, and custom CRM software tailored around how your team closes deals.",
    accent: "violet",
  },
  marketplace: {
    id: "marketplace",
    label: "Marketplace & Tender Management",
    shortLabel: "Marketplaces & Tenders",
    description:
      "End-to-end onboarding, catalog optimization, ads, and account growth across food delivery, quick-commerce, e-commerce marketplaces, and Government/GeM tenders.",
    accent: "orange",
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
    name: "Performance Marketing Services",
    shortName: "Performance Marketing",
    group: "marketing",
    legacyUrls: ["/performance-marketing-services.php"],
    tagline: "Full-funnel paid acquisition tied to conversion data and lead quality.",
    excerpt:
      "Iterative testing across ads, audiences, creatives, and landing pages to improve acquisition efficiency.",
    heroDescription:
      "Performance marketing services combining paid media, landing page optimization, and conversion tracking in a disciplined testing loop so every budget decision is backed by real data.",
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
    seoTitle: "Performance Marketing Services in Noida & India",
    seoDescription:
      "Data-backed performance marketing services covering Google Ads, Meta Ads, conversion tracking, landing page testing, and CPL optimization.",
    seoKeywords: ["performance marketing services", "ROI marketing agency Noida", "paid acquisition India"],
  },

  // ================= DEVELOPMENT (8) =================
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
    relatedSlugs: ["ui-ux-design", "custom-crm-development", "b2c-portal-development"],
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
    relatedSlugs: ["custom-crm-development", "b2b-portal-development", "cms-web-development"],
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
    relatedSlugs: ["wordpress-development", "crm-development", "content-marketing"],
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
    relatedSlugs: ["ecommerce-development", "b2b-portal-development", "amazon-seller-account-management"],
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
    relatedSlugs: ["b2c-portal-development", "php-development", "crm-development"],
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
    relatedSlugs: ["responsive-website-design", "dynamic-website-design", "seo-services"],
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
    relatedSlugs: ["cms-web-development", "custom-crm-development", "wordpress-development"],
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
    relatedSlugs: ["ui-ux-design", "ecommerce-development", "brand-logo-design"],
    icon: "frame",
    featured: true,
  },

  // ================= CRM DEVELOPMENT (2) =================
  {
    slug: "crm-development",
    name: "CRM Development",
    shortName: "CRM Development",
    group: "crm",
    legacyUrls: ["/crm-developement", "/crm-development.php"],
    tagline: "Centralize leads, follow-ups, sales pipelines, and customer history in one platform.",
    excerpt:
      "Streamlined CRM implementation and development to eliminate missed inquiries and spreadsheet chaos.",
    heroDescription:
      "We design, build, and deploy CRM systems that capture every inquiry from your website, calls, WhatsApp, and ad campaigns—giving your sales team clear stages, reminders, and reporting.",
    overview:
      "Growing teams lose high-intent inquiries when leads sit scattered across WhatsApp chats, email threads, and disconnected Excel sheets. Our CRM development services bring lead capture, assignment rules, status tracking, quotation follow-ups, and team performance visibility into a single, easy-to-use workspace.",
    problem:
      "Missed callbacks, untracked sales stages, and zero follow-up reminders quietly leak revenue from marketing budgets you have already paid for.",
    deliverables: [
      "Sales pipeline, lead stage & user-role mapping",
      "Lead capture integration from web forms, ads & WhatsApp",
      "Automated follow-up tasks, reminders & email/SMS alerts",
      "Contact history, notes, attachments & quote tracking",
      "Management dashboards, export reports & team onboarding",
    ],
    process: defaultProcess("CRM workflow"),
    faqs: [
      {
        question: "Can the CRM automatically capture leads from Google Ads and our website?",
        answer:
          "Yes. We connect website forms, landing pages, Meta Lead Ads, Google lead extensions, and WhatsApp inquiries directly into your CRM pipeline so nothing is copied manually.",
      },
      {
        question: "Can different sales reps have restricted visibility?",
        answer:
          "Yes. Role-based permissions ensure admins see complete analytics and team activity while executives view their assigned leads and daily tasks.",
      },
      {
        question: "Do you provide training after launch?",
        answer:
          "Every CRM engagement includes practical walkthrough documentation and live onboarding so your team adopts it quickly.",
      },
    ],
    relatedSlugs: ["custom-crm-development", "php-development", "b2b-portal-development"],
    icon: "database",
    featured: true,
    seoTitle: "CRM Development Services in Noida & Delhi NCR",
    seoDescription:
      "CRM development services for Indian businesses—centralize leads, automate follow-ups, track sales pipelines, and integrate website, WhatsApp, and ad inquiries.",
    seoKeywords: [
      "CRM development services",
      "CRM development company Noida",
      "sales pipeline CRM software India",
      "lead management CRM",
    ],
  },
  {
    slug: "custom-crm-development",
    name: "Custom CRM Development",
    shortName: "Custom CRM",
    group: "crm",
    legacyUrls: ["/custom-crm-developement", "/custom-crm-development.php"],
    tagline: "Bespoke CRM software engineered around your exact sales, operations, and billing flow.",
    excerpt:
      "Purpose-built web and mobile CRM platforms without recurring per-seat SaaS fees or rigid module limits.",
    heroDescription:
      "When off-the-shelf CRMs force awkward workarounds or expensive per-user licensing, our custom CRM development team builds tailored software matching your exact workflows, approvals, and integrations.",
    overview:
      "Every industry runs differently—real estate brokers track site visits, agencies track retainers and briefs, manufacturers track dealer inquiries, and service teams track AMC renewals. We architect custom CRM systems with your exact fields, approval chains, multi-branch permissions, invoice exports, and API integrations so you own the software outright.",
    problem:
      "Generic SaaS CRMs charge steeply per seat while burying the exact reports, approval steps, and regional integrations your team actually uses daily.",
    deliverables: [
      "Business process discovery & database schema blueprint",
      "Custom UI/UX for desktop sales teams & mobile field reps",
      "Multi-branch roles, audit logs & automated workflow triggers",
      "API integrations (WhatsApp Business, payment gateways, ERP, accounting)",
      "Deployment, source-code handover & ongoing support options",
    ],
    process: defaultProcess("custom CRM architecture"),
    faqs: [
      {
        question: "How is custom CRM development different from buying a SaaS subscription?",
        answer:
          "You avoid escalating per-user monthly license fees and get modules, reports, and automations tailored precisely to your operations—with full data ownership.",
      },
      {
        question: "Can we migrate existing Excel or legacy CRM data?",
        answer:
          "Yes. We clean, map, and import historical contacts, deals, and notes while verifying duplicates before go-live.",
      },
      {
        question: "Can custom CRM include field-agent mobile access?",
        answer:
          "Yes. We deliver mobile-responsive web dashboards and can pair them with dedicated Android/iOS companion apps where required.",
      },
    ],
    relatedSlugs: ["crm-development", "app-development", "b2b-portal-development"],
    icon: "workflow",
    featured: true,
    seoTitle: "Custom CRM Development Company in Noida, India",
    seoDescription:
      "Tailored custom CRM development services with multi-role pipelines, WhatsApp & ERP integrations, custom reports, and zero per-seat SaaS lock-in.",
    seoKeywords: [
      "custom CRM development",
      "bespoke CRM software India",
      "custom CRM development Noida",
      "enterprise CRM solution",
    ],
  },

  // ================= MARKETPLACE & TENDER MANAGEMENT (12) =================
  {
    slug: "swiggy-restaurant-account-management",
    name: "Swiggy Restaurant Account Management",
    shortName: "Swiggy Management",
    group: "marketplace",
    legacyUrls: [],
    tagline: "Optimize menu conversion, ratings, ads, and order volume on Swiggy.",
    excerpt:
      "Full-service Swiggy partner account management covering onboarding, menu engineering, offers, and visibility ads.",
    heroDescription:
      "Grow repeat and first-time food orders with dedicated Swiggy restaurant account management—from FSSAI onboarding and high-converting menu design to CPC ad bidding and payout reconciliation.",
    overview:
      "Ranking inside Swiggy depends on more than uploading a PDF menu. Item naming, combo pricing, dish photography, prep-time discipline, discount margins, and targeted ad placement all drive click-to-order conversion. We manage your Swiggy Partner dashboard end-to-end so your kitchen focuses on food quality while orders scale profitably.",
    problem:
      "Poorly structured menus, unmonitored ad spend, aggressive blanket discounts, and stock-out penalties erode both visibility and restaurant profit margins on Swiggy.",
    deliverables: [
      "Restaurant onboarding, FSSAI & GST compliance documentation support",
      "SEO-rich menu engineering, descriptions, combos & dish categorization",
      "Discount, coupon & margin-safe promotional calendar planning",
      "Swiggy CPC / banner ad campaign setup & ROAS tracking",
      "Rating improvement plan, review response & weekly payout audit",
    ],
    process: defaultProcess("Swiggy restaurant account"),
    faqs: [
      {
        question: "Do you handle new Swiggy restaurant onboarding as well as existing accounts?",
        answer:
          "Yes. We help new outlets go live smoothly and audit underperforming existing kitchens to recover impressions, conversion, and order volume.",
      },
      {
        question: "How do you protect profit margins while running discounts?",
        answer:
          "We calculate dish-level margins before recommending combos, minimum-cart offers, or ad bids so order growth does not wipe out profitability.",
      },
    ],
    relatedSlugs: ["zomato-restaurant-account-management", "zepto-account-management", "performance-marketing"],
    icon: "utensils",
    featured: true,
    seoTitle: "Swiggy Restaurant Account Management Services in India",
    seoDescription:
      "Professional Swiggy restaurant account management—onboarding, menu optimization, Swiggy Ads, combo pricing, review management, and payout audits.",
    seoKeywords: [
      "Swiggy restaurant account management",
      "Swiggy onboarding services",
      "Swiggy ads management agency",
      "cloud kitchen growth India",
    ],
  },
  {
    slug: "zomato-restaurant-account-management",
    name: "Zomato Restaurant Account Management",
    shortName: "Zomato Management",
    group: "marketplace",
    legacyUrls: [],
    tagline: "Scale impressions, menu-to-order conversion, and profitability on Zomato.",
    excerpt:
      "End-to-end Zomato merchant account management covering onboarding, menu SEO, Hyperpure coordination, ads, and ratings.",
    heroDescription:
      "Turn casual browsers into loyal repeat diners with structured Zomato restaurant account management—optimizing menus, photos, ad campaigns, offers, and customer feedback loops.",
    overview:
      "On Zomato, tiny improvements in menu hierarchy, dish descriptions, add-ons, and average order value dramatically lift monthly revenue. Our marketplace specialists manage daily menu health, item availability checks, festive campaign calendars, Zomato Dining/Delivery promotions, and weekly business analytics.",
    problem:
      "High ad bills with weak menu-to-cart conversion, delayed complaint resolutions, and mismatched packaging/pricing keep outlets buried beneath local competitors.",
    deliverables: [
      "Zomato merchant onboarding & listing verification support",
      "High-converting menu layout, tags, add-ons & upsell combos",
      "Zomato Ads bidding, day-parting & locality targeting",
      "Promotional offer structuring & average-order-value optimization",
      "Customer review tracking, rating recovery & reconciliation reports",
    ],
    process: defaultProcess("Zomato restaurant account"),
    faqs: [
      {
        question: "Can you manage both Swiggy and Zomato together for multiple outlets?",
        answer:
          "Yes. We support single restaurants, cloud kitchens, and multi-city brands across both Swiggy and Zomato under unified weekly reporting.",
      },
      {
        question: "How quickly can menu changes reflect on order performance?",
        answer:
          "Visibility and add-on uptake typically show measurable movement within the first few weeks once menu structure, imagery, and ad targeting stabilize.",
      },
    ],
    relatedSlugs: ["swiggy-restaurant-account-management", "zepto-account-management", "graphic-design"],
    icon: "flame",
    featured: true,
    seoTitle: "Zomato Restaurant Account Management Services in India",
    seoDescription:
      "Grow Zomato orders profitably with onboarding, menu optimization, Zomato Ads, combo strategies, review management, and weekly payout reconciliation.",
    seoKeywords: [
      "Zomato restaurant account management",
      "Zomato onboarding agency",
      "Zomato ads management",
      "restaurant aggregator management India",
    ],
  },
  {
    slug: "zepto-account-management",
    name: "Zepto Account Management",
    shortName: "Zepto Management",
    group: "marketplace",
    legacyUrls: [],
    tagline: "Win shelf visibility and fast repeat velocity across Zepto dark stores.",
    excerpt:
      "Quick-commerce account management for D2C and FMCG brands launching and scaling on Zepto.",
    heroDescription:
      "Navigate Zepto onboarding, dark-store replenishment, keyword-rich cataloging, promotional slots, and performance advertising with dedicated quick-commerce account management.",
    overview:
      "Quick-commerce moves in minutes—out-of-stock SKUs, poor thumbnail clarity, or missed replenishment POs immediately hand your shelf space to rival brands. We help FMCG, personal care, snacking, and lifestyle brands manage Zepto Brand Portal listings, dark-store fill rates, search ads, and category growth plans.",
    problem:
      "Launching on Zepto without disciplined fill-rate monitoring, high-impact hero images, and SKU-level ad controls causes rapid stockouts and stalled velocity.",
    deliverables: [
      "Zepto brand onboarding, documentation & SKU approval coordination",
      "Search-optimized titles, pack-size attributes & conversion-ready image briefs",
      "Dark-store inventory monitoring, PO tracking & fill-rate alerts",
      "Zepto search, category & display ad campaign management",
      "Pricing parity checks, promo calendars & monthly sell-through reports",
    ],
    process: defaultProcess("Zepto quick-commerce account"),
    faqs: [
      {
        question: "Which brands benefit most from Zepto account management?",
        answer:
          "FMCG, packaged food & beverages, personal care, baby care, home essentials, electronics accessories, and impulse D2C brands seeking high-frequency urban demand.",
      },
      {
        question: "Do you track dark-store stockouts and PO timelines?",
        answer:
          "Yes. Monitoring fill rates and replenishment schedules is core to protecting ranking and avoiding wasted ad spend on out-of-stock SKUs.",
      },
    ],
    relatedSlugs: [
      "amazon-minutes-now-account-management",
      "flipkart-minutes-account-management",
      "amazon-seller-account-management",
    ],
    icon: "zap",
    seoTitle: "Zepto Account Management Services | Quick-Commerce Agency",
    seoDescription:
      "Dedicated Zepto seller and brand account management—onboarding, SKU cataloging, dark-store fill-rate tracking, Zepto ads, and quick-commerce growth.",
    seoKeywords: [
      "Zepto account management",
      "Zepto seller onboarding",
      "quick commerce agency India",
      "Zepto ads management",
    ],
  },
  {
    slug: "amazon-minutes-now-account-management",
    name: "Amazon Minutes / Amazon Now Account Management",
    shortName: "Amazon Minutes / Now",
    group: "marketplace",
    legacyUrls: [],
    tagline: "Capture ultra-fast local demand on Amazon Minutes / Amazon Now.",
    excerpt:
      "Dedicated onboarding, catalog structuring, local-fulfillment readiness, and growth ads for Amazon's quick-commerce channel.",
    heroDescription:
      "Prepare your brand for instant-delivery shoppers with Amazon Minutes / Amazon Now account management—covering eligibility, SKU prioritization, hyperlocal inventory sync, and Sponsored visibility.",
    overview:
      "Ultra-fast delivery channels reward tight assortment selection, competitive pack pricing, crisp product thumbnails, and reliable fulfillment availability. We manage the operational details between your main Amazon catalog and Amazon Minutes / Amazon Now so top-moving SKUs stay discoverable, stocked, and converting.",
    problem:
      "Slow catalog updates, misaligned local pricing, and unoptimized hero titles prevent everyday essentials and fast-moving SKUs from winning hyperlocal Amazon placements.",
    deliverables: [
      "Amazon Minutes / Amazon Now onboarding & catalog readiness review",
      "Fast-mover SKU selection, title SEO & thumbnail optimization",
      "Hyperlocal pricing, pack-variant & availability checks",
      "Sponsored search visibility & promotional event coordination",
      "Sales velocity, return trend & payout reconciliation summaries",
    ],
    process: defaultProcess("Amazon Minutes / Amazon Now channel"),
    faqs: [
      {
        question: "Can you manage our regular Amazon Seller account alongside Amazon Now?",
        answer:
          "Yes. Managing both together keeps pricing, branding, A+ content, and inventory aligned across standard and instant-delivery orders.",
      },
      {
        question: "How do you decide which SKUs to list for instant delivery?",
        answer:
          "We analyze repeat frequency, order weight, margin structure, and local search velocity to prioritize the strongest rapid-delivery assortment.",
      },
    ],
    relatedSlugs: [
      "amazon-seller-account-management",
      "flipkart-minutes-account-management",
      "zepto-account-management",
    ],
    icon: "clock",
    seoTitle: "Amazon Minutes / Amazon Now Account Management Services",
    seoDescription:
      "Scale instant-delivery sales with Amazon Minutes / Amazon Now account management—catalog setup, SKU selection, hyperlocal inventory, and ad optimization.",
    seoKeywords: [
      "Amazon Minutes account management",
      "Amazon Now account management",
      "Amazon quick commerce services India",
    ],
  },
  {
    slug: "flipkart-minutes-account-management",
    name: "Flipkart Minutes Account Management",
    shortName: "Flipkart Minutes",
    group: "marketplace",
    legacyUrls: [],
    tagline: "Accelerate hyperlocal conversions and catalog health on Flipkart Minutes.",
    excerpt:
      "End-to-end Flipkart Minutes brand operations covering onboarding, rapid-delivery cataloging, stock monitoring, and ad growth.",
    heroDescription:
      "Build consistent quick-commerce velocity with Flipkart Minutes account management—aligning your high-demand SKUs, pricing, inventory alerts, and promotional participation.",
    overview:
      "Winning in Flipkart Minutes requires disciplined execution across listing clarity, competitive discounting, rapid fulfillment stock, and campaign timing during peak demand windows. Our team handles day-to-day dashboard hygiene, catalog fixes, advertising, and weekly performance reviews.",
    problem:
      "Brands lose quick-commerce momentum when listings stay incomplete, pricing drifts out of market bands, or key SKUs miss peak weekend replenishment.",
    deliverables: [
      "Flipkart Minutes onboarding & seller eligibility coordination",
      "Catalog SEO, attribute hygiene & rapid-scan product visuals",
      "Inventory fill-rate tracking & replenishment planning",
      "Sponsored placement, flash deal & festive event management",
      "Weekly KPI review covering GMV, conversion & return rates",
    ],
    process: defaultProcess("Flipkart Minutes channel"),
    faqs: [
      {
        question: "Do we need an existing Flipkart seller account first?",
        answer:
          "In most cases existing Flipkart performance accelerates onboarding, though we guide both established sellers and new D2C brands through required documentation.",
      },
      {
        question: "Will you handle Flipkart seller tickets and listing suppressions?",
        answer:
          "Yes. Resolving suppressed listings, catalog mismatches, and support tickets is part of our ongoing account management scope.",
      },
    ],
    relatedSlugs: [
      "flipkart-seller-account-management",
      "zepto-account-management",
      "amazon-minutes-now-account-management",
    ],
    icon: "shopping-cart",
    seoTitle: "Flipkart Minutes Account Management Services in India",
    seoDescription:
      "Grow fast-delivery orders with Flipkart Minutes account management—catalog SEO, stock fill-rate monitoring, promotions, ads, and ticket resolution.",
    seoKeywords: [
      "Flipkart Minutes account management",
      "Flipkart quick commerce agency",
      "Flipkart Minutes onboarding India",
    ],
  },
  {
    slug: "nykaa-seller-account-management",
    name: "Nykaa Seller Account Management",
    shortName: "Nykaa Management",
    group: "marketplace",
    legacyUrls: [],
    tagline: "Elevate beauty, skincare, and wellness brands across Nykaa.",
    excerpt:
      "Specialized Nykaa brand and seller management—onboarding, brand-store design, ingredient-rich cataloging, and sale-event execution.",
    heroDescription:
      "Stand out in India's leading beauty marketplace with Nykaa seller account management covering onboarding, compliance checks, rich product storytelling, brand-store curation, and Nykaa sale campaigns.",
    overview:
      "Beauty and personal-care shoppers compare ingredients, skin types, shades, routine steps, and verified reviews before adding to bag. We craft polished Nykaa product pages, A+ visual briefs, shade/variant mapping, Pink Sale participation plans, and targeted ad campaigns tailored to beauty buyer intent.",
    problem:
      "Incomplete ingredient details, mismatched shade swatches, and unplanned festive discounts weaken trust and leave beauty brands invisible during Nykaa's peak sale events.",
    deliverables: [
      "Nykaa seller/brand onboarding & product compliance checklist support",
      "SEO-friendly titles, ingredient highlights, usage guides & variant mapping",
      "Brand store layout planning & conversion-focused creative briefs",
      "Pink Friday / seasonal sale planning & sponsored visibility setup",
      "Inventory monitoring, review insights & return-reason analysis",
    ],
    process: defaultProcess("Nykaa seller account"),
    faqs: [
      {
        question: "Do you help with beauty & personal care cataloging rules on Nykaa?",
        answer:
          "Yes. We structure titles, claims, HSN codes, shelf-life fields, shade swatches, and ingredient lists carefully to reduce rejection delays.",
      },
      {
        question: "Can you prepare our brand for major Nykaa sale events?",
        answer:
          "Yes. We plan stock buildup, hero bundles, promo pricing, and ad budgets well ahead of major campaign calendars.",
      },
    ],
    relatedSlugs: ["myntra-seller-account-management", "amazon-seller-account-management", "graphic-design"],
    icon: "sparkles",
    seoTitle: "Nykaa Seller Account Management Services for Beauty Brands",
    seoDescription:
      "Dedicated Nykaa seller account management for skincare, cosmetics, and wellness brands—onboarding, cataloging, shade mapping, sale planning, and ads.",
    seoKeywords: [
      "Nykaa seller account management",
      "Nykaa brand onboarding services",
      "beauty marketplace management India",
    ],
  },
  {
    slug: "myntra-seller-account-management",
    name: "Myntra Seller Account Management",
    shortName: "Myntra Management",
    group: "marketplace",
    legacyUrls: [],
    tagline: "Optimize fashion cataloging, PLA ads, size charts, and EORS growth on Myntra.",
    excerpt:
      "Dedicated Myntra partner account management for apparel, footwear, and lifestyle brands scaling sales while cutting returns.",
    heroDescription:
      "Grow fashion revenue sustainably with Myntra seller account management—handling style onboarding, accurate size charts, Myntra PLA advertising, End of Reason Sale prep, and return-rate reduction.",
    overview:
      "Fashion marketplaces punish poor fit descriptions and sloppy tagging with steep return penalties. We structure clean Myntra style sheets, fabric/care metadata, visual sequencing, PLA bids, and seasonal discounting around sell-through and net margin after returns.",
    problem:
      "High size-mismatch returns, rejected catalog uploads, and broad ad targeting drain apparel profitability fast on Myntra.",
    deliverables: [
      "Myntra partner onboarding, brand authorization & style upload management",
      "Attribute-complete fashion cataloging, fabric tags & accurate size charts",
      "Myntra PLA & visibility campaign management with style-level ROI tracking",
      "EORS / festive pricing strategy, hero collections & stock replenishment",
      "Return-reason diagnostics, quality alerts & settlement reconciliation",
    ],
    process: defaultProcess("Myntra seller account"),
    faqs: [
      {
        question: "How do you help lower return rates on Myntra?",
        answer:
          "We audit size-chart accuracy, fit descriptors, fabric transparency, and customer return comments so top-returning styles are corrected quickly.",
      },
      {
        question: "Do you handle brand approval and style-sheet rejections?",
        answer:
          "Yes. We coordinate attribute corrections and compliance paperwork to get seasonal collections live faster.",
      },
    ],
    relatedSlugs: ["nykaa-seller-account-management", "meesho-account-management", "flipkart-seller-account-management"],
    icon: "shirt",
    seoTitle: "Myntra Seller Account Management Services in India",
    seoDescription:
      "Scale fashion & lifestyle brands with Myntra seller account management—onboarding, style cataloging, Myntra PLA ads, EORS prep, and return reduction.",
    seoKeywords: [
      "Myntra seller account management",
      "Myntra PLA ads agency",
      "Myntra onboarding services India",
    ],
  },
  {
    slug: "meesho-account-management",
    name: "Meesho Account Management",
    shortName: "Meesho Management",
    group: "marketplace",
    legacyUrls: [],
    tagline: "Build high-volume, margin-positive supplier sales on Meesho.",
    excerpt:
      "Complete Meesho supplier account management covering catalog uploads, pricing tiers, Meesho Ads, and claim recovery.",
    heroDescription:
      "Reach value-focused shoppers across Tier 2, Tier 3, and metro India with structured Meesho account management—handling catalog quality checks, Smart Pricing, Meesho Ads, RTO control, and payment reconciliation.",
    overview:
      "Success on Meesho comes from competitive landing prices, fast catalog approvals, disciplined shipping SLA scores, and careful control over RTO (return-to-origin) losses. We manage your Supplier Panel daily so your best SKUs stay visible and profitable at volume.",
    problem:
      "Uncontrolled RTO returns, wrong shipping-weight slabs, duplicate catalog blocks, and unmonitored ad spend quietly eat away supplier margins on Meesho.",
    deliverables: [
      "Meesho supplier registration, GST setup & catalog bulk uploads",
      "Keyword-optimized titles, combo packs & competitive pricing benchmarks",
      "Meesho Ads setup, CPC optimization & hero-SKU budget allocation",
      "Shipping-slab verification, RTO/return claim filing & dispute tracking",
      "Account health monitoring, SLA maintenance & weekly payout reports",
    ],
    process: defaultProcess("Meesho supplier account"),
    faqs: [
      {
        question: "Do you handle Meesho wrong-return and payment claim tickets?",
        answer:
          "Yes. Tracking damaged/wrong-return claims, weight discrepancies, and missing settlements protects real cash flow.",
      },
      {
        question: "Can Meesho work well for small and medium manufacturers?",
        answer:
          "Yes. With sharp combo pricing and low-return packaging, manufacturers and resellers can build strong pan-India order volume.",
      },
    ],
    relatedSlugs: ["flipkart-seller-account-management", "amazon-seller-account-management", "myntra-seller-account-management"],
    icon: "tag",
    seoTitle: "Meesho Account Management Services | Supplier Growth Agency",
    seoDescription:
      "Expert Meesho supplier account management—catalog uploads, pricing optimization, Meesho Ads, RTO reduction, claim filing, and payout reconciliation.",
    seoKeywords: [
      "Meesho account management",
      "Meesho supplier management services",
      "Meesho ads management India",
    ],
  },
  {
    slug: "flipkart-seller-account-management",
    name: "Flipkart Seller Account Management",
    shortName: "Flipkart Management",
    group: "marketplace",
    legacyUrls: [],
    tagline: "Scale rankings, F-Assured readiness, and ad ROI across Flipkart.",
    excerpt:
      "Full-stack Flipkart seller management—listing SEO, PLA/PCA ads, Big Billion Days planning, SPF claims, and account health.",
    heroDescription:
      "Drive steady orders and cleaner margins with Flipkart seller account management covering brand approval, listing optimization, Flipkart Ads, F-Assured/inventory planning, SPF claim recovery, and health monitoring.",
    overview:
      "Flipkart's algorithm rewards fast dispatch, crisp catalog attributes, smart pricing, and consistent conversion velocity. Our account managers handle daily Seller Hub operations—fixing suppressed listings, running profitable PLA campaigns, preparing festive sale stocks, and tracking every settlement deduction.",
    problem:
      "Delayed dispatches, neglected Seller Protection Fund (SPF) claims, weak keyword attributes, and unfocused ad spend stall rankings across competitive Flipkart categories.",
    deliverables: [
      "Flipkart seller onboarding, brand registry & listing/variation creation",
      "Search-indexed titles, bullet specs, HSN & rich catalog optimization",
      "Flipkart Ads (PLA/PCA) setup, bid adjustments & ACOS tracking",
      "Big Billion Days / event planning, deals & stock replenishment alerts",
      "SPF claim filing, ticket resolution & settlement reconciliation",
    ],
    process: defaultProcess("Flipkart seller account"),
    faqs: [
      {
        question: "Do you handle Seller Protection Fund (SPF) claims and account suspensions?",
        answer:
          "Yes. We prepare supporting documentation for SPF claims, policy disputes, and account health recovery tickets.",
      },
      {
        question: "Can you optimize existing Flipkart listings without losing reviews?",
        answer:
          "Yes. We refine titles, attributes, bullet points, and imagery on live FSNs carefully while preserving review history and ranking equity.",
      },
    ],
    relatedSlugs: ["amazon-seller-account-management", "flipkart-minutes-account-management", "meesho-account-management"],
    icon: "package-check",
    featured: true,
    seoTitle: "Flipkart Seller Account Management Services in India",
    seoDescription:
      "End-to-end Flipkart seller account management—onboarding, listing SEO, Flipkart Ads, SPF claims, Big Billion Days prep, and payout reconciliation.",
    seoKeywords: [
      "Flipkart seller account management",
      "Flipkart account manager India",
      "Flipkart ads management services",
    ],
  },
  {
    slug: "amazon-seller-account-management",
    name: "Amazon Seller Account Management",
    shortName: "Amazon Management",
    group: "marketplace",
    legacyUrls: [],
    tagline: "Build profitable Buy Box share, A+ storefronts, and PPC growth on Amazon.",
    excerpt:
      "Complete Amazon India seller central management—SEO listings, A+ Content, Brand Store, FBA planning, Sponsored Ads, and reconciliation.",
    heroDescription:
      "Turn Amazon.in into a dependable revenue engine with end-to-end Amazon seller account management covering onboarding, Brand Registry, A+ Content, keyword-engineered listings, Sponsored PPC campaigns, and account-health protection.",
    overview:
      "Winning on Amazon requires tight coordination between retail SEO, conversion-focused A+ visuals, disciplined Sponsored Products/Brands PPC, Buy Box defense, and FBA inventory planning. We manage the full Seller Central lifecycle so you track real net profit rather than top-line ad spend.",
    problem:
      "High ACOS ad waste, suppressed ASINs, missing A+ storytelling, and sudden FBA stockouts cost Amazon sellers thousands in lost organic ranking every week.",
    deliverables: [
      "Seller Central onboarding, Brand Registry & category approval support",
      "Keyword-researched titles, bullets, backend search terms & variations",
      "A+ Content (EBC) & Brand Store layout briefs and uploads",
      "Amazon PPC (Sponsored Products, Brands & Display) ACOS optimization",
      "Account health monitoring, SAFE-T claims, FBA restock alerts & payout audits",
    ],
    process: defaultProcess("Amazon Seller Central account"),
    faqs: [
      {
        question: "How do you manage Amazon PPC ACOS and organic rank together?",
        answer:
          "We separate discovery, exact-match ranking, and defensive brand campaigns—continuously harvesting converting search terms while pruning wasted spend.",
      },
      {
        question: "Do you help with Amazon Brand Registry and A+ Content?",
        answer:
          "Yes. Once your trademark is active, we guide Brand Registry enrollment and build structured A+ modules and Storefront pages.",
      },
    ],
    relatedSlugs: [
      "amazon-minutes-now-account-management",
      "flipkart-seller-account-management",
      "ecommerce-development",
    ],
    icon: "badge-check",
    featured: true,
    seoTitle: "Amazon Seller Account Management Services in India",
    seoDescription:
      "Grow profitably on Amazon.in with full seller central management—listing SEO, Brand Registry, A+ Content, Amazon PPC, FBA planning, and SAFE-T claims.",
    seoKeywords: [
      "Amazon seller account management",
      "Amazon account management Noida",
      "Amazon PPC management India",
      "Amazon Seller Central agency",
    ],
  },
  {
    slug: "government-tender-filing",
    name: "Government Tender Filing",
    shortName: "Govt Tender Filing",
    group: "marketplace",
    legacyUrls: [],
    tagline: "Accurate, deadline-ready preparation and submission for Indian government tenders.",
    excerpt:
      "End-to-end support for central, state, and PSU e-tender discovery, eligibility checks, document compilation, and online bid filing.",
    heroDescription:
      "Reduce technical disqualifications and missed bid windows with professional Government Tender Filing support—covering tender tracking, BOQ preparation, DSC coordination, technical/financial bid compilation, and portal submission.",
    overview:
      "Public procurement bids across CPPP, state e-procurement portals, railways, and PSUs demand exact adherence to annexures, turnover certificates, EMD rules, and formatting checklists. Our tender specialists verify eligibility before you invest effort, prepare clean compliant dossiers, and guide timely online submission.",
    problem:
      "A single missing signature, outdated certificate, incorrect BOQ entry, or last-hour portal upload snag can disqualify an otherwise strong, competitive bid.",
    deliverables: [
      "Relevant tender discovery & eligibility screening across central/state portals",
      "Document checklist review (GST, PAN, MSME/Udyam, turnover, work orders)",
      "Technical bid annexures, affidavits & compliance dossier compilation",
      "BOQ & financial-bid verification support prior to lock-in",
      "Guided online submission, corrigendum tracking & bid-status follow-up",
    ],
    process: defaultProcess("government tender bid"),
    faqs: [
      {
        question: "Which portals do you support for government tender filing?",
        answer:
          "We assist across CPPP (eprocure.gov.in), state e-procurement portals, PSU portals, and GeM—confirming exact portal requirements during discovery.",
      },
      {
        question: "Do you guarantee winning a government tender?",
        answer:
          "No agency can guarantee an award—final selection depends on buyer evaluation, eligibility, and L1/QCBS scoring. We ensure your bid is accurate, complete, and submitted on time.",
      },
    ],
    relatedSlugs: ["gem-tender-filing", "b2b-portal-development", "crm-development"],
    icon: "landmark",
    featured: true,
    seoTitle: "Government Tender Filing Services in Noida & India",
    seoDescription:
      "Compliant Government e-Tender filing services—CPPP & state portal discovery, eligibility screening, technical/financial bid preparation, and timely submission.",
    seoKeywords: [
      "government tender filing services",
      "e-tender filing agency Noida",
      "CPPP tender consultancy India",
      "government bid management",
    ],
  },
  {
    slug: "gem-tender-filing",
    name: "GeM Tender Filing",
    shortName: "GeM Tender Filing",
    group: "marketplace",
    legacyUrls: [],
    tagline: "Structured GeM registration, catalog listing, and bid submission support.",
    excerpt:
      "Dedicated Government e-Marketplace (GeM) support covering seller profile setup, OEM/catalog approval, bid participation, and RA handling.",
    heroDescription:
      "Sell products and services to government departments confidently with GeM Tender Filing support—from seller registration and catalog validation to active bid tracking, BOQ preparation, and compliant participation.",
    overview:
      "The Government e-Marketplace (GeM) unlocks procurement demand across ministries, defense units, municipalities, and public institutions. Succeeding on GeM requires clean vendor assessment paperwork, accurate HSN/specification mapping, catalog approvals, fast corrigendum checks, and disciplined bid pricing.",
    problem:
      "Rejected catalogs, incomplete technical specifications, missed clarifications, or incorrect OEM authorization uploads block businesses from participating in profitable GeM bids.",
    deliverables: [
      "GeM seller registration, profile verification & MSME/Make-in-India tagging",
      "Product & service catalog listing with accurate specifications & HSN codes",
      "OEM panel / reseller authorization & vendor-assessment guidance",
      "Daily GeM bid alerts, eligibility audits & complete bid submission",
      "Reverse Auction (RA) readiness & clarification/representation drafting support",
    ],
    process: defaultProcess("GeM portal registration and bid"),
    faqs: [
      {
        question: "Can you help with both GeM seller registration and ongoing bid filing?",
        answer:
          "Yes. We handle initial registration and catalog approvals as well as ongoing tender discovery, bid participation, and Reverse Auction support.",
      },
      {
        question: "What basic documents are usually required for GeM?",
        answer:
          "Typically GST registration, PAN, Aadhaar-linked mobile for e-sign, bank details, MSME/Udyam certificate (if eligible), ITR/turnover proofs, and product/OEM authorization letters.",
      },
    ],
    relatedSlugs: ["government-tender-filing", "b2b-portal-development", "custom-crm-development"],
    icon: "file-check-2",
    featured: true,
    seoTitle: "GeM Tender Filing & Registration Services in India",
    seoDescription:
      "Professional GeM portal registration, catalog listing, OEM authorization, GeM tender filing, and Reverse Auction support for businesses across India.",
    seoKeywords: [
      "GeM tender filing services",
      "GeM registration consultancy Noida",
      "GeM bid participation agency India",
      "Government e-Marketplace services",
    ],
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
