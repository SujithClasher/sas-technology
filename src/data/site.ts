export const SITE = {
  name: "Sas It Technology",
  legalName: "Sas It Technology",
  tagline: "Digital Marketing & Web Development Agency in Sector 63, Noida",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://sasittechnology.com",
  email: "sasittechnology@gmail.com",
  phoneDisplay: "+91 8168207399",
  phoneE164: "+918168207399",
  whatsappMessage: "Hello! I contacted you through the Sas It Technology website.",
  address: {
    street: "Sector 63",
    city: "Noida",
    region: "Uttar Pradesh",
    postalCode: "201301",
    country: "IN",
    full: "Sector 63, Noida, Uttar Pradesh, India",
  },
  // Approximate center of Sector 63, Noida (verify exact office pin before launch) [CONFIRM]
  geo: {
    lat: 28.6279,
    lng: 77.3812,
    mapEmbedUrl:
      "https://maps.google.com/maps?q=Sector%2063,%20Noida,%20Uttar%20Pradesh%20201301&t=&z=14&ie=UTF8&iwloc=&output=embed",
    googleMapsSearchUrl:
      "https://www.google.com/maps/search/?api=1&query=Sector+63+Noida+Uttar+Pradesh+201301",
  },
  googleVerification: "DGToYvnv5BpS8FLv3TWMAOHeplWzUlS8leg1NdQfqFI",
  // Verified from crawled logo: Sasitlogo.svg
  colors: {
    navy: "#070F24",
    logoNavy: "#0B102D",
    logoViolet: "#4F2FDA",
    violet: "#6D5EF8",
    orange: "#FF6B2C",
    offWhite: "#F7F8FA",
  },
  // Social profiles on the previous site were empty "#" placeholders [CONFIRM]
  socials: [] as { label: string; href: string }[],
} as const;

export function getWhatsAppUrl(customMessage?: string) {
  const msg = encodeURIComponent(customMessage || SITE.whatsappMessage);
  return `https://wa.me/${SITE.phoneE164.replace(/\D/g, "")}?text=${msg}`;
}

export function getTelUrl() {
  return `tel:${SITE.phoneE164}`;
}

export interface ClientLogo {
  id: string;
  name: string;
  src: string;
  width: number;
  height: number;
  note?: string;
}

export const CLIENT_LOGOS: ClientLogo[] = [
  {
    id: "heal",
    name: "HEAL Foundation",
    src: "/images/clients/heal-foundation.png",
    width: 220,
    height: 220,
  },
  {
    id: "mysanjeevn",
    name: "My Sanjeevni",
    src: "/images/clients/my-sanjeevn.png",
    width: 220,
    height: 220,
    note: "[CONFIRM] spelling: logo reads 'MY SANJEEVN', screenshot reads 'My Sanjeevni' / 'Sanjivani'",
  },
  {
    id: "heartkind",
    name: "HeartKind Care Foundation",
    src: "/images/clients/heartkind-care.png",
    width: 140,
    height: 140,
  },
  {
    id: "pbw",
    name: "Prakritik Bharat",
    src: "/images/clients/prakritik-bharat.png",
    width: 240,
    height: 180,
    note: "[CONFIRM] full English brand name / 'PBW' label",
  },
  {
    id: "growtek",
    name: "GrowTek Media",
    src: "/images/clients/growtek-media.png",
    width: 280,
    height: 130,
  },
];

export const UNVERIFIED_CLAIMS = [
  "100+ clients (appeared on old about.php) [CONFIRM]",
  "100+ projects (appeared on old about.php) [CONFIRM]",
  "8+ years experience (old about.php) vs founded 2015 timeline (11 years by 2026) [CONFIRM]",
  "Testimonials & reviewer names: Mahira S., Sunil K., Mohit T. [CONFIRM]",
  "Exact office street address, suite number & Google Maps pin in Sector 63, Noida [CONFIRM]",
  "Business hours and official social media profile URLs (old site used '#' links) [CONFIRM]",
  "Exact client spelling for MySanjivni / My Sanjeevni / MY SANJEEVN and PBW / Prakritik Bharat [CONFIRM]",
] as const;
