export const PROCESS_STEPS = [
  {
    number: "01",
    title: "Discovery & Audit",
    description:
      "We map your business goals, target buyers, current site performance, and search or ad gaps in a focused kickoff.",
    outputs: ["Site & channel audit", "Audience & keyword notes", "Scope summary"],
  },
  {
    number: "02",
    title: "Strategy & Wireframe",
    description:
      "Information architecture, messaging hierarchy, conversion paths, and technical milestones are approved before execution starts.",
    outputs: ["Page & funnel blueprint", "Design direction", "Milestone plan"],
  },
  {
    number: "03",
    title: "Design, Build & Launch",
    description:
      "We execute across design, development, tracking, and campaigns—testing every screen on mobile, tablet, and desktop before going live.",
    outputs: ["Responsive QA", "SEO & schema setup", "Conversion tracking"],
  },
  {
    number: "04",
    title: "Report & Optimize",
    description:
      "Post-launch, we review real search, traffic, and inquiry data with you and prioritize the next highest-leverage improvements.",
    outputs: ["Plain-English updates", "Lead quality review", "Ongoing iteration"],
  },
] as const;

export const WHY_US_PILLARS = [
  {
    title: "All 3 disciplines under one roof",
    description:
      "Marketing, web development, and design work from the same brief—so ad campaigns match landing pages and SEO is baked into the code.",
    icon: "layers" as const,
  },
  {
    title: "Built for mobile & Core Web Vitals",
    description:
      "Every page is tested across 360px, 768px, and 1440px screens with clean semantic markup, optimized images, and reduced-motion respect.",
    icon: "gauge" as const,
  },
  {
    title: "Clear English, zero fluff claims",
    description:
      "No borrowed templates, fake review badges, or vague '#1' promises—just transparent scope, practical timelines, and honest reporting.",
    icon: "shield" as const,
  },
  {
    title: "Local Sector 63, Noida team",
    description:
      "Easy calls, WhatsApp updates, or in-person discussions in Noida NCR with direct access to the people building and managing your work.",
    icon: "map-pin" as const,
  },
] as const;

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  source: string;
  confirmLabel: string;
}

// Pulled from the live homepage (sasittechnology.com) — flagged [CONFIRM] until verified against Google Business Profile.
export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "mahira",
    quote:
      "SAS IT Technology helped us significantly improve our Google rankings and online visibility. Their SEO strategies are effective, transparent, and result-driven.",
    author: "Mahira S.",
    source: "Cited on previous site as Google Review",
    confirmLabel: "[CONFIRM]",
  },
  {
    id: "sunil",
    quote:
      "The team at SAS IT Technology is professional, responsive, and truly understands digital marketing. Our website traffic and lead quality have improved remarkably.",
    author: "Sunil K.",
    source: "Cited on previous site as Google Review",
    confirmLabel: "[CONFIRM]",
  },
  {
    id: "mohit",
    quote:
      "Working with SAS IT Technology has been a great experience. Their customized approach and continuous support made a real difference in our online growth.",
    author: "Mohit T.",
    source: "Cited on previous site as Google Review",
    confirmLabel: "[CONFIRM]",
  },
];

export const HOME_FAQS = [
  {
    question: "What services does Sas It Technology provide?",
    answer:
      "We offer 40 dedicated services across five groups: Digital Marketing (SEO, Content, PPC, SMM, SMO, Google Ads, ORM, Performance Marketing), App & Web Development (App, WordPress, PHP, CMS, E-Commerce, Magento, B2C/B2B Portals), Website Design Package, CRM Development (Standard & Custom CRM), and Marketplace & Tender Account Management (Swiggy, Zomato, Zepto, Amazon Now, Flipkart Minutes, Nykaa, Myntra, Meesho, Flipkart, Amazon, Government & GeM Tender Filing).",
  },
  {
    question: "Where are you located and who do you work with?",
    answer:
      "Our team operates from Sector 63, Noida, Uttar Pradesh. We partner with startups, D2C brands, restaurants, quick-commerce sellers, local service businesses, nonprofits, and B2B organizations across Delhi NCR and India.",
  },
  {
    question: "Do you manage marketplace, quick-commerce, and GeM tender accounts end-to-end?",
    answer:
      "Yes. We support restaurant onboarding and catalog growth on Swiggy and Zomato, quick-commerce listings on Zepto, Amazon Minutes / Amazon Now, and Flipkart Minutes, seller management on Amazon, Flipkart, Meesho, Myntra, and Nykaa, as well as Government and GeM Tender Filing.",
  },
  {
    question: "How do project pricing and timelines work?",
    answer:
      "Because scope varies sharply between a focused landing page, a custom CRM build, marketplace account management, or tender filing, we send a written scope and quote after a free consultation rather than using generic template pricing.",
  },
  {
    question: "Will our existing Google rankings be protected during a redesign?",
    answer:
      "Yes. Every redesign includes a full URL audit and permanent redirects (308/301) for every legacy .php and .html URL—including misspelled URLs—alongside updated sitemap.xml, robots.ts, canonical metadata, and structured schema markup.",
  },
  {
    question: "How quickly can we speak with someone about a new project?",
    answer:
      "Submit the Free Consultation form below, call us on +91 816-8207-399, or tap the WhatsApp button to message us directly with your goals.",
  },
] as const;

export const AGENCY_FACTS_CONFIRM = [
  { label: "Clients Served", value: "100+", status: "[CONFIRM]", note: "Listed on previous About page" },
  { label: "Projects Delivered", value: "100+", status: "[CONFIRM]", note: "Listed on previous About page" },
  {
    label: "Experience / Founded",
    value: "8+ yrs / 2015",
    status: "[CONFIRM]",
    note: "Old About page shows both 8+ years and a 2015–2020 timeline",
  },
] as const;
