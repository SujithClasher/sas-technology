export type WorkCategory =
  | "Web Development"
  | "E-Commerce"
  | "NGO & Social"
  | "Agency"
  | "CRM & Software"
  | "Marketplace & Tenders"
  | "Digital Marketing"
  | "Mobile App";

export const ALL_WORK_CATEGORIES: WorkCategory[] = [
  "Web Development",
  "E-Commerce",
  "NGO & Social",
  "Agency",
  "CRM & Software",
  "Marketplace & Tenders",
  "Digital Marketing",
  "Mobile App",
];

export interface WorkProject {
  slug: string;
  title: string;
  shortTitle: string;
  category: WorkCategory;
  tags: string[];
  summary: string;
  challenge: string;
  solution: string;
  deliverables: string[];
  // Real mobile screenshots captured from sasittechnology.com/our-work.php
  primaryImage: { src: string; alt: string; width: number; height: number };
  secondaryImage: { src: string; alt: string; width: number; height: number };
  gallery: { src: string; alt: string; width: number; height: number }[];
  accentColor: string;
  surfaceTint: string;
  liveUrl?: string;
  confirmNote?: string;
}

export const WORK_PROJECTS: WorkProject[] = [
  {
    slug: "mysanjivni",
    title: "My Sanjeevni",
    shortTitle: "MySanjivni",
    category: "E-Commerce",
    tags: ["E-Commerce", "Healthcare", "Mobile UI"],
    summary:
      "Online healthcare and homeopathy storefront built to organize wellness categories, product discovery, and mobile shopping.",
    challenge:
      "Organizing a diverse catalog of homeopathy, ayurvedic, and healthcare products into a mobile-first storefront with clear navigation and easy inquiry access.",
    solution:
      "Structured storefront pages with product categories, multi-language selector support, cart access, and clean contact flows for customers browsing on mobile.",
    deliverables: [
      "Responsive e-commerce storefront",
      "Category & product catalog layout",
      "Mobile navigation & cart experience",
      "Contact & inquiry integration",
    ],
    primaryImage: {
      src: "/images/work/mysanjivni/screen-1.png",
      alt: "My Sanjeevni website mobile screen showing brand header and about overview",
      width: 502,
      height: 739,
    },
    secondaryImage: {
      src: "/images/work/mysanjivni/screen-2.png",
      alt: "My Sanjeevni Top Products homeopathy category screen",
      width: 498,
      height: 598,
    },
    gallery: [
      {
        src: "/images/work/mysanjivni/screen-3.png",
        alt: "My Sanjeevni product listing view",
        width: 499,
        height: 609,
      },
    ],
    accentColor: "#B7950B",
    surfaceTint: "from-[#FFFBEB] via-[#F7F8FA] to-[#EEF2FF]",
    confirmNote:
      "[CONFIRM] Client brand spelling ('MySanjivni' vs 'My Sanjeevni' vs 'MY SANJEEVN') and exact services delivered.",
  },
  {
    slug: "prakritik-bharat",
    title: "Prakritik Bharat (PBW)",
    shortTitle: "PBW",
    category: "NGO & Social",
    tags: ["NGO Website", "Education", "Donation Flow"],
    summary:
      "Mission-driven website spotlighting education initiatives, social support programs, and clear donation pathways on mobile.",
    challenge:
      "Communicating multiple community initiatives clearly while keeping the primary donation call-to-action accessible and legible across mobile screens.",
    solution:
      "Built a structured multi-section layout featuring a focused hero, initiative cards for education and empowerment, and prominent donation triggers.",
    deliverables: [
      "Responsive NGO website design",
      "Initiatives & program showcase",
      "Donation CTA placement & mobile menu",
      "Visual hierarchy for storytelling",
    ],
    primaryImage: {
      src: "/images/work/pbw/screen-1.jpg",
      alt: "Prakritik Bharat mobile homepage hero showing Lighting the Path to Education and Opportunity",
      width: 507,
      height: 607,
    },
    secondaryImage: {
      src: "/images/work/pbw/screen-2.jpg",
      alt: "Prakritik Bharat initiatives card showing Supporting Education for Every Dreamer",
      width: 504,
      height: 625,
    },
    gallery: [
      {
        src: "/images/work/pbw/screen-3.jpg",
        alt: "Prakritik Bharat visual gallery layout on mobile",
        width: 493,
        height: 733,
      },
    ],
    accentColor: "#EA580C",
    surfaceTint: "from-[#FFF7ED] via-[#F7F8FA] to-[#F1F5F9]",
    confirmNote:
      "[CONFIRM] Full English organization name corresponding to 'PBW' and exact project scope.",
  },
  {
    slug: "heartkind-care-foundation",
    title: "HeartKind Care Foundation",
    shortTitle: "HeartKind",
    category: "NGO & Social",
    tags: ["Foundation", "Nonprofit UI", "Mobile First"],
    summary:
      "Charitable foundation website highlighting community outreach, child welfare stories, and direct food-packet sponsorship options.",
    challenge:
      "Presenting both community welfare causes and animal-care sponsorships in a warm, accessible mobile experience where supporters can act immediately.",
    solution:
      "Crafted dedicated cause modules, clear About storytelling, and direct sponsorship cards featuring real outreach photography and donation buttons.",
    deliverables: [
      "Mobile-first foundation website",
      "Cause & outreach storytelling sections",
      "Food-packet sponsorship cards",
      "Donation action flow",
    ],
    primaryImage: {
      src: "/images/work/heartkind/screen-1.jpg",
      alt: "HeartKind Care Foundation mobile hero and about section",
      width: 502,
      height: 729,
    },
    secondaryImage: {
      src: "/images/work/heartkind/screen-3.jpg",
      alt: "HeartKind Care Foundation dog food sponsorship card on mobile",
      width: 499,
      height: 738,
    },
    gallery: [
      {
        src: "/images/work/heartkind/screen-2.jpg",
        alt: "HeartKind Care Foundation causes outreach mobile screen",
        width: 511,
        height: 738,
      },
    ],
    accentColor: "#DB2777",
    surfaceTint: "from-[#FDF2F8] via-[#F7F8FA] to-[#EEF2FF]",
    confirmNote: "[CONFIRM] Exact project scope, launch year, and live URL if public.",
  },
  {
    slug: "growtek-media",
    title: "GrowTek Media",
    shortTitle: "Growtek",
    category: "Agency",
    tags: ["Agency Website", "Web Development", "Lead Gen"],
    summary:
      "Digital marketing and web agency website showcasing SEO and development services with direct WhatsApp contact access.",
    challenge:
      "Structuring a service-rich agency site on mobile so visitors can quickly scan core offerings, understand the value proposition, and start a conversation.",
    solution:
      "Designed a crisp mobile service grid paired with a clear hero headline, about storytelling, and persistent quick-contact controls.",
    deliverables: [
      "Agency website layout & build",
      "Service showcase cards (SEO, Web)",
      "Mobile navigation & About section",
      "Direct WhatsApp inquiry button",
    ],
    primaryImage: {
      src: "/images/work/growtek/screen-1.png",
      alt: "GrowTek Media mobile homepage hero with headline Website That Works for You",
      width: 499,
      height: 676,
    },
    secondaryImage: {
      src: "/images/work/growtek/screen-2.png",
      alt: "GrowTek Media About Us page on mobile",
      width: 501,
      height: 612,
    },
    gallery: [
      {
        src: "/images/work/growtek/screen-3.png",
        alt: "GrowTek Media website development services card",
        width: 490,
        height: 603,
      },
    ],
    accentColor: "#4F2FDA",
    surfaceTint: "from-[#EEF2FF] via-[#F7F8FA] to-[#ECFDF5]",
    confirmNote: "[CONFIRM] Client spelling ('GrowTek Media' vs 'Growtek') and exact deliverables.",
  },
];

export const WORK_CATEGORIES: ("All" | WorkCategory)[] = [
  "All",
  "E-Commerce",
  "NGO & Social",
  "Agency",
];
