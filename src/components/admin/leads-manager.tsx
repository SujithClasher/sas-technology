"use client";

import { useState } from "react";
import {
  Download,
  Inbox,
  Loader2,
  Mail,
  MessageCircle,
  Phone,
  Search,
  Trash2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/form-controls";
import {
  LEAD_STATUS_OPTIONS,
  type LeadRecord,
  type LeadStatus,
} from "@/lib/cms-types";
import { cn } from "@/lib/utils";

const STATUS_BADGE: Record<LeadStatus, string> = {
  new: "bg-blue-50 text-blue-700 border-blue-200",
  contacted: "bg-amber-50 text-amber-800 border-amber-200",
  qualified: "bg-[#F3F1FF] text-[#4F2FDA] border-[#D8D3FF]",
  won: "bg-emerald-50 text-emerald-700 border-emerald-200",
  closed: "bg-slate-100 text-slate-600 border-slate-200",
};

function escapeCsvCell(value: string) {
  const safe = /^[=+\-@\t\r]/.test(value) ? `'${value}` : value;
  return `"${safe.replace(/"/g, '""')}"`;
}

export function LeadsManager({
  leads,
  onChange,
  notify,
}: {
  leads: LeadRecord[];
  onChange: (next: LeadRecord[]) => void;
  notify: (type: "success" | "error", msg: string) => void;
}) {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | LeadStatus>("all");
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [notesDraft, setNotesDraft] = useState<Record<string, string>>({});

  const filtered = leads.filter((lead) => {
    if (statusFilter !== "all" && lead.status !== statusFilter) return false;
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return (
      lead.name.toLowerCase().includes(q) ||
      lead.email.toLowerCase().includes(q) ||
      lead.phone.toLowerCase().includes(q) ||
      lead.service.toLowerCase().includes(q) ||
      lead.message.toLowerCase().includes(q)
    );
  });

  async function patchLead(id: string, patch: { status?: LeadStatus; notes?: string }) {
    setUpdatingId(id);
    try {
      const res = await fetch(`/api/leads/${encodeURIComponent(id)}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(patch),
      });
      const data = (await res.json()) as { lead?: LeadRecord; error?: string };
      if (!res.ok || !data.lead) {
        notify("error", data.error || "Could not update lead.");
        return;
      }
      onChange(leads.map((l) => (l.id === id ? data.lead! : l)));
      notify("success", "Lead updated.");
    } catch {
      notify("error", "Network error while updating lead.");
    } finally {
      setUpdatingId(null);
    }
  }

  async function handleDelete(lead: LeadRecord) {
    if (!window.confirm(`Delete lead from "${lead.name}"?`)) return;
    setUpdatingId(lead.id);
    try {
      const res = await fetch(`/api/leads/${encodeURIComponent(lead.id)}`, {
        method: "DELETE",
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        notify("error", data.error || "Could not delete lead.");
        return;
      }
      onChange(leads.filter((l) => l.id !== lead.id));
      notify("success", `Removed lead from ${lead.name}.`);
    } catch {
      notify("error", "Network error while deleting lead.");
    } finally {
      setUpdatingId(null);
    }
  }

  function exportCsv() {
    const header = [
      "Date",
      "Name",
      "Phone",
      "Email",
      "Service",
      "Status",
      "Source",
      "Message",
      "Notes",
    ];
    const rows = filtered.map((l) => [
      new Date(l.createdAt).toISOString(),
      l.name,
      l.phone,
      l.email,
      l.service,
      l.status,
      l.source || "",
      l.message,
      l.notes,
    ]);
    const csv = [header, ...rows]
      .map((row) => row.map((cell) => escapeCsvCell(String(cell ?? ""))).join(","))
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `sas-it-leads-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-5">
      {/* KPI strip */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
        <div className="rounded-[18px] border border-[#E4E7F0] bg-white p-4">
          <p className="text-[12px] text-[#525B6F]">Total Leads</p>
          <p className="mt-1 font-heading text-2xl font-bold text-[#0B102D]">{leads.length}</p>
        </div>
        {LEAD_STATUS_OPTIONS.slice(0, 4).map((opt) => (
          <div key={opt.value} className="rounded-[18px] border border-[#E4E7F0] bg-white p-4">
            <p className="text-[12px] text-[#525B6F]">{opt.label}</p>
            <p className="mt-1 font-heading text-2xl font-bold text-[#0B102D]">
              {leads.filter((l) => l.status === opt.value).length}
            </p>
          </div>
        ))}
      </div>

      {/* Toolbar */}
      <div className="flex flex-col gap-3 rounded-[22px] border border-[#E4E7F0] bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1 sm:max-w-sm">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7487]"
              aria-hidden="true"
            />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search name, phone, service..."
              className="h-10 pl-10 text-[14px]"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as "all" | LeadStatus)}
            aria-label="Filter leads by status"
            className="h-10 rounded-[14px] border border-[#D8DDE9] bg-white px-3.5 text-[14px] text-[#0B102D] focus:border-[#4F2FDA] focus:outline-none"
          >
            <option value="all">All Statuses ({leads.length})</option>
            {LEAD_STATUS_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label} ({leads.filter((l) => l.status === opt.value).length})
              </option>
            ))}
          </select>
        </div>

        <Button
          onClick={exportCsv}
          disabled={filtered.length === 0}
          variant="outlineLight"
          size="default"
          className="shrink-0"
        >
          <Download className="h-4 w-4" aria-hidden="true" />
          Export CSV
        </Button>
      </div>

      {/* List */}
      {filtered.length === 0 ? (
        <div className="rounded-[22px] border border-[#E4E7F0] bg-white px-6 py-16 text-center">
          <Inbox className="mx-auto h-9 w-9 text-[#98A4BF]" aria-hidden="true" />
          <p className="mt-3 font-heading text-lg font-bold text-[#0B102D]">
            {leads.length === 0 ? "No inquiries received yet" : "No leads match this filter"}
          </p>
          <p className="mt-1 text-[14px] text-[#525B6F]">
            Every submission from the Home, Contact, and 40 Service consultation forms appears here automatically.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((lead) => {
            const draftNote = notesDraft[lead.id] ?? lead.notes;
            const waNumber = lead.phone.replace(/\D/g, "");
            const waLink = waNumber
              ? `https://wa.me/${waNumber}?text=${encodeURIComponent(
                  `Hi ${lead.name}, thanks for contacting Sas It Technology regarding ${lead.service}.`
                )}`
              : null;

            return (
              <div
                key={lead.id}
                className="rounded-[22px] border border-[#E4E7F0] bg-white p-5 shadow-[0_14px_38px_-28px_rgba(7,15,36,0.18)]"
              >
                <div className="flex flex-col justify-between gap-4 border-b border-[#ECEFF6] pb-4 lg:flex-row lg:items-start">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-heading text-lg font-bold text-[#0B102D]">
                        {lead.name}
                      </h3>
                      <span
                        className={cn(
                          "rounded-full border px-2.5 py-0.5 text-[11.5px] font-semibold capitalize",
                          STATUS_BADGE[lead.status]
                        )}
                      >
                        {lead.status}
                      </span>
                      <span className="rounded-full bg-[#F1F3F9] px-2.5 py-0.5 text-[11.5px] font-medium text-[#3B4457]">
                        {lead.service}
                      </span>
                    </div>
                    <p className="text-[12.5px] text-[#525B6F]">
                      {new Date(lead.createdAt).toLocaleString("en-IN", {
                        dateStyle: "medium",
                        timeStyle: "short",
                      })}{" "}
                      &middot; {lead.source || "Website Form"}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <select
                      aria-label={`Change status for ${lead.name}`}
                      value={lead.status}
                      disabled={updatingId === lead.id}
                      onChange={(e) =>
                        patchLead(lead.id, { status: e.target.value as LeadStatus })
                      }
                      className="h-9 rounded-xl border border-[#D8DDE9] bg-white px-3 text-[13px] font-medium text-[#0B102D] focus:border-[#4F2FDA] focus:outline-none"
                    >
                      {LEAD_STATUS_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                    <a
                      href={`tel:${lead.phone.replace(/[^\d+]/g, "")}`}
                      className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-[#E4E7F0] bg-[#F7F8FA] px-3 text-[13px] font-medium text-[#0B102D] hover:bg-white"
                    >
                      <Phone className="h-3.5 w-3.5 text-[#C2410C]" aria-hidden="true" />
                      {lead.phone}
                    </a>
                    {waLink && (
                      <a
                        href={waLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3 text-[13px] font-medium text-emerald-800 hover:bg-emerald-100"
                      >
                        <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        WhatsApp
                      </a>
                    )}
                    <a
                      href={`mailto:${lead.email}`}
                      className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-[#E4E7F0] bg-[#F7F8FA] px-3 text-[13px] font-medium text-[#0B102D] hover:bg-white"
                    >
                      <Mail className="h-3.5 w-3.5 text-[#4F2FDA]" aria-hidden="true" />
                      Email
                    </a>
                    <button
                      type="button"
                      disabled={updatingId === lead.id}
                      onClick={() => handleDelete(lead)}
                      title="Delete lead"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#E4E7F0] text-[#4B5568] hover:border-red-300 hover:bg-red-50 hover:text-red-700 cursor-pointer disabled:opacity-50"
                    >
                      {updatingId === lead.id ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                      ) : (
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </div>

                <div className="mt-4 grid gap-4 lg:grid-cols-12">
                  <div className="lg:col-span-7">
                    <p className="text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#525B6F]">
                      Inquiry Message ({lead.email})
                    </p>
                    <p className="mt-1.5 whitespace-pre-wrap rounded-xl bg-[#F7F8FA] p-3.5 text-[14px] leading-relaxed text-[#162038]">
                      {lead.message}
                    </p>
                  </div>
                  <div className="space-y-2 lg:col-span-5">
                    <p className="text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#525B6F]">
                      Internal Follow-Up Notes
                    </p>
                    <Textarea
                      className="min-h-[82px] text-[13.5px]"
                      value={draftNote}
                      onChange={(e) =>
                        setNotesDraft((prev) => ({ ...prev, [lead.id]: e.target.value }))
                      }
                      placeholder="Add call notes, quote sent, next callback date..."
                    />
                    <Button
                      size="sm"
                      variant="violet"
                      disabled={updatingId === lead.id || draftNote === lead.notes}
                      onClick={() => patchLead(lead.id, { notes: draftNote })}
                    >
                      Save Notes
                    </Button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
