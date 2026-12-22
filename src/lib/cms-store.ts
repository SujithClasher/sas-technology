import crypto from "node:crypto";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { SERVICES, type ServiceGroup, type ServiceItem } from "@/data/services";
import { DEFAULT_CONTACT_SETTINGS, type ContactSettings } from "@/data/site";
import { WORK_PROJECTS, type WorkProject } from "@/data/work";
import type {
  CmsSnapshot,
  CmsStorageInfo,
  LeadRecord,
  LeadStatus,
} from "@/lib/cms-types";

const REDIS_KEY = "sas_it_cms_snapshot_v1";
const LOCAL_FILE_PATH = path.join(process.cwd(), "data", "cms-store.json");
const VERCEL_TMP_PATH = path.join(os.tmpdir(), "sas-it-cms-store.json");

const globalForCms = globalThis as typeof globalThis & {
  __sasCmsCache?: CmsSnapshot;
  __sasCmsWriteQueue?: Promise<unknown>;
};

function getRedisConfig(): { url: string; token: string } | null {
  const url =
    process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL || "";
  const token =
    process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN || "";
  if (url && token) {
    return { url: url.replace(/\/+$/, ""), token };
  }
  return null;
}

export function getStorageInfo(): CmsStorageInfo {
  if (getRedisConfig()) {
    return {
      mode: "upstash-redis",
      label: "Cloud Redis (Persistent)",
      persistent: true,
      description:
        "All services, projects, leads, and contact updates persist globally via Upstash / Vercel KV.",
    };
  }
  if (process.env.VERCEL === "1") {
    return {
      mode: "vercel-temp",
      label: "Vercel Runtime Storage",
      persistent: false,
      description:
        "Working out of the box with zero env vars. Changes live in the warm Vercel runtime (/tmp) — connect Upstash Redis or use Export JSON Backup for permanent cross-deploy storage.",
    };
  }
  return {
    mode: "local-file",
    label: "Local JSON File",
    persistent: true,
    description:
      "Changes are saved permanently to data/cms-store.json on this server.",
  };
}

function getFilePath(): string {
  return process.env.VERCEL === "1" ? VERCEL_TMP_PATH : LOCAL_FILE_PATH;
}

function clone<T>(value: T): T {
  return structuredClone(value);
}

export function createSeedSnapshot(): CmsSnapshot {
  return {
    version: 1,
    updatedAt: new Date().toISOString(),
    services: clone(SERVICES),
    projects: clone(WORK_PROJECTS),
    leads: [],
    contact: clone(DEFAULT_CONTACT_SETTINGS),
  };
}

function normalizeSnapshot(raw: Partial<CmsSnapshot> | null | undefined): CmsSnapshot {
  const seed = createSeedSnapshot();
  if (!raw || typeof raw !== "object") return seed;

  return {
    version: typeof raw.version === "number" ? raw.version : 1,
    updatedAt: typeof raw.updatedAt === "string" ? raw.updatedAt : seed.updatedAt,
    services: Array.isArray(raw.services) && raw.services.length > 0 ? raw.services : seed.services,
    projects: Array.isArray(raw.projects) ? raw.projects : seed.projects,
    leads: Array.isArray(raw.leads) ? raw.leads : [],
    contact:
      raw.contact && typeof raw.contact === "object"
        ? {
            ...seed.contact,
            ...raw.contact,
            address: {
              ...seed.contact.address,
              ...(raw.contact.address ?? {}),
            },
            geo: {
              ...seed.contact.geo,
              ...(raw.contact.geo ?? {}),
            },
            socials: Array.isArray(raw.contact.socials) ? raw.contact.socials : seed.contact.socials,
          }
        : seed.contact,
  };
}

