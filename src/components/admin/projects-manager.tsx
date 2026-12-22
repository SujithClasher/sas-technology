"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  ExternalLink,
  FolderKanban,
  Loader2,
  Pencil,
  Plus,
  Search,
  Trash2,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/form-controls";
import { SafeProjectImage } from "@/components/ui/safe-project-image";
import {
  ALL_WORK_CATEGORIES,
  type WorkCategory,
  type WorkProject,
} from "@/data/work";
import { slugify } from "@/lib/validation";

const SURFACE_TINTS = [
  { label: "Indigo & Cream", value: "from-[#FFFBEB] via-[#F7F8FA] to-[#EEF2FF]" },
  { label: "Sunset & Slate", value: "from-[#FFF7ED] via-[#F7F8FA] to-[#F1F5F9]" },
  { label: "Rose & Indigo", value: "from-[#FDF2F8] via-[#F7F8FA] to-[#EEF2FF]" },
  { label: "Violet & Mint", value: "from-[#EEF2FF] via-[#F7F8FA] to-[#ECFDF5]" },
];

function emptyProject(): WorkProject {
  return {
    slug: "",
    title: "",
    shortTitle: "",
    category: "Web Development",
    tags: ["Website"],
    summary: "",
    challenge: "",
    solution: "",
    deliverables: [""],
    primaryImage: {
      src: "/images/work/growtek/screen-1.png",
      alt: "Project preview screenshot",
      width: 500,
      height: 650,
    },
    secondaryImage: {
      src: "/images/work/growtek/screen-2.png",
      alt: "Project secondary screen",
      width: 500,
      height: 650,
    },
    gallery: [],
    accentColor: "#4F2FDA",
    surfaceTint: SURFACE_TINTS[3].value,
    liveUrl: "",
    confirmNote: "",
  };
}

