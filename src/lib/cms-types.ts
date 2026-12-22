import type { ServiceItem } from "@/data/services";
import type { ContactSettings } from "@/data/site";
import type { WorkProject } from "@/data/work";

export type LeadStatus = "new" | "contacted" | "qualified" | "won" | "closed";

export const LEAD_STATUS_OPTIONS: { value: LeadStatus; label: string }[] = [
  { value: "new", label: "New" },
  { value: "contacted", label: "Contacted" },
  { value: "qualified", label: "Qualified" },
  { value: "won", label: "Won" },
  { value: "closed", label: "Closed" },
];

export interface LeadRecord {
  id: string;
  name: string;
  phone: string;
  email: string;
  service: string;
  message: string;
  source?: string;
  status: LeadStatus;
  notes: string;
  createdAt: string;
  updatedAt: string;
}

export type CmsStorageMode = "upstash-redis" | "local-file" | "vercel-temp";

export interface CmsStorageInfo {
  mode: CmsStorageMode;
  label: string;
  persistent: boolean;
  description: string;
}

export interface CmsSnapshot {
  version: number;
  updatedAt: string;
  services: ServiceItem[];
  projects: WorkProject[];
  leads: LeadRecord[];
  contact: ContactSettings;
}