async function readFromRedis(config: { url: string; token: string }): Promise<CmsSnapshot | null> {
  try {
    const res = await fetch(`${config.url}/get/${REDIS_KEY}`, {
      headers: { Authorization: `Bearer ${config.token}` },
      cache: "no-store",
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { result?: string | null };
    if (!data?.result) return null;
    const parsed = JSON.parse(data.result) as Partial<CmsSnapshot>;
    return normalizeSnapshot(parsed);
  } catch {
    return null;
  }
}

async function writeToRedis(
  config: { url: string; token: string },
  snapshot: CmsSnapshot
): Promise<boolean> {
  const res = await fetch(`${config.url}/set/${REDIS_KEY}`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${config.token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(JSON.stringify(snapshot)),
    cache: "no-store",
  });
  return res.ok;
}

async function readFromFile(): Promise<CmsSnapshot | null> {
  try {
    const content = await fs.readFile(getFilePath(), "utf8");
    const parsed = JSON.parse(content) as Partial<CmsSnapshot>;
    return normalizeSnapshot(parsed);
  } catch {
    return null;
  }
}

async function writeToFile(snapshot: CmsSnapshot): Promise<void> {
  const target = getFilePath();
  await fs.mkdir(path.dirname(target), { recursive: true });
  await fs.writeFile(target, JSON.stringify(snapshot, null, 2), "utf8");
}

function enqueueWrite<T>(fn: () => Promise<T>): Promise<T> {
  const prev = globalForCms.__sasCmsWriteQueue ?? Promise.resolve();
  const next = prev.then(fn, fn);
  globalForCms.__sasCmsWriteQueue = next.catch(() => {});
  return next;
}

export async function getStore(): Promise<CmsSnapshot> {
  const redis = getRedisConfig();
  if (redis) {
    const remote = await readFromRedis(redis);
    if (remote) {
      globalForCms.__sasCmsCache = remote;
      return clone(remote);
    }
    const seed = createSeedSnapshot();
    await writeToRedis(redis, seed).catch(() => {});
    globalForCms.__sasCmsCache = seed;
    return clone(seed);
  }

  // Always check disk first locally so edits or external updates show right away
  const fromDisk = await readFromFile();
  if (fromDisk) {
    globalForCms.__sasCmsCache = fromDisk;
    return clone(fromDisk);
  }

  if (globalForCms.__sasCmsCache) {
    return clone(globalForCms.__sasCmsCache);
  }

  const seed = createSeedSnapshot();
  globalForCms.__sasCmsCache = seed;
  await writeToFile(seed).catch(() => {});
  return clone(seed);
}

async function saveStore(snapshot: CmsSnapshot): Promise<CmsSnapshot> {
  const next: CmsSnapshot = {
    ...snapshot,
    updatedAt: new Date().toISOString(),
  };

  const redis = getRedisConfig();
  if (redis) {
    const ok = await writeToRedis(redis, next);
    if (!ok) {
      throw new Error("Failed to persist changes to cloud Redis storage.");
    }
  } else {
    await writeToFile(next);
  }

  globalForCms.__sasCmsCache = clone(next);
  return clone(next);
}

export async function getServices(): Promise<ServiceItem[]> {
  const store = await getStore();
  return store.services;
}

export async function getServicesByGroupAsync(group: ServiceGroup): Promise<ServiceItem[]> {
  const services = await getServices();
  return services.filter((s) => s.group === group);
}

export async function getServiceBySlug(slug: string): Promise<ServiceItem | null> {
  const services = await getServices();
  return services.find((s) => s.slug === slug) ?? null;
}

export async function upsertService(
  service: ServiceItem,
  originalSlug?: string
): Promise<ServiceItem> {
  return enqueueWrite(async () => {
    const store = await getStore();
    const lookupSlug = originalSlug || service.slug;
    const index = store.services.findIndex((s) => s.slug === lookupSlug);

    if (originalSlug && originalSlug !== service.slug) {
      const collision = store.services.some((s) => s.slug === service.slug);
      if (collision) {
        throw new Error(`A service with slug "${service.slug}" already exists.`);
      }
    }

    if (index === -1) {
      if (!originalSlug && store.services.some((s) => s.slug === service.slug)) {
        throw new Error(`A service with slug "${service.slug}" already exists.`);
      }
      store.services.push(service);
    } else {
      store.services[index] = service;
    }

    await saveStore(store);
    return service;
  });
}

export async function deleteService(slug: string): Promise<boolean> {
  return enqueueWrite(async () => {
    const store = await getStore();
    const prevLen = store.services.length;
    store.services = store.services.filter((s) => s.slug !== slug);
    if (store.services.length === prevLen) return false;
    // Clean dangling relatedSlugs references
    store.services = store.services.map((s) => ({
      ...s,
      relatedSlugs: s.relatedSlugs.filter((rel) => rel !== slug),
    }));
    await saveStore(store);
    return true;
  });
}

export async function getProjects(): Promise<WorkProject[]> {
  const store = await getStore();
  return store.projects;
}

export async function getProjectBySlug(slug: string): Promise<WorkProject | null> {
  const projects = await getProjects();
  return projects.find((p) => p.slug === slug) ?? null;
}

export async function upsertProject(
  project: WorkProject,
  originalSlug?: string
): Promise<WorkProject> {
  return enqueueWrite(async () => {
    const store = await getStore();
    const lookupSlug = originalSlug || project.slug;
    const index = store.projects.findIndex((p) => p.slug === lookupSlug);

    if (originalSlug && originalSlug !== project.slug) {
      const collision = store.projects.some((p) => p.slug === project.slug);
      if (collision) {
        throw new Error(`A project with slug "${project.slug}" already exists.`);
      }
    }

    if (index === -1) {
      if (!originalSlug && store.projects.some((p) => p.slug === project.slug)) {
        throw new Error(`A project with slug "${project.slug}" already exists.`);
      }
      store.projects.push(project);
    } else {
      store.projects[index] = project;
    }

    await saveStore(store);
    return project;
  });
}

export async function deleteProject(slug: string): Promise<boolean> {
  return enqueueWrite(async () => {
    const store = await getStore();
    const prevLen = store.projects.length;
    store.projects = store.projects.filter((p) => p.slug !== slug);
    if (store.projects.length === prevLen) return false;
    await saveStore(store);
    return true;
  });
}

export async function getLeads(): Promise<LeadRecord[]> {
  const store = await getStore();
  return [...store.leads].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function createLead(input: {
  name: string;
  phone: string;
  email: string;
  service: string;
  message: string;
  source?: string;
}): Promise<LeadRecord> {
  return enqueueWrite(async () => {
    const store = await getStore();
    const now = new Date().toISOString();
    const lead: LeadRecord = {
      id: `lead_${crypto.randomBytes(6).toString("hex")}`,
      name: input.name,
      phone: input.phone,
      email: input.email,
      service: input.service,
      message: input.message,
      source: input.source || "Website Consultation Form",
      status: "new",
      notes: "",
      createdAt: now,
      updatedAt: now,
    };
    store.leads.unshift(lead);
    await saveStore(store);
    return lead;
  });
}

export async function updateLead(
  id: string,
  patch: { status?: LeadStatus; notes?: string }
): Promise<LeadRecord | null> {
  return enqueueWrite(async () => {
    const store = await getStore();
    const index = store.leads.findIndex((l) => l.id === id);
    if (index === -1) return null;
    const current = store.leads[index];
    const updated: LeadRecord = {
      ...current,
      ...(patch.status ? { status: patch.status } : {}),
      ...(typeof patch.notes === "string" ? { notes: patch.notes } : {}),
      updatedAt: new Date().toISOString(),
    };
    store.leads[index] = updated;
    await saveStore(store);
    return updated;
  });
}

export async function deleteLead(id: string): Promise<boolean> {
  return enqueueWrite(async () => {
    const store = await getStore();
    const prevLen = store.leads.length;
    store.leads = store.leads.filter((l) => l.id !== id);
    if (store.leads.length === prevLen) return false;
    await saveStore(store);
    return true;
  });
}

export async function getContactSettings(): Promise<ContactSettings> {
  const store = await getStore();
  return store.contact;
}

export async function updateContactSettings(
  contact: ContactSettings
): Promise<ContactSettings> {
  return enqueueWrite(async () => {
    const store = await getStore();
    store.contact = contact;
    await saveStore(store);
    return contact;
  });
}

export async function replaceSnapshot(snapshot: CmsSnapshot): Promise<CmsSnapshot> {
  return enqueueWrite(async () => {
    return saveStore(normalizeSnapshot(snapshot));
  });
}

export async function resetStore(): Promise<CmsSnapshot> {
  return enqueueWrite(async () => {
    return saveStore(createSeedSnapshot());
  });
}
