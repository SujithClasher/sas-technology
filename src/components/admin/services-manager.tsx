"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  ExternalLink,
  Layers,
  Loader2,
  Pencil,
  Plus,
  Search,
  Trash2,
  X,
} from "lucide-react";
import { ServiceIcon } from "@/components/brand/service-icon";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/form-controls";
import {
  SERVICE_GROUP_ORDER,
  SERVICE_GROUPS,
  SERVICE_ICON_NAMES,
  type ServiceFaq,
  type ServiceGroup,
  type ServiceIconName,
  type ServiceItem,
} from "@/data/services";
import { slugify } from "@/lib/validation";
import { cn } from "@/lib/utils";

const DEFAULT_STEPS = [
  {
    step: "01",
    title: "Discovery & Audit",
    detail: "We review goals, current setup, competitors, and target audience before finalizing scope.",
  },
  {
    step: "02",
    title: "Strategy & Blueprint",
    detail: "Clear deliverables, timelines, milestones, and reporting criteria are aligned upfront.",
  },
  {
    step: "03",
    title: "Execution & QA",
    detail: "Our team builds, configures, optimizes, and verifies everything prior to launch.",
  },
  {
    step: "04",
    title: "Reporting & Iteration",
    detail: "We share plain-English progress updates and refine priorities from real data.",
  },
];

function emptyService(): ServiceItem {
  return {
    slug: "",
    name: "",
    shortName: "",
    group: "marketing",
    legacyUrls: [],
    tagline: "",
    excerpt: "",
    heroDescription: "",
    overview: "",
    problem: "",
    deliverables: [""],
    process: DEFAULT_STEPS.map((s) => ({ ...s })),
    faqs: [{ question: "", answer: "" }],
    relatedSlugs: [],
    icon: "layers",
    featured: false,
    seoTitle: "",
    seoDescription: "",
    seoKeywords: [],
  };
}

