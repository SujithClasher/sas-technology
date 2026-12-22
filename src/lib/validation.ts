import { z } from "zod";
import { SERVICE_ICON_NAMES } from "@/data/services";

export function isSafeHttpOrRelativeUrl(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith("/") && !trimmed.startsWith("//")) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

const slugSchema = z
  .string()
  .trim()
  .min(2, "Slug must be at least 2 characters.")
  .max(90, "Slug must be 90 characters or fewer.")
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug may only contain lowercase letters, numbers, and hyphens.");

const safeUrlSchema = z
  .string()
  .trim()
  .refine(isSafeHttpOrRelativeUrl, "URL must start with https://, http://, or /.");

const iconEnum = z.enum(SERVICE_ICON_NAMES as [string, ...string[]]);

export const leadSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(100, "Name must be 100 characters or fewer."),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone number.")
    .max(20, "Phone number is too long.")
    .regex(/^[+()\d\s-]+$/, "Please use digits, spaces, +, or dashes only."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(120, "Email address is too long."),
  service: z
    .string()
    .trim()
    .min(1, "Please select a service.")
    .max(140, "Service name is too long."),
  message: z
    .string()
    .trim()
    .min(10, "Please share a brief note about your project (10+ characters).")
    .max(2000, "Message must be 2,000 characters or fewer."),
  source: z.string().trim().max(80).optional(),
  // Honeypot — must stay empty for legitimate submissions
  website: z.string().max(0).optional().default(""),
});

export type LeadFormInput = z.infer<typeof leadSchema>;

export const leadStatusSchema = z.enum(["new", "contacted", "qualified", "won", "closed"]);

export const leadUpdateSchema = z.object({
  status: leadStatusSchema.optional(),
  notes: z.string().trim().max(2000).optional(),
});

export const serviceFaqSchema = z.object({
  question: z.string().trim().min(3).max(300),
  answer: z.string().trim().min(3).max(1500),
});

export const serviceProcessStepSchema = z.object({
  step: z.string().trim().min(1).max(10),
  title: z.string().trim().min(2).max(120),
  detail: z.string().trim().min(5).max(600),
});

export const serviceGroupSchema = z.enum([
  "marketing",
  "development",
  "design",
  "crm",
  "marketplace",
]);

export const serviceSchema = z.object({
  slug: slugSchema,
  name: z.string().trim().min(2, "Service name is required.").max(140),
  shortName: z.string().trim().min(2, "Short name is required.").max(60),
  group: serviceGroupSchema,
  legacyUrls: z.array(z.string().trim().max(180)).optional().default([]),
  tagline: z.string().trim().min(5, "Tagline is required.").max(260),
  excerpt: z.string().trim().min(10, "Excerpt is required.").max(400),
  heroDescription: z.string().trim().min(10, "Hero description is required.").max(700),
  overview: z.string().trim().max(2500).optional(),
  problem: z.string().trim().min(10, "Challenge / problem text is required.").max(1000),
  deliverables: z
    .array(z.string().trim().min(2).max(240))
    .min(1, "Add at least one deliverable.")
    .max(20),
  process: z.array(serviceProcessStepSchema).min(1).max(8),
  faqs: z.array(serviceFaqSchema).max(15).default([]),
  relatedSlugs: z.array(z.string().trim().max(90)).max(12).default([]),
  icon: iconEnum.default("layers"),
  featured: z.boolean().optional().default(false),
  seoTitle: z.string().trim().max(120).optional(),
  seoDescription: z.string().trim().max(320).optional(),
  seoKeywords: z.array(z.string().trim().min(1).max(80)).max(25).optional(),
});

export const projectImageSchema = z.object({
  src: safeUrlSchema,
  alt: z.string().trim().min(2, "Image alt text is required.").max(260),
  width: z.coerce.number().int().min(50).max(4000).default(500),
  height: z.coerce.number().int().min(50).max(4000).default(650),
});

