"use client";

import { useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  CheckCircle2,
  Database,
  ExternalLink,
  FolderKanban,
  Inbox,
  Layers,
  LayoutDashboard,
  Phone,
  Settings,
  X,
} from "lucide-react";
import { BrandLogo } from "@/components/brand/logo";
import { ServicesManager } from "@/components/admin/services-manager";
import { ProjectsManager } from "@/components/admin/projects-manager";
import { LeadsManager } from "@/components/admin/leads-manager";
import { ContactManager } from "@/components/admin/contact-manager";
import { SERVICE_GROUP_ORDER, SERVICE_GROUPS } from "@/data/services";
import type { CmsSnapshot, CmsStorageInfo } from "@/lib/cms-types";
import { cn } from "@/lib/utils";

type Tab = "overview" | "services" | "projects" | "leads" | "contact";

export function AdminDashboard({
  initialSnapshot,
  initialStorage,
}: {
  initialSnapshot: CmsSnapshot;
  initialStorage: CmsStorageInfo;
}) {
  const [tab, setTab] = useState<Tab>("overview");
  const [snapshot, setSnapshot] = useState<CmsSnapshot>(initialSnapshot);
  const [storage, setStorage] = useState<CmsStorageInfo>(initialStorage);
  const [toast, setToast] = useState<{ type: "success" | "error"; message: string } | null>(
    null
  );

  function notify(type: "success" | "error", message: string) {
    setToast({ type, message });
    window.setTimeout(() => {
      setToast((prev) => (prev?.message === message ? null : prev));
    }, 4000);
  }

  const newLeadsCount = snapshot.leads.filter((l) => l.status === "new").length;

  const navItems: { id: Tab; label: string; icon: typeof LayoutDashboard; badge?: number }[] = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    { id: "services", label: "Services", icon: Layers, badge: snapshot.services.length },
    { id: "projects", label: "Projects", icon: FolderKanban, badge: snapshot.projects.length },
    { id: "leads", label: "Leads", icon: Inbox, badge: snapshot.leads.length },
    { id: "contact", label: "Contact Details", icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-[#F3F5FA]">
      {/* Top Admin Header */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#070F24] text-white">
        <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between gap-4 px-5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <Link href="/" className="inline-flex items-center" aria-label="Back to website">
              <BrandLogo variant="dark" className="h-8" />
            </Link>
            <span className="hidden rounded-full border border-white/15 bg-white/[0.06] px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#FFB08C] sm:inline-flex">
              Admin Panel
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span
              className={cn(
                "hidden items-center gap-1.5 rounded-full border px-3 py-1 text-[11.5px] font-semibold md:inline-flex",
                storage.persistent
                  ? "border-emerald-400/30 bg-emerald-500/15 text-emerald-200"
                  : "border-amber-400/35 bg-amber-500/15 text-amber-200"
              )}
            >
              <Database className="h-3.5 w-3.5" aria-hidden="true" />
              {storage.label}
            </span>
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-[13px] font-medium text-[#DCE2F5] transition hover:bg-white/14 hover:text-white"
            >
              View Live Site
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-5 py-6 sm:px-6 lg:px-8 lg:py-8">
        {/* Status / Reminder banners */}
        <div className="mb-6 space-y-2.5">
          {!storage.persistent && (
            <div className="flex items-start gap-2.5 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-[13px] leading-snug text-amber-950">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" aria-hidden="true" />
              <span>
                <strong>{storage.label}:</strong> {storage.description}
              </span>
            </div>
          )}
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#DCE1EE] bg-white px-4 py-2.5 text-[12.5px] text-[#4B5568]">
            <span>
              Open Admin Mode is enabled (no login wall configured yet). Protect{" "}
              <code className="rounded bg-[#F1F3F9] px-1.5 py-0.5 text-[#0B102D]">/admin</code>{" "}
              with authentication before long-term public production use.
            </span>
            <span className="text-[#6B7487]">
              Last updated:{" "}
              {new Date(snapshot.updatedAt).toLocaleString("en-IN", {
                dateStyle: "medium",
                timeStyle: "short",
              })}
            </span>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav
          aria-label="Admin sections"
          className="mb-6 flex flex-wrap gap-1.5 rounded-2xl border border-[#E4E7F0] bg-white p-1.5 shadow-[0_10px_30px_-24px_rgba(7,15,36,0.2)]"
        >
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={cn(
                  "inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-[13.5px] font-semibold transition cursor-pointer",
                  active
                    ? "bg-[#070F24] text-white shadow-sm"
                    : "text-[#4B5568] hover:bg-[#F3F5FA] hover:text-[#0B102D]"
                )}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                <span>{item.label}</span>
                {typeof item.badge === "number" && (
                  <span
                    className={cn(
                      "rounded-full px-2 py-0.5 text-[11px]",
                      active
                        ? "bg-white/15 text-white"
                        : "bg-[#F1F3F9] text-[#525B6F]"
                    )}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Tab Views */}
        {tab === "overview" && (
          <div className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <button
                type="button"
                onClick={() => setTab("services")}
                className="rounded-[22px] border border-[#E4E7F0] bg-white p-6 text-left transition hover:-translate-y-0.5 hover:border-[#4F2FDA]/40 cursor-pointer"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F3F1FF] text-[#4F2FDA]">
                  <Layers className="h-5 w-5" aria-hidden="true" />
                </span>
                <p className="mt-4 text-[13px] font-medium text-[#525B6F]">Active Service Pages</p>
                <p className="mt-1 font-heading text-3xl font-extrabold text-[#0B102D]">
                  {snapshot.services.length}
                </p>
              </button>

              <button
                type="button"
                onClick={() => setTab("projects")}
                className="rounded-[22px] border border-[#E4E7F0] bg-white p-6 text-left transition hover:-translate-y-0.5 hover:border-[#4F2FDA]/40 cursor-pointer"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FFF1EB] text-[#C2410C]">
                  <FolderKanban className="h-5 w-5" aria-hidden="true" />
                </span>
                <p className="mt-4 text-[13px] font-medium text-[#525B6F]">Portfolio Projects</p>
                <p className="mt-1 font-heading text-3xl font-extrabold text-[#0B102D]">
                  {snapshot.projects.length}
                </p>
              </button>

              <button
                type="button"
                onClick={() => setTab("leads")}
                className="rounded-[22px] border border-[#E4E7F0] bg-white p-6 text-left transition hover:-translate-y-0.5 hover:border-[#4F2FDA]/40 cursor-pointer"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
                  <Inbox className="h-5 w-5" aria-hidden="true" />
                </span>
                <p className="mt-4 text-[13px] font-medium text-[#525B6F]">
                  Consultation Leads ({newLeadsCount} new)
                </p>
                <p className="mt-1 font-heading text-3xl font-extrabold text-[#0B102D]">
                  {snapshot.leads.length}
                </p>
              </button>

              <button
                type="button"
                onClick={() => setTab("contact")}
                className="rounded-[22px] border border-[#E4E7F0] bg-white p-6 text-left transition hover:-translate-y-0.5 hover:border-[#4F2FDA]/40 cursor-pointer"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#070F24] text-[#FFB08C]">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </span>
                <p className="mt-4 text-[13px] font-medium text-[#525B6F]">Active Phone</p>
                <p className="mt-1 font-heading text-xl font-bold text-[#0B102D]">
                  {snapshot.contact.phoneDisplay}
                </p>
              </button>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              <div className="rounded-[22px] border border-[#E4E7F0] bg-white p-6">
                <h2 className="font-heading text-lg font-bold text-[#0B102D]">
                  Services by Category
                </h2>
                <div className="mt-4 space-y-3">
                  {SERVICE_GROUP_ORDER.map((groupId) => {
                    const count = snapshot.services.filter((s) => s.group === groupId).length;
                    const pct = snapshot.services.length
                      ? Math.round((count / snapshot.services.length) * 100)
                      : 0;
                    return (
                      <div key={groupId}>
                        <div className="flex items-center justify-between text-[13.5px]">
                          <span className="font-medium text-[#162038]">
                            {SERVICE_GROUPS[groupId].label}
                          </span>
                          <span className="font-semibold text-[#4F2FDA]">{count} pages</span>
                        </div>
                        <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[#ECEFF6]">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-[#4F2FDA] to-[#FF6B2C]"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-[22px] border border-[#E4E7F0] bg-white p-6">
                <h2 className="font-heading text-lg font-bold text-[#0B102D]">
                  Quick Links &amp; SEO Endpoints
                </h2>
                <ul className="mt-4 space-y-2.5 text-[14px]">
                  {[
                    { label: "Services Directory (/services)", href: "/services" },
                    { label: "Portfolio / Our Works (/work)", href: "/work" },
                    { label: "Free Consultation Form (/contact)", href: "/contact" },
                    { label: "Dynamic XML Sitemap (/sitemap.xml)", href: "/sitemap.xml" },
                    { label: "Robots Directives (/robots.txt)", href: "/robots.txt" },
                  ].map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        target="_blank"
                        className="flex items-center justify-between rounded-xl border border-[#E4E7F0] bg-[#F7F8FA] px-4 py-2.5 font-medium text-[#162038] transition hover:border-[#4F2FDA]/40 hover:bg-white"
                      >
                        <span>{item.label}</span>
                        <ExternalLink className="h-3.5 w-3.5 text-[#4F2FDA]" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {tab === "services" && (
          <ServicesManager
            services={snapshot.services}
            onChange={(services) =>
              setSnapshot((prev) => ({ ...prev, services, updatedAt: new Date().toISOString() }))
            }
            notify={notify}
          />
        )}

        {tab === "projects" && (
          <ProjectsManager
            projects={snapshot.projects}
            onChange={(projects) =>
              setSnapshot((prev) => ({ ...prev, projects, updatedAt: new Date().toISOString() }))
            }
            notify={notify}
          />
        )}

        {tab === "leads" && (
          <LeadsManager
            leads={snapshot.leads}
            onChange={(leads) =>
              setSnapshot((prev) => ({ ...prev, leads, updatedAt: new Date().toISOString() }))
            }
            notify={notify}
          />
        )}

        {tab === "contact" && (
          <ContactManager
            contact={snapshot.contact}
            onSaveContact={(contact) =>
              setSnapshot((prev) => ({ ...prev, contact, updatedAt: new Date().toISOString() }))
            }
            onReplaceAll={(nextSnapshot, nextStorage) => {
              setSnapshot(nextSnapshot);
              setStorage(nextStorage);
            }}
            notify={notify}
          />
        )}
      </div>

      {/* Toast */}
      {toast && (
        <div
          role="status"
          className={cn(
            "fixed bottom-5 right-5 z-50 flex max-w-md items-center gap-2.5 rounded-2xl border px-4 py-3 text-[13.5px] font-medium shadow-xl",
            toast.type === "success"
              ? "border-emerald-200 bg-emerald-50 text-emerald-950"
              : "border-red-200 bg-red-50 text-red-950"
          )}
        >
          {toast.type === "success" ? (
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
          ) : (
            <AlertCircle className="h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
          )}
          <span>{toast.message}</span>
          <button
            type="button"
            onClick={() => setToast(null)}
            aria-label="Dismiss notification"
            className="ml-1 opacity-60 hover:opacity-100 cursor-pointer"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