export function ServicesManager({
  services,
  onChange,
  notify,
}: {
  services: ServiceItem[];
  onChange: (next: ServiceItem[]) => void;
  notify: (type: "success" | "error", msg: string) => void;
}) {
  const [query, setQuery] = useState("");
  const [groupFilter, setGroupFilter] = useState<"all" | ServiceGroup>("all");
  const [editing, setEditing] = useState<ServiceItem | null>(null);
  const [originalSlug, setOriginalSlug] = useState<string | null>(null);
  const [slugTouched, setSlugTouched] = useState(false);
  const [saving, setSaving] = useState(false);
  const [deletingSlug, setDeletingSlug] = useState<string | null>(null);
  const [deliverablesText, setDeliverablesText] = useState("");
  const [keywordsText, setKeywordsText] = useState("");

  const filtered = services.filter((s) => {
    if (groupFilter !== "all" && s.group !== groupFilter) return false;
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return (
      s.name.toLowerCase().includes(q) ||
      s.slug.toLowerCase().includes(q) ||
      s.tagline.toLowerCase().includes(q)
    );
  });

  function openNew() {
    const draft = emptyService();
    setEditing(draft);
    setOriginalSlug(null);
    setSlugTouched(false);
    setDeliverablesText("");
    setKeywordsText("");
  }

  function openEdit(service: ServiceItem) {
    setEditing(structuredClone(service));
    setOriginalSlug(service.slug);
    setSlugTouched(true);
    setDeliverablesText(service.deliverables.join("\n"));
    setKeywordsText((service.seoKeywords ?? []).join(", "));
  }

  function closeEditor() {
    setEditing(null);
    setOriginalSlug(null);
  }

  async function handleSave(e: FormEvent) {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);

    const deliverables = deliverablesText
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean);

    const seoKeywords = keywordsText
      .split(",")
      .map((k) => k.trim())
      .filter(Boolean);

    const faqs: ServiceFaq[] = editing.faqs
      .map((f) => ({ question: f.question.trim(), answer: f.answer.trim() }))
      .filter((f) => f.question && f.answer);

    const payload: ServiceItem = {
      ...editing,
      slug: editing.slug.trim() || slugify(editing.name),
      shortName: editing.shortName.trim() || editing.name.trim().slice(0, 40),
      deliverables,
      faqs,
      seoKeywords,
      seoTitle: editing.seoTitle?.trim() || undefined,
      seoDescription: editing.seoDescription?.trim() || undefined,
      overview: editing.overview?.trim() || undefined,
    };

    try {
      const url = originalSlug
        ? `/api/services/${encodeURIComponent(originalSlug)}`
        : "/api/services";
      const method = originalSlug ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as { service?: ServiceItem; error?: string };
      if (!res.ok || !data.service) {
        notify("error", data.error || "Failed to save service.");
        return;
      }

      const saved = data.service;
      if (originalSlug) {
        onChange(services.map((s) => (s.slug === originalSlug ? saved : s)));
        notify("success", `Updated "${saved.name}" and its live SEO page.`);
      } else {
        onChange([...services, saved]);
        notify("success", `Created "${saved.name}" at /services/${saved.slug}.`);
      }
      closeEditor();
    } catch {
      notify("error", "Network error while saving service.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(service: ServiceItem) {
    if (!window.confirm(`Delete "${service.name}" (/services/${service.slug})?`)) return;
    setDeletingSlug(service.slug);
    try {
      const res = await fetch(`/api/services/${encodeURIComponent(service.slug)}`, {
        method: "DELETE",
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        notify("error", data.error || "Failed to delete service.");
        return;
      }
      onChange(
        services
          .filter((s) => s.slug !== service.slug)
          .map((s) => ({
            ...s,
            relatedSlugs: s.relatedSlugs.filter((rel) => rel !== service.slug),
          }))
      );
      notify("success", `Deleted "${service.name}".`);
    } catch {
      notify("error", "Network error while deleting service.");
    } finally {
      setDeletingSlug(null);
    }
  }

  return (
    <div className="space-y-5">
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
              placeholder="Search services or slug..."
              className="h-10 pl-10 text-[14px]"
            />
          </div>
          <select
            value={groupFilter}
            onChange={(e) => setGroupFilter(e.target.value as "all" | ServiceGroup)}
            aria-label="Filter services by group"
            className="h-10 rounded-[14px] border border-[#D8DDE9] bg-white px-3.5 text-[14px] text-[#0B102D] focus:border-[#4F2FDA] focus:outline-none focus:ring-4 focus:ring-[#4F2FDA]/12"
          >
            <option value="all">All Categories ({services.length})</option>
            {SERVICE_GROUP_ORDER.map((g) => (
              <option key={g} value={g}>
                {SERVICE_GROUPS[g].label} ({services.filter((s) => s.group === g).length})
              </option>
            ))}
          </select>
        </div>

        <Button onClick={openNew} variant="cta" size="default" className="shrink-0">
          <Plus className="h-4 w-4" aria-hidden="true" />
          Add New Service
        </Button>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-[22px] border border-[#E4E7F0] bg-white shadow-[0_14px_40px_-28px_rgba(7,15,36,0.18)]">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-[14px]">
            <thead className="border-b border-[#E4E7F0] bg-[#F7F8FA] text-[12px] font-semibold uppercase tracking-[0.06em] text-[#525B6F]">
              <tr>
                <th className="px-5 py-3.5">Service</th>
                <th className="px-4 py-3.5">Category</th>
                <th className="px-4 py-3.5">URL Slug</th>
                <th className="px-4 py-3.5">SEO</th>
                <th className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#ECEFF6]">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-[#525B6F]">
                    <Layers className="mx-auto h-7 w-7 text-[#98A4BF]" aria-hidden="true" />
                    <p className="mt-2 font-medium">No matching services found.</p>
                  </td>
                </tr>
              ) : (
                filtered.map((service) => (
                  <tr key={service.slug} className="hover:bg-[#FAFBFD]">
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F3F1FF] text-[#4F2FDA]">
                          <ServiceIcon name={service.icon} className="h-4 w-4" />
                        </span>
                        <div className="min-w-0">
                          <p className="font-heading font-semibold text-[#0B102D]">
                            {service.name}
                          </p>
                          <p className="line-clamp-1 max-w-xs text-[12.5px] text-[#525B6F]">
                            {service.tagline}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <span
                        className={cn(
                          "inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-[11.5px] font-semibold",
                          SERVICE_GROUPS[service.group].accent === "orange"
                            ? "bg-[#FFF1EB] text-[#C2410C]"
                            : "bg-[#F3F1FF] text-[#4F2FDA]"
                        )}
                      >
                        {SERVICE_GROUPS[service.group].shortLabel}
                      </span>
                    </td>
                    <td className="px-4 py-3.5">
                      <code className="rounded-lg bg-[#F1F3F9] px-2 py-1 text-[12px] text-[#3B4457]">
                        /services/{service.slug}
                      </code>
                    </td>
                    <td className="px-4 py-3.5 text-[12.5px] text-[#525B6F]">
                      {service.seoTitle || service.seoDescription ? (
                        <span className="font-semibold text-emerald-700">Custom SEO</span>
                      ) : (
                        <span>Auto</span>
                      )}
                      {service.featured && (
                        <span className="ml-2 rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-semibold text-amber-800">
                          Featured
                        </span>
                      )}
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center justify-end gap-1.5">
                        <Link
                          href={`/services/${service.slug}`}
                          target="_blank"
                          title="Open live page"
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E4E7F0] text-[#4B5568] transition hover:border-[#4F2FDA] hover:text-[#4F2FDA]"
                        >
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                        <button
                          type="button"
                          onClick={() => openEdit(service)}
                          title="Edit service"
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E4E7F0] text-[#4B5568] transition hover:border-[#4F2FDA] hover:text-[#4F2FDA] cursor-pointer"
                        >
                          <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          disabled={deletingSlug === service.slug}
                          onClick={() => handleDelete(service)}
                          title="Delete service"
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E4E7F0] text-[#4B5568] transition hover:border-red-300 hover:bg-red-50 hover:text-red-700 cursor-pointer disabled:opacity-50"
                        >
                          {deletingSlug === service.slug ? (
                            <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                          ) : (
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Editor */}
      {editing && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={originalSlug ? "Edit service" : "Add new service"}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#070F24]/60 p-4 backdrop-blur-sm"
        >
          <div className="flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-[24px] bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#E4E7F0] px-6 py-4">
              <div>
                <h2 className="font-heading text-xl font-bold text-[#0B102D]">
                  {originalSlug ? `Edit: ${editing.name}` : "Create New Service Page"}
                </h2>
                <p className="text-[12.5px] text-[#525B6F]">
                  Automatically publishes a dedicated SEO page at /services/{editing.slug || "..."}
                </p>
              </div>
              <button
                type="button"
                onClick={closeEditor}
                aria-label="Close editor"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E4E7F0] text-[#4B5568] hover:bg-[#F7F8FA] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <form onSubmit={handleSave} className="flex-1 space-y-5 overflow-y-auto px-6 py-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="svc-name">Service Name *</Label>
                  <Input
                    id="svc-name"
                    required
                    value={editing.name}
                    onChange={(e) => {
                      const name = e.target.value;
                      setEditing((prev) =>
                        prev
                          ? {
                              ...prev,
                              name,
                              slug: slugTouched ? prev.slug : slugify(name),
                            }
                          : null
                      );
                    }}
                    placeholder="e.g. Blinkit Account Management"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="svc-slug">URL Slug *</Label>
                  <Input
                    id="svc-slug"
                    required
                    value={editing.slug}
                    onChange={(e) => {
                      setSlugTouched(true);
                      setEditing((prev) =>
                        prev ? { ...prev, slug: slugify(e.target.value) } : null
                      );
                    }}
                    placeholder="blinkit-account-management"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div className="space-y-1.5">
                  <Label htmlFor="svc-short">Short Name *</Label>
                  <Input
                    id="svc-short"
                    required
                    value={editing.shortName}
                    onChange={(e) =>
                      setEditing((prev) => (prev ? { ...prev, shortName: e.target.value } : null))
                    }
                    placeholder="Blinkit Management"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="svc-group">Category *</Label>
                  <select
                    id="svc-group"
                    value={editing.group}
                    onChange={(e) =>
                      setEditing((prev) =>
                        prev ? { ...prev, group: e.target.value as ServiceGroup } : null
                      )
                    }
                    className="flex h-12 w-full rounded-[14px] border border-[#D8DDE9] bg-white px-3.5 text-[14.5px] text-[#0B102D] focus:border-[#4F2FDA] focus:outline-none focus:ring-4 focus:ring-[#4F2FDA]/12"
                  >
                    {SERVICE_GROUP_ORDER.map((g) => (
                      <option key={g} value={g}>
                        {SERVICE_GROUPS[g].label}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="svc-icon">Icon</Label>
                  <div className="flex items-center gap-2">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] border border-[#E4E7F0] bg-[#F3F1FF] text-[#4F2FDA]">
                      <ServiceIcon name={editing.icon} className="h-5 w-5" />
                    </span>
                    <select
                      id="svc-icon"
                      value={editing.icon}
                      onChange={(e) =>
                        setEditing((prev) =>
                          prev ? { ...prev, icon: e.target.value as ServiceIconName } : null
                        )
                      }
                      className="flex h-12 w-full rounded-[14px] border border-[#D8DDE9] bg-white px-3 text-[14px] text-[#0B102D] focus:border-[#4F2FDA] focus:outline-none"
                    >
                      {SERVICE_ICON_NAMES.map((icon) => (
                        <option key={icon} value={icon}>
                          {icon}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <label className="inline-flex items-center gap-2.5 text-[14px] font-medium text-[#0B102D] cursor-pointer">
                <input
                  type="checkbox"
                  checked={Boolean(editing.featured)}
                  onChange={(e) =>
                    setEditing((prev) => (prev ? { ...prev, featured: e.target.checked } : null))
                  }
                  className="h-4 w-4 rounded accent-[#4F2FDA]"
                />
                Mark as featured service
              </label>

              <div className="space-y-1.5">
                <Label htmlFor="svc-tagline">Tagline *</Label>
                <Input
                  id="svc-tagline"
                  required
                  value={editing.tagline}
                  onChange={(e) =>
                    setEditing((prev) => (prev ? { ...prev, tagline: e.target.value } : null))
                  }
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="svc-excerpt">Card Excerpt *</Label>
                <Textarea
                  id="svc-excerpt"
                  required
                  className="min-h-[76px]"
                  value={editing.excerpt}
                  onChange={(e) =>
                    setEditing((prev) => (prev ? { ...prev, excerpt: e.target.value } : null))
                  }
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="svc-hero">Hero Description *</Label>
                <Textarea
                  id="svc-hero"
                  required
                  className="min-h-[90px]"
                  value={editing.heroDescription}
                  onChange={(e) =>
                    setEditing((prev) =>
                      prev ? { ...prev, heroDescription: e.target.value } : null
                    )
                  }
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="svc-overview">SEO Overview Section (optional)</Label>
                <Textarea
                  id="svc-overview"
                  className="min-h-[95px]"
                  value={editing.overview ?? ""}
                  onChange={(e) =>
                    setEditing((prev) => (prev ? { ...prev, overview: e.target.value } : null))
                  }
                  placeholder="Rich keyword-natural paragraph displayed beneath the hero section..."
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="svc-problem">Challenge / Problem Copy *</Label>
                <Textarea
                  id="svc-problem"
                  required
                  className="min-h-[84px]"
                  value={editing.problem}
                  onChange={(e) =>
                    setEditing((prev) => (prev ? { ...prev, problem: e.target.value } : null))
                  }
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="svc-deliverables">Deliverables (one per line) *</Label>
                <Textarea
                  id="svc-deliverables"
                  required
                  className="min-h-[110px]"
                  value={deliverablesText}
                  onChange={(e) => setDeliverablesText(e.target.value)}
                  placeholder={"Onboarding & compliance review\nKeyword-rich catalog setup\nWeekly performance reporting"}
                />
              </div>

              {/* SEO Metadata Box */}
              <div className="space-y-3 rounded-[18px] border border-[#D8D3FF] bg-[#F7F6FF] p-4">
                <p className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[#4F2FDA]">
                  SEO Metadata
                </p>
                <div className="space-y-1.5">
                  <Label htmlFor="svc-seo-title">SEO Meta Title</Label>
                  <Input
                    id="svc-seo-title"
                    value={editing.seoTitle ?? ""}
                    onChange={(e) =>
                      setEditing((prev) => (prev ? { ...prev, seoTitle: e.target.value } : null))
                    }
                    placeholder="Defaults to: [Service Name] in Noida & India"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="svc-seo-desc">SEO Meta Description</Label>
                  <Textarea
                    id="svc-seo-desc"
                    className="min-h-[72px]"
                    value={editing.seoDescription ?? ""}
                    onChange={(e) =>
                      setEditing((prev) =>
                        prev ? { ...prev, seoDescription: e.target.value } : null
                      )
                    }
                    placeholder="150–160 characters summarizing the service for Google Search..."
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="svc-seo-kw">SEO Keywords (comma-separated)</Label>
                  <Input
                    id="svc-seo-kw"
                    value={keywordsText}
                    onChange={(e) => setKeywordsText(e.target.value)}
                    placeholder="swiggy account management, restaurant onboarding"
                  />
                </div>
              </div>

              {/* FAQs */}
              <div className="space-y-3 rounded-[18px] border border-[#E4E7F0] bg-[#F7F8FA] p-4">
                <div className="flex items-center justify-between">
                  <p className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[#0B102D]">
                    FAQs ({editing.faqs.length})
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      setEditing((prev) =>
                        prev
                          ? { ...prev, faqs: [...prev.faqs, { question: "", answer: "" }] }
                          : null
                      )
                    }
                    className="text-[12.5px] font-semibold text-[#4F2FDA] hover:underline cursor-pointer"
                  >
                    + Add FAQ
                  </button>
                </div>
                {editing.faqs.map((faq, idx) => (
                  <div key={idx} className="space-y-2 rounded-xl border border-[#E4E7F0] bg-white p-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11.5px] font-semibold text-[#525B6F]">
                        FAQ #{idx + 1}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setEditing((prev) =>
                            prev
                              ? { ...prev, faqs: prev.faqs.filter((_, i) => i !== idx) }
                              : null
                          )
                        }
                        className="text-[12px] text-red-600 hover:underline cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                    <Input
                      placeholder="Question"
                      value={faq.question}
                      onChange={(e) =>
                        setEditing((prev) =>
                          prev
                            ? {
                                ...prev,
                                faqs: prev.faqs.map((f, i) =>
                                  i === idx ? { ...f, question: e.target.value } : f
                                ),
                              }
                            : null
                        )
                      }
                    />
                    <Textarea
                      className="min-h-[68px]"
                      placeholder="Answer"
                      value={faq.answer}
                      onChange={(e) =>
                        setEditing((prev) =>
                          prev
                            ? {
                                ...prev,
                                faqs: prev.faqs.map((f, i) =>
                                  i === idx ? { ...f, answer: e.target.value } : f
                                ),
                              }
                            : null
                        )
                      }
                    />
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-end gap-3 border-t border-[#E4E7F0] pt-4">
                <Button type="button" variant="outlineLight" onClick={closeEditor}>
                  Cancel
                </Button>
                <Button type="submit" variant="cta" disabled={saving}>
                  {saving ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      Saving...
                    </>
                  ) : originalSlug ? (
                    "Save Service Changes"
                  ) : (
                    "Publish Service Page"
                  )}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