export function ProjectsManager({
  projects,
  onChange,
  notify,
}: {
  projects: WorkProject[];
  onChange: (next: WorkProject[]) => void;
  notify: (type: "success" | "error", msg: string) => void;
}) {
  const [query, setQuery] = useState("");
  const [catFilter, setCatFilter] = useState<"All" | WorkCategory>("All");
  const [editing, setEditing] = useState<WorkProject | null>(null);
  const [originalSlug, setOriginalSlug] = useState<string | null>(null);
  const [slugTouched, setSlugTouched] = useState(false);
  const [tagsText, setTagsText] = useState("");
  const [deliverablesText, setDeliverablesText] = useState("");
  const [saving, setSaving] = useState(false);
  const [deletingSlug, setDeletingSlug] = useState<string | null>(null);

  const filtered = projects.filter((p) => {
    if (catFilter !== "All" && p.category !== catFilter) return false;
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return (
      p.title.toLowerCase().includes(q) ||
      p.slug.toLowerCase().includes(q) ||
      p.summary.toLowerCase().includes(q)
    );
  });

  function openNew() {
    const draft = emptyProject();
    setEditing(draft);
    setOriginalSlug(null);
    setSlugTouched(false);
    setTagsText("Website");
    setDeliverablesText("");
  }

  function openEdit(project: WorkProject) {
    setEditing(structuredClone(project));
    setOriginalSlug(project.slug);
    setSlugTouched(true);
    setTagsText(project.tags.join(", "));
    setDeliverablesText(project.deliverables.join("\n"));
  }

  function closeEditor() {
    setEditing(null);
    setOriginalSlug(null);
  }

  async function handleSave(e: FormEvent) {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);

    const tags = tagsText
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);

    const deliverables = deliverablesText
      .split("\n")
      .map((d) => d.trim())
      .filter(Boolean);

    const payload: WorkProject = {
      ...editing,
      slug: editing.slug.trim() || slugify(editing.title),
      shortTitle: editing.shortTitle.trim() || editing.title.trim().slice(0, 24),
      tags,
      deliverables,
      liveUrl: editing.liveUrl?.trim() || undefined,
      confirmNote: editing.confirmNote?.trim() || undefined,
      gallery: editing.gallery.filter((g) => g.src.trim().length > 0),
    };

    try {
      const url = originalSlug
        ? `/api/projects/${encodeURIComponent(originalSlug)}`
        : "/api/projects";
      const method = originalSlug ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as { project?: WorkProject; error?: string };
      if (!res.ok || !data.project) {
        notify("error", data.error || "Failed to save project.");
        return;
      }

      const saved = data.project;
      if (originalSlug) {
        onChange(projects.map((p) => (p.slug === originalSlug ? saved : p)));
        notify("success", `Updated project "${saved.title}".`);
      } else {
        onChange([...projects, saved]);
        notify("success", `Published "${saved.title}" at /work/${saved.slug}.`);
      }
      closeEditor();
    } catch {
      notify("error", "Network error while saving project.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(project: WorkProject) {
    if (!window.confirm(`Delete project "${project.title}" (/work/${project.slug})?`)) return;
    setDeletingSlug(project.slug);
    try {
      const res = await fetch(`/api/projects/${encodeURIComponent(project.slug)}`, {
        method: "DELETE",
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        notify("error", data.error || "Failed to delete project.");
        return;
      }
      onChange(projects.filter((p) => p.slug !== project.slug));
      notify("success", `Deleted "${project.title}".`);
    } catch {
      notify("error", "Network error while deleting project.");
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
              placeholder="Search projects..."
              className="h-10 pl-10 text-[14px]"
            />
          </div>
          <select
            value={catFilter}
            onChange={(e) => setCatFilter(e.target.value as "All" | WorkCategory)}
            aria-label="Filter projects by category"
            className="h-10 rounded-[14px] border border-[#D8DDE9] bg-white px-3.5 text-[14px] text-[#0B102D] focus:border-[#4F2FDA] focus:outline-none"
          >
            <option value="All">All Categories ({projects.length})</option>
            {ALL_WORK_CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c} ({projects.filter((p) => p.category === c).length})
              </option>
            ))}
          </select>
        </div>

        <Button onClick={openNew} variant="cta" size="default" className="shrink-0">
          <Plus className="h-4 w-4" aria-hidden="true" />
          Add New Project
        </Button>
      </div>

      {/* Cards Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-[22px] border border-[#E4E7F0] bg-white px-6 py-14 text-center text-[#525B6F]">
          <FolderKanban className="mx-auto h-8 w-8 text-[#98A4BF]" aria-hidden="true" />
          <p className="mt-2 font-medium">No matching projects found.</p>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          {filtered.map((project) => (
            <div
              key={project.slug}
              className="flex flex-col overflow-hidden rounded-[22px] border border-[#E4E7F0] bg-white shadow-[0_14px_38px_-28px_rgba(7,15,36,0.2)]"
            >
              <div className="flex items-start gap-4 p-5">
                <div className="h-24 w-20 shrink-0 overflow-hidden rounded-xl border border-[#E4E7F0] bg-[#F7F8FA]">
                  <SafeProjectImage
                    src={project.primaryImage.src}
                    alt={project.primaryImage.alt}
                    width={80}
                    height={96}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E4E7F0] bg-[#F7F8FA] px-2.5 py-0.5 text-[11.5px] font-semibold text-[#0B102D]">
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: project.accentColor }}
                        aria-hidden="true"
                      />
                      {project.category}
                    </span>
                    <code className="text-[11.5px] text-[#525B6F]">/work/{project.slug}</code>
                  </div>
                  <h3 className="mt-2 font-heading text-lg font-bold text-[#0B102D]">
                    {project.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-[13.5px] text-[#4B5568]">
                    {project.summary}
                  </p>
                </div>
              </div>

              <div className="mt-auto flex items-center justify-between border-t border-[#ECEFF6] bg-[#FAFBFD] px-5 py-3">
                <span className="text-[12.5px] text-[#525B6F]">
                  {project.deliverables.length} deliverables &middot; {project.tags.slice(0, 2).join(", ")}
                </span>
                <div className="flex items-center gap-1.5">
                  <Link
                    href={`/work/${project.slug}`}
                    target="_blank"
                    title="Open case study"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E4E7F0] bg-white text-[#4B5568] transition hover:border-[#4F2FDA] hover:text-[#4F2FDA]"
                  >
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => openEdit(project)}
                    title="Edit project"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E4E7F0] bg-white text-[#4B5568] transition hover:border-[#4F2FDA] hover:text-[#4F2FDA] cursor-pointer"
                  >
                    <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    disabled={deletingSlug === project.slug}
                    onClick={() => handleDelete(project)}
                    title="Delete project"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E4E7F0] bg-white text-[#4B5568] transition hover:border-red-300 hover:bg-red-50 hover:text-red-700 cursor-pointer disabled:opacity-50"
                  >
                    {deletingSlug === project.slug ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                    ) : (
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal Editor */}
      {editing && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={originalSlug ? "Edit project" : "Add new project"}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#070F24]/60 p-4 backdrop-blur-sm"
        >
          <div className="flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-[24px] bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#E4E7F0] px-6 py-4">
              <div>
                <h2 className="font-heading text-xl font-bold text-[#0B102D]">
                  {originalSlug ? `Edit: ${editing.title}` : "Add New Case Study Project"}
                </h2>
                <p className="text-[12.5px] text-[#525B6F]">
                  Publishes a dedicated page at /work/{editing.slug || "..."}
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
                  <Label htmlFor="prj-title">Project Title *</Label>
                  <Input
                    id="prj-title"
                    required
                    value={editing.title}
                    onChange={(e) => {
                      const title = e.target.value;
                      setEditing((prev) =>
                        prev
                          ? {
                              ...prev,
                              title,
                              slug: slugTouched ? prev.slug : slugify(title),
                            }
                          : null
                      );
                    }}
                    placeholder="e.g. Urban Spice Cloud Kitchen"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="prj-slug">URL Slug *</Label>
                  <Input
                    id="prj-slug"
                    required
                    value={editing.slug}
                    onChange={(e) => {
                      setSlugTouched(true);
                      setEditing((prev) =>
                        prev ? { ...prev, slug: slugify(e.target.value) } : null
                      );
                    }}
                    placeholder="urban-spice-cloud-kitchen"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div className="space-y-1.5">
                  <Label htmlFor="prj-short">Short Title *</Label>
                  <Input
                    id="prj-short"
                    required
                    value={editing.shortTitle}
                    onChange={(e) =>
                      setEditing((prev) => (prev ? { ...prev, shortTitle: e.target.value } : null))
                    }
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="prj-category">Category *</Label>
                  <select
                    id="prj-category"
                    value={editing.category}
                    onChange={(e) =>
                      setEditing((prev) =>
                        prev ? { ...prev, category: e.target.value as WorkCategory } : null
                      )
                    }
                    className="flex h-12 w-full rounded-[14px] border border-[#D8DDE9] bg-white px-3.5 text-[14.5px] text-[#0B102D] focus:border-[#4F2FDA] focus:outline-none"
                  >
                    {ALL_WORK_CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="prj-color">Accent Color</Label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      aria-label="Pick accent color"
                      value={editing.accentColor}
                      onChange={(e) =>
                        setEditing((prev) =>
                          prev ? { ...prev, accentColor: e.target.value } : null
                        )
                      }
                      className="h-12 w-12 shrink-0 cursor-pointer rounded-xl border border-[#D8DDE9] p-1"
                    />
                    <Input
                      id="prj-color"
                      value={editing.accentColor}
                      onChange={(e) =>
                        setEditing((prev) =>
                          prev ? { ...prev, accentColor: e.target.value } : null
                        )
                      }
                    />
                  </div>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="prj-tags">Tags (comma-separated) *</Label>
                  <Input
                    id="prj-tags"
                    required
                    value={tagsText}
                    onChange={(e) => setTagsText(e.target.value)}
                    placeholder="Swiggy, Zomato, Ads"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="prj-tint">Backdrop Gradient</Label>
                  <select
                    id="prj-tint"
                    value={editing.surfaceTint}
                    onChange={(e) =>
                      setEditing((prev) => (prev ? { ...prev, surfaceTint: e.target.value } : null))
                    }
                    className="flex h-12 w-full rounded-[14px] border border-[#D8DDE9] bg-white px-3.5 text-[14px] text-[#0B102D] focus:border-[#4F2FDA] focus:outline-none"
                  >
                    {SURFACE_TINTS.map((t) => (
                      <option key={t.value} value={t.value}>
                        {t.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="prj-summary">Project Summary *</Label>
                <Textarea
                  id="prj-summary"
                  required
                  className="min-h-[78px]"
                  value={editing.summary}
                  onChange={(e) =>
                    setEditing((prev) => (prev ? { ...prev, summary: e.target.value } : null))
                  }
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="prj-challenge">The Challenge *</Label>
                  <Textarea
                    id="prj-challenge"
                    required
                    className="min-h-[96px]"
                    value={editing.challenge}
                    onChange={(e) =>
                      setEditing((prev) => (prev ? { ...prev, challenge: e.target.value } : null))
                    }
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="prj-solution">Our Approach / Solution *</Label>
                  <Textarea
                    id="prj-solution"
                    required
                    className="min-h-[96px]"
                    value={editing.solution}
                    onChange={(e) =>
                      setEditing((prev) => (prev ? { ...prev, solution: e.target.value } : null))
                    }
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="prj-deliverables">Deliverables (one per line) *</Label>
                <Textarea
                  id="prj-deliverables"
                  required
                  className="min-h-[96px]"
                  value={deliverablesText}
                  onChange={(e) => setDeliverablesText(e.target.value)}
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2 rounded-[16px] border border-[#E4E7F0] bg-[#F7F8FA] p-4">
                  <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#0B102D]">
                    Primary Image
                  </p>
                  <Input
                    required
                    placeholder="/images/work/... or https://..."
                    value={editing.primaryImage.src}
                    onChange={(e) =>
                      setEditing((prev) =>
                        prev
                          ? {
                              ...prev,
                              primaryImage: { ...prev.primaryImage, src: e.target.value },
                            }
                          : null
                      )
                    }
                  />
                  <Input
                    required
                    placeholder="Image alt text"
                    value={editing.primaryImage.alt}
                    onChange={(e) =>
                      setEditing((prev) =>
                        prev
                          ? {
                              ...prev,
                              primaryImage: { ...prev.primaryImage, alt: e.target.value },
                            }
                          : null
                      )
                    }
                  />
                </div>

                <div className="space-y-2 rounded-[16px] border border-[#E4E7F0] bg-[#F7F8FA] p-4">
                  <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#0B102D]">
                    Secondary Image
                  </p>
                  <Input
                    required
                    placeholder="/images/work/... or https://..."
                    value={editing.secondaryImage.src}
                    onChange={(e) =>
                      setEditing((prev) =>
                        prev
                          ? {
                              ...prev,
                              secondaryImage: { ...prev.secondaryImage, src: e.target.value },
                            }
                          : null
                      )
                    }
                  />
                  <Input
                    required
                    placeholder="Image alt text"
                    value={editing.secondaryImage.alt}
                    onChange={(e) =>
                      setEditing((prev) =>
                        prev
                          ? {
                              ...prev,
                              secondaryImage: { ...prev.secondaryImage, alt: e.target.value },
                            }
                          : null
                      )
                    }
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="prj-live-url">Live Website URL (optional)</Label>
                  <Input
                    id="prj-live-url"
                    placeholder="https://example.com"
                    value={editing.liveUrl ?? ""}
                    onChange={(e) =>
                      setEditing((prev) => (prev ? { ...prev, liveUrl: e.target.value } : null))
                    }
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="prj-note">Internal / Confirm Note (optional)</Label>
                  <Input
                    id="prj-note"
                    value={editing.confirmNote ?? ""}
                    onChange={(e) =>
                      setEditing((prev) => (prev ? { ...prev, confirmNote: e.target.value } : null))
                    }
                  />
                </div>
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
                    "Save Project"
                  ) : (
                    "Publish Project"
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
