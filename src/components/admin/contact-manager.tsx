"use client";

import { useRef, useState, type FormEvent } from "react";
import {
  Download,
  Loader2,
  Plus,
  RotateCcw,
  Save,
  Trash2,
  Upload,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/form-controls";
import type { ContactSettings } from "@/data/site";
import type { CmsSnapshot, CmsStorageInfo } from "@/lib/cms-types";

export function ContactManager({
  contact,
  onSaveContact,
  onReplaceAll,
  notify,
}: {
  contact: ContactSettings;
  onSaveContact: (next: ContactSettings) => void;
  onReplaceAll: (snapshot: CmsSnapshot, storage: CmsStorageInfo) => void;
  notify: (type: "success" | "error", msg: string) => void;
}) {
  const [form, setForm] = useState<ContactSettings>(structuredClone(contact));
  const [saving, setSaving] = useState(false);
  const [backupBusy, setBackupBusy] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const cleaned: ContactSettings = {
        ...form,
        socials: form.socials.filter((s) => s.label.trim() && s.href.trim()),
      };
      const res = await fetch("/api/contact", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(cleaned),
      });
      const data = (await res.json()) as { contact?: ContactSettings; error?: string };
      if (!res.ok || !data.contact) {
        notify("error", data.error || "Could not update contact details.");
        return;
      }
      setForm(structuredClone(data.contact));
      onSaveContact(data.contact);
      notify("success", "Contact details updated across header, footer, forms, and SEO schema.");
    } catch {
      notify("error", "Network error while saving contact details.");
    } finally {
      setSaving(false);
    }
  }

  async function handleExport() {
    setBackupBusy(true);
    try {
      const res = await fetch("/api/admin/snapshot");
      const data = (await res.json()) as { snapshot?: CmsSnapshot };
      if (!res.ok || !data.snapshot) {
        notify("error", "Could not export backup snapshot.");
        return;
      }
      const blob = new Blob([JSON.stringify(data.snapshot, null, 2)], {
        type: "application/json",
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `sas-it-cms-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      notify("success", "Backup JSON downloaded.");
    } catch {
      notify("error", "Failed to download backup.");
    } finally {
      setBackupBusy(false);
    }
  }

  async function handleImport(file: File | undefined) {
    if (!file) return;
    setBackupBusy(true);
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as unknown;
      const res = await fetch("/api/admin/snapshot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "import", snapshot: parsed }),
      });
      const data = (await res.json()) as {
        snapshot?: CmsSnapshot;
        storage?: CmsStorageInfo;
        error?: string;
      };
      if (!res.ok || !data.snapshot || !data.storage) {
        notify("error", data.error || "Invalid backup file.");
        return;
      }
      setForm(structuredClone(data.snapshot.contact));
      onReplaceAll(data.snapshot, data.storage);
      notify("success", "Backup imported successfully.");
    } catch {
      notify("error", "Could not read backup JSON file.");
    } finally {
      setBackupBusy(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  }

  async function handleReset() {
    if (
      !window.confirm(
        "Reset all Services, Projects, Leads, and Contact Details back to default seed data? Export a backup first if needed."
      )
    ) {
      return;
    }
    setBackupBusy(true);
    try {
      const res = await fetch("/api/admin/snapshot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "reset" }),
      });
      const data = (await res.json()) as {
        snapshot?: CmsSnapshot;
        storage?: CmsStorageInfo;
        error?: string;
      };
      if (!res.ok || !data.snapshot || !data.storage) {
        notify("error", data.error || "Failed to reset store.");
        return;
      }
      setForm(structuredClone(data.snapshot.contact));
      onReplaceAll(data.snapshot, data.storage);
      notify("success", "Reset back to default 40 services, 4 projects, and seed contact info.");
    } catch {
      notify("error", "Network error while resetting data.");
    } finally {
      setBackupBusy(false);
    }
  }

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleSubmit}
        className="space-y-6 rounded-[24px] border border-[#E4E7F0] bg-white p-6 shadow-[0_14px_40px_-28px_rgba(7,15,36,0.18)] sm:p-8"
      >
        <div>
          <h2 className="font-heading text-xl font-bold text-[#0B102D]">
            Business &amp; Contact Details
          </h2>
          <p className="mt-1 text-[13.5px] text-[#525B6F]">
            Updates apply live to the header, footer, WhatsApp/Call floating buttons, Contact page, sitemap, and LocalBusiness SEO schema.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label htmlFor="ct-name">Brand Name *</Label>
            <Input
              id="ct-name"
              required
              value={form.name}
              onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="ct-legal">Legal Name *</Label>
            <Input
              id="ct-legal"
              required
              value={form.legalName}
              onChange={(e) => setForm((prev) => ({ ...prev, legalName: e.target.value }))}
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label htmlFor="ct-phone-display">Phone Display *</Label>
            <Input
              id="ct-phone-display"
              required
              value={form.phoneDisplay}
              onChange={(e) => setForm((prev) => ({ ...prev, phoneDisplay: e.target.value }))}
              placeholder="+91 816-8207-399"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="ct-phone-e164">Phone / WhatsApp E.164 *</Label>
            <Input
              id="ct-phone-e164"
              required
              value={form.phoneE164}
              onChange={(e) => setForm((prev) => ({ ...prev, phoneE164: e.target.value }))}
              placeholder="+918168207399"
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label htmlFor="ct-email">Business Email *</Label>
            <Input
              id="ct-email"
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="ct-url">Canonical Website URL *</Label>
            <Input
              id="ct-url"
              required
              value={form.url}
              onChange={(e) => setForm((prev) => ({ ...prev, url: e.target.value }))}
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label htmlFor="ct-hours">Business Hours *</Label>
            <Input
              id="ct-hours"
              required
              value={form.businessHours}
              onChange={(e) => setForm((prev) => ({ ...prev, businessHours: e.target.value }))}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="ct-tagline">Footer / Site Tagline *</Label>
            <Input
              id="ct-tagline"
              required
              value={form.tagline}
              onChange={(e) => setForm((prev) => ({ ...prev, tagline: e.target.value }))}
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="ct-wa-msg">Default WhatsApp Message *</Label>
          <Textarea
            id="ct-wa-msg"
            required
            className="min-h-[76px]"
            value={form.whatsappMessage}
            onChange={(e) => setForm((prev) => ({ ...prev, whatsappMessage: e.target.value }))}
          />
        </div>

        {/* Address */}
        <div className="space-y-4 rounded-[18px] border border-[#E4E7F0] bg-[#F7F8FA] p-4 sm:p-5">
          <p className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[#4F2FDA]">
            Office Address &amp; Map
          </p>
          <div className="space-y-1.5">
            <Label htmlFor="ct-full-addr">Full Address Label *</Label>
            <Input
              id="ct-full-addr"
              required
              value={form.address.full}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, address: { ...prev.address, full: e.target.value } }))
              }
            />
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            <Input
              placeholder="Street / Sector"
              value={form.address.street}
              onChange={(e) =>
                setForm((prev) => ({
                  ...prev,
                  address: { ...prev.address, street: e.target.value },
                }))
              }
            />
            <Input
              placeholder="City"
              value={form.address.city}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, address: { ...prev.address, city: e.target.value } }))
              }
            />
            <Input
              placeholder="State / Region"
              value={form.address.region}
              onChange={(e) =>
                setForm((prev) => ({
                  ...prev,
                  address: { ...prev.address, region: e.target.value },
                }))
              }
            />
            <Input
              placeholder="PIN Code"
              value={form.address.postalCode}
              onChange={(e) =>
                setForm((prev) => ({
                  ...prev,
                  address: { ...prev.address, postalCode: e.target.value },
                }))
              }
            />
            <Input
              placeholder="Country (IN)"
              value={form.address.country}
              onChange={(e) =>
                setForm((prev) => ({
                  ...prev,
                  address: { ...prev.address, country: e.target.value },
                }))
              }
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="ct-map-embed">Google Maps Embed URL</Label>
              <Input
                id="ct-map-embed"
                value={form.geo.mapEmbedUrl}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    geo: { ...prev.geo, mapEmbedUrl: e.target.value },
                  }))
                }
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="ct-map-link">Google Maps Directions URL</Label>
              <Input
                id="ct-map-link"
                value={form.geo.googleMapsSearchUrl}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    geo: { ...prev.geo, googleMapsSearchUrl: e.target.value },
                  }))
                }
              />
            </div>
          </div>
        </div>

        {/* Social Links */}
        <div className="space-y-3 rounded-[18px] border border-[#E4E7F0] bg-[#F7F8FA] p-4 sm:p-5">
          <div className="flex items-center justify-between">
            <p className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[#0B102D]">
              Social Media Links ({form.socials.length})
            </p>
            <button
              type="button"
              onClick={() =>
                setForm((prev) => ({
                  ...prev,
                  socials: [...prev.socials, { label: "", href: "https://" }],
                }))
              }
              className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#4F2FDA] hover:underline cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              Add Profile
            </button>
          </div>
          {form.socials.length === 0 ? (
            <p className="text-[13px] text-[#525B6F]">No social profiles added yet.</p>
          ) : (
            form.socials.map((social, idx) => (
              <div key={idx} className="flex flex-col gap-2 sm:flex-row sm:items-center">
                <Input
                  className="sm:w-44"
                  placeholder="Label (Instagram)"
                  value={social.label}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      socials: prev.socials.map((s, i) =>
                        i === idx ? { ...s, label: e.target.value } : s
                      ),
                    }))
                  }
                />
                <Input
                  className="flex-1"
                  placeholder="https://instagram.com/..."
                  value={social.href}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      socials: prev.socials.map((s, i) =>
                        i === idx ? { ...s, href: e.target.value } : s
                      ),
                    }))
                  }
                />
                <button
                  type="button"
                  onClick={() =>
                    setForm((prev) => ({
                      ...prev,
                      socials: prev.socials.filter((_, i) => i !== idx),
                    }))
                  }
                  aria-label="Remove social link"
                  className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] border border-[#E4E7F0] bg-white text-[#4B5568] hover:border-red-300 hover:text-red-700 cursor-pointer"
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            ))
          )}
        </div>

        <div className="flex justify-end">
          <Button type="submit" variant="cta" size="lg" disabled={saving}>
            {saving ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                Saving...
              </>
            ) : (
              <>
                <Save className="h-4 w-4" aria-hidden="true" />
                Save Contact Details
              </>
            )}
          </Button>
        </div>
      </form>

      {/* Backup / Restore */}
      <div className="rounded-[24px] border border-[#E4E7F0] bg-white p-6 shadow-[0_14px_40px_-28px_rgba(7,15,36,0.18)] sm:p-8">
        <h3 className="font-heading text-lg font-bold text-[#0B102D]">
          Backup, Restore &amp; Reset
        </h3>
        <p className="mt-1 text-[13.5px] text-[#525B6F]">
          Export all services, projects, leads, and contact settings as JSON before major updates or redeploys.
        </p>

        <div className="mt-5 flex flex-wrap gap-3">
          <Button variant="outlineLight" disabled={backupBusy} onClick={handleExport}>
            <Download className="h-4 w-4" aria-hidden="true" />
            Export JSON Backup
          </Button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json"
            className="sr-only"
            onChange={(e) => handleImport(e.target.files?.[0])}
          />
          <Button
            variant="outlineLight"
            disabled={backupBusy}
            onClick={() => fileRef.current?.click()}
          >
            <Upload className="h-4 w-4" aria-hidden="true" />
            Import JSON Backup
          </Button>
          <Button
            variant="outlineLight"
            disabled={backupBusy}
            onClick={handleReset}
            className="border-red-200 text-red-700 hover:border-red-300 hover:bg-red-50 hover:text-red-800"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Reset to Defaults
          </Button>
        </div>
      </div>
    </div>
  );
}
