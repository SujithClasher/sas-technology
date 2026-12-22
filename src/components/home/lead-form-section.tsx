"use client";

import { useState, type FormEvent } from "react";
import {
  AlertTriangle,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/form-controls";
import { Reveal } from "@/components/motion/reveal";
import {
  SERVICE_GROUP_ORDER,
  SERVICE_GROUPS,
  type ServiceItem,
} from "@/data/services";
import {
  DEFAULT_CONTACT_SETTINGS,
  getTelUrl,
  getWhatsAppUrl,
  type ContactSettings,
} from "@/data/site";
import { leadSchema, type LeadFormInput } from "@/lib/validation";

type Status = "idle" | "submitting" | "success" | "error";

export function LeadFormSection({
  services,
  contact = DEFAULT_CONTACT_SETTINGS,
  defaultService,
  source = "Website Consultation Form",
}: {
  services: ServiceItem[];
  contact?: ContactSettings;
  defaultService?: string;
  source?: string;
}) {
  const initialService =
    defaultService && services.some((s) => s.name === defaultService)
      ? defaultService
      : services.find((s) => s.slug === "seo-services")?.name ??
        services[0]?.name ??
        "Digital Marketing";

  const initialValues: LeadFormInput = {
    name: "",
    phone: "",
    email: "",
    service: initialService,
    message: "",
    source,
    website: "",
  };

  const [values, setValues] = useState<LeadFormInput>(initialValues);
  const [submitted, setSubmitted] = useState<LeadFormInput | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [feedback, setFeedback] = useState("");
  const [copied, setCopied] = useState(false);

  function formatInquiryText(data: LeadFormInput) {
    return [
      contact.whatsappMessage,
      "",
      `Name: ${data.name}`,
      `Phone: ${data.phone}`,
      `Email: ${data.email}`,
      `Service: ${data.service}`,
      "",
      "Project Details:",
      data.message,
    ].join("\n");
  }

  function buildMailtoUrl(data: LeadFormInput) {
    const subject = encodeURIComponent(
      `New Website Inquiry — ${data.service} (${data.name})`
    );
    const body = encodeURIComponent(formatInquiryText(data));
    return `mailto:${contact.email}?subject=${subject}&body=${body}`;
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFieldErrors({});
    setFeedback("");

    if (values.website && values.website.trim().length > 0) {
      setSubmitted(values);
      setStatus("success");
      setFeedback("Thank you. Your consultation request has been received.");
      return;
    }

    const parsed = leadSchema.safeParse({ ...values, source });
    if (!parsed.success) {
      const nextErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "form");
        if (!nextErrors[key]) nextErrors[key] = issue.message;
      }
      setFieldErrors(nextErrors);
      setStatus("error");
      setFeedback("Please review the highlighted fields before sending.");
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      const payload = (await res.json()) as { error?: string };
      if (!res.ok) {
        setStatus("error");
        setFeedback(
          payload.error ||
            "Could not save your inquiry right now. Please try WhatsApp or email."
        );
        return;
      }

      setSubmitted(parsed.data);
      setStatus("success");
      setFeedback(
        `Thank you! Your inquiry has been saved for our team. You can also send it directly on WhatsApp or email ${contact.email} for an immediate reply.`
      );
    } catch {
      setStatus("error");
      setFeedback(
        "Network error while saving your inquiry. Please reach us directly on WhatsApp or email below."
      );
    }
  }

  async function handleCopy() {
    if (!submitted) return;
    try {
      await navigator.clipboard.writeText(formatInquiryText(submitted));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section
      id="lead-form"
      className="border-t border-[#E4E7F0] bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Direct Info + Map */}
          <Reveal className="flex flex-col justify-between gap-8 lg:col-span-5">
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#C2410C]">
                Free Consultation
              </p>
              <h2 className="mt-3 font-heading text-[clamp(2rem,3.4vw,2.9rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[#0B102D]">
                Tell us what you want to grow or rebuild.
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[#4B5568]">
                Every request is logged directly for our team and can be followed up immediately via{" "}
                <a
                  href={`mailto:${contact.email}`}
                  className="font-semibold text-[#4F2FDA] underline underline-offset-4 hover:text-[#FF6B2C]"
                >
                  {contact.email}
                </a>
                , phone, or WhatsApp.
              </p>

              <div className="mt-7 space-y-3">
                <a
                  href={getTelUrl(contact)}
                  className="flex items-center gap-4 rounded-[18px] border border-[#E4E7F0] bg-[#F7F8FA] p-4 transition hover:border-[#4F2FDA]/35 hover:bg-white"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FF6B2C]/15 text-[#C2410C]">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[12px] font-medium text-[#525B6F]">Phone</p>
                    <p className="font-heading text-[16px] font-bold text-[#0B102D]">
                      {contact.phoneDisplay}
                    </p>
                  </div>
                </a>

                <a
                  href={`mailto:${contact.email}`}
                  className="flex items-center gap-4 rounded-[18px] border border-[#E4E7F0] bg-[#F7F8FA] p-4 transition hover:border-[#4F2FDA]/35 hover:bg-white"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#4F2FDA]/12 text-[#4F2FDA]">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[12px] font-medium text-[#525B6F]">Email</p>
                    <p className="truncate font-heading text-[16px] font-bold text-[#0B102D]">
                      {contact.email}
                    </p>
                  </div>
                </a>

                <div className="flex items-center gap-4 rounded-[18px] border border-[#E4E7F0] bg-[#F7F8FA] p-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0B102D]/8 text-[#0B102D]">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[12px] font-medium text-[#525B6F]">
                      Office &middot; {contact.businessHours}
                    </p>
                    <p className="font-heading text-[16px] font-bold text-[#0B102D]">
                      {contact.address.full}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-3">
                <Button asChild variant="outlineLight" size="default">
                  <a
                    href={getWhatsAppUrl(undefined, contact)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle className="h-4 w-4 text-[#15803D]" aria-hidden="true" />
                    WhatsApp Us
                  </a>
                </Button>
                <Button asChild variant="outlineLight" size="default">
                  <a
                    href={contact.geo.googleMapsSearchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Directions
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </Button>
              </div>
            </div>

            <div className="relative isolate overflow-hidden rounded-[22px] border border-[#E4E7F0] bg-[#E8ECF4]">
              <iframe
                title={`Map showing ${contact.address.full}`}
                src={contact.geo.mapEmbedUrl}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                className="relative z-10 block h-[240px] w-full border-0 bg-[#E8ECF4]"
              />
              <div className="relative z-10 flex items-center justify-between gap-2 border-t border-[#E4E7F0] bg-[#F7F8FA] px-4 py-2.5 text-[11.5px] text-[#525B6F]">
                <span>{contact.address.street}, {contact.address.city}</span>
                <a
                  href={contact.geo.googleMapsSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 font-semibold text-[#4F2FDA] hover:underline"
                >
                  Open Map
                </a>
              </div>
            </div>
          </Reveal>

          {/* Right Lead Form Card */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="rounded-[24px] border border-[#E4E7F0] bg-[#F7F8FA] p-6 shadow-[0_24px_60px_-34px_rgba(7,15,36,0.22)] sm:p-9 lg:p-10">
              {status === "success" && submitted ? (
                <div className="flex min-h-[420px] flex-col items-center justify-center rounded-[18px] border border-emerald-200 bg-white px-6 py-12 text-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                    <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-heading text-2xl font-bold text-[#0B102D]">
                    Consultation request received
                  </h3>
                  <p className="mt-2.5 max-w-md text-[15px] leading-relaxed text-[#4B5568]">
                    {feedback}
                  </p>
                  <div className="mt-7 flex flex-wrap justify-center gap-3">
                    <Button asChild variant="cta" size="lg">
                      <a
                        href={getWhatsAppUrl(formatInquiryText(submitted), contact)}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        Send via WhatsApp
                      </a>
                    </Button>
                    <Button asChild variant="outlineLight" size="lg">
                      <a href={buildMailtoUrl(submitted)}>
                        <Mail className="h-4 w-4" aria-hidden="true" />
                        Open Email App
                      </a>
                    </Button>
                    <Button type="button" variant="outlineLight" size="lg" onClick={handleCopy}>
                      {copied ? (
                        <>
                          <Check className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" aria-hidden="true" />
                          Copy Details
                        </>
                      )}
                    </Button>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setStatus("idle");
                      setFeedback("");
                      setSubmitted(null);
                      setValues(initialValues);
                    }}
                    className="mt-6 text-[13px] font-semibold text-[#4F2FDA] underline underline-offset-4 hover:text-[#C2410C] cursor-pointer"
                  >
                    Start a new inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <h3 className="font-heading text-2xl font-bold text-[#0B102D]">
                      Request a Free Consultation
                    </h3>
                    <p className="mt-1.5 text-[14px] text-[#525B6F]">
                      Share your goals and service needed—we save your request directly and respond promptly.
                    </p>
                  </div>

                  {/* Hidden honeypot field */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden opacity-0"
                  >
                    <label htmlFor="lead-website">Website</label>
                    <input
                      id="lead-website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={values.website}
                      onChange={(e) =>
                        setValues((prev) => ({ ...prev, website: e.target.value }))
                      }
                    />
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="lead-name">Full name *</Label>
                      <Input
                        id="lead-name"
                        name="name"
                        autoComplete="name"
                        placeholder="Your name"
                        value={values.name}
                        aria-invalid={Boolean(fieldErrors.name)}
                        onChange={(e) =>
                          setValues((prev) => ({ ...prev, name: e.target.value }))
                        }
                        required
                      />
                      {fieldErrors.name && (
                        <p className="text-[12.5px] font-medium text-red-700">
                          {fieldErrors.name}
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="lead-phone">Phone / WhatsApp *</Label>
                      <Input
                        id="lead-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        placeholder="+91 98XXXXXX10"
                        value={values.phone}
                        aria-invalid={Boolean(fieldErrors.phone)}
                        onChange={(e) =>
                          setValues((prev) => ({ ...prev, phone: e.target.value }))
                        }
                        required
                      />
                      {fieldErrors.phone && (
                        <p className="text-[12.5px] font-medium text-red-700">
                          {fieldErrors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="lead-email">Email address *</Label>
                      <Input
                        id="lead-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        placeholder="you@company.com"
                        value={values.email}
                        aria-invalid={Boolean(fieldErrors.email)}
                        onChange={(e) =>
                          setValues((prev) => ({ ...prev, email: e.target.value }))
                        }
                        required
                      />
                      {fieldErrors.email && (
                        <p className="text-[12.5px] font-medium text-red-700">
                          {fieldErrors.email}
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="lead-service">Service needed *</Label>
                      <select
                        id="lead-service"
                        name="service"
                        value={values.service}
                        aria-invalid={Boolean(fieldErrors.service)}
                        onChange={(e) =>
                          setValues((prev) => ({ ...prev, service: e.target.value }))
                        }
                        className="flex h-12 w-full rounded-[14px] border border-[#D8DDE9] bg-white px-4 text-[15px] text-[#0B102D] transition-colors focus:border-[#4F2FDA] focus:outline-none focus:ring-4 focus:ring-[#4F2FDA]/12"
                        required
                      >
                        {SERVICE_GROUP_ORDER.map((groupId) => {
                          const groupServices = services.filter((s) => s.group === groupId);
                          if (groupServices.length === 0) return null;
                          return (
                            <optgroup key={groupId} label={SERVICE_GROUPS[groupId].label}>
                              {groupServices.map((s) => (
                                <option key={s.slug} value={s.name}>
                                  {s.name}
                                </option>
                              ))}
                            </optgroup>
                          );
                        })}
                      </select>
                      {fieldErrors.service && (
                        <p className="text-[12.5px] font-medium text-red-700">
                          {fieldErrors.service}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="lead-message">Project details *</Label>
                    <Textarea
                      id="lead-message"
                      name="message"
                      placeholder="Share your website/store URL, marketplace platform, tender timeline, or goals..."
                      value={values.message}
                      aria-invalid={Boolean(fieldErrors.message)}
                      onChange={(e) =>
                        setValues((prev) => ({ ...prev, message: e.target.value }))
                      }
                      required
                    />
                    {fieldErrors.message && (
                      <p className="text-[12.5px] font-medium text-red-700">
                        {fieldErrors.message}
                      </p>
                    )}
                  </div>

                  {status === "error" && feedback && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 rounded-[14px] border border-red-200 bg-red-50 px-4 py-3 text-[13.5px] leading-snug text-red-900"
                    >
                      <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
                      <div>
                        <p>{feedback}</p>
                        <a
                          href={getWhatsAppUrl(undefined, contact)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-1 inline-block font-semibold underline underline-offset-2"
                        >
                          Message us directly on WhatsApp instead
                        </a>
                      </div>
                    </div>
                  )}

                  <div className="flex flex-col items-stretch justify-between gap-3 pt-1 sm:flex-row sm:items-center">
                    <Button
                      type="submit"
                      variant="cta"
                      size="xl"
                      disabled={status === "submitting"}
                      className="sm:min-w-[230px]"
                    >
                      {status === "submitting" ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                          Submitting...
                        </>
                      ) : (
                        <>
                          Request Consultation
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </>
                      )}
                    </Button>
                    <p className="text-[12px] text-[#525B6F]">
                      Direct response via {contact.phoneDisplay} or email.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
