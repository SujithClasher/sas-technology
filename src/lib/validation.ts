import { z } from "zod";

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
    .min(1, "Please select a service."),
  message: z
    .string()
    .trim()
    .min(10, "Please share a brief note about your project (10+ characters).")
    .max(2000, "Message must be 2,000 characters or fewer."),
  // Honeypot — must stay empty for legitimate submissions
  website: z.string().max(0).optional().default(""),
});

export type LeadFormInput = z.infer<typeof leadSchema>;