export const workCategorySchema = z.enum([
  "Web Development",
  "E-Commerce",
  "NGO & Social",
  "Agency",
  "CRM & Software",
  "Marketplace & Tenders",
  "Digital Marketing",
  "Mobile App",
]);

export const projectSchema = z.object({
  slug: slugSchema,
  title: z.string().trim().min(2, "Project title is required.").max(140),
  shortTitle: z.string().trim().min(1, "Short title is required.").max(50),
  category: workCategorySchema,
  tags: z.array(z.string().trim().min(1).max(50)).min(1, "Add at least one tag.").max(10),
  summary: z.string().trim().min(10, "Summary is required.").max(500),
  challenge: z.string().trim().min(10, "Challenge description is required.").max(2000),
  solution: z.string().trim().min(10, "Solution description is required.").max(2000),
  deliverables: z.array(z.string().trim().min(2).max(200)).min(1).max(20),
  primaryImage: projectImageSchema,
  secondaryImage: projectImageSchema,
  gallery: z.array(projectImageSchema).max(12).default([]),
  accentColor: z
    .string()
    .trim()
    .regex(/^#[0-9a-fA-F]{6}$/, "Use a 6-digit hex color like #4F2FDA."),
  surfaceTint: z
    .string()
    .trim()
    .min(3)
    .max(120)
    .default("from-[#EEF2FF] via-[#F7F8FA] to-[#FFF7ED]"),
  liveUrl: z
    .string()
    .trim()
    .refine((v) => v === "" || isSafeHttpOrRelativeUrl(v), "Invalid project URL.")
    .optional(),
  confirmNote: z.string().trim().max(400).optional(),
});

export const socialLinkSchema = z.object({
  label: z.string().trim().min(1).max(40),
  href: safeUrlSchema,
});

export const contactSettingsSchema = z.object({
  name: z.string().trim().min(2).max(120),
  legalName: z.string().trim().min(2).max(140),
  tagline: z.string().trim().min(5).max(240),
  url: z
    .string()
    .trim()
    .url("Site URL must be a valid URL like https://sasittechnology.com.")
    .refine((v) => v.startsWith("https://") || v.startsWith("http://"), "Use http:// or https://."),
  email: z.string().trim().email("Enter a valid business email.").max(120),
  phoneDisplay: z.string().trim().min(7).max(28),
  phoneE164: z
    .string()
    .trim()
    .regex(/^\+?\d{7,16}$/, "Use E.164 digits like +918168207399."),
  whatsappMessage: z.string().trim().min(5).max(500),
  businessHours: z.string().trim().min(2).max(140),
  address: z.object({
    street: z.string().trim().min(2).max(160),
    city: z.string().trim().min(2).max(80),
    region: z.string().trim().min(2).max(80),
    postalCode: z.string().trim().min(3).max(20),
    country: z.string().trim().min(2).max(4),
    full: z.string().trim().min(5).max(260),
  }),
  geo: z.object({
    lat: z.coerce.number().min(-90).max(90),
    lng: z.coerce.number().min(-180).max(180),
    mapEmbedUrl: safeUrlSchema,
    googleMapsSearchUrl: safeUrlSchema,
  }),
  socials: z.array(socialLinkSchema).max(12).default([]),
});

export const leadRecordSchema = z.object({
  id: z.string().trim().min(1).max(80),
  name: z.string().trim().min(1).max(120),
  phone: z.string().trim().min(1).max(30),
  email: z.string().trim().email().max(120),
  service: z.string().trim().min(1).max(140),
  message: z.string().trim().max(2500),
  source: z.string().trim().max(80).optional(),
  status: leadStatusSchema,
  notes: z.string().trim().max(2000).default(""),
  createdAt: z.string().trim().min(1).max(60),
  updatedAt: z.string().trim().min(1).max(60),
});

export const cmsSnapshotSchema = z.object({
  version: z.number().int().min(1).default(1),
  updatedAt: z.string().optional(),
  services: z.array(serviceSchema).min(1),
  projects: z.array(projectSchema),
  leads: z.array(leadRecordSchema).default([]),
  contact: contactSettingsSchema,
});
