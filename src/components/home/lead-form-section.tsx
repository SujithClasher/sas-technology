"use client";

import { useState, type FormEvent } from "react";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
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
import { getServicesByGroup, SERVICE_GROUPS } from "@/data/services";
import { getTelUrl, getWhatsAppUrl, SITE } from "@/data/site";
import { leadSchema } from "@/lib/validation";

type Status = "idle" | "submitting" | "success" | "error";

const INITIAL_VALUES = {
  name: "",
  phone: "",
  email: "",
  service: "SEO Services",
  message: "",
  website: "",
};

export function LeadFormSection() {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [feedback, setFeedback] = useState("");

  const marketingServices = getServicesByGroup("marketing");
  const devServices = getServicesByGroup("development");
  const designServices = getServicesByGroup("design");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFieldErrors({});
    setFeedback("");

    const parsed = leadSchema.safeParse(values);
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
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const data = (await res.json().catch(() => null)) as
        | { ok?: boolean; message?: string; fieldErrors?: Record<string, string> }
        | null;

      if (!res.ok || !data?.ok) {
        if (data?.fieldErrors) setFieldErrors(data.fieldErrors);
        setStatus("error");
        setFeedback(
          data?.message ||
            `We could not submit right now. Please call or WhatsApp ${SITE.phoneDisplay}.`
        );
        return;
      }

      setStatus("success");
      setFeedback(
        data.message ||
          "Thank you! Our team has received your inquiry and will reply soon."
      );
      setValues(INITIAL_VALUES);
    } catch {
      setStatus("error");
      setFeedback(
        `Network error while sending. Please reach us directly at ${SITE.phoneDisplay} or ${SITE.email}.`
      );
    }
  }

  return (
    <section
      id="lead-form"
      className="border-t border-[#E4E7F0] bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Direct Info + Sector 63 Noida Map */}
          <Reveal className="flex flex-col justify-between gap-8 lg:col-span-5">
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#C2410C]">
                Start a Conversation
              </p>
              <h2 className="mt-3 font-heading text-[clamp(2rem,3.4vw,2.9rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[#0B102D]">
                Tell us what you want to grow or rebuild.
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[#4B5568]">
                Every inquiry goes straight to{" "}
                <a
                  href={`mailto:${SITE.email}`}
                  className="font-semibold text-[#4F2FDA] underline underline-offset-4 hover:text-[#FF6B2C]"
                >
                  {SITE.email}
                </a>
                . Prefer a faster chat? Call or message us on WhatsApp.
              </p>

              <div className="mt-7 space-y-3">
                <a
                  href={getTelUrl()}
                  className="flex items-center gap-4 rounded-[18px] border border-[#E4E7F0] bg-[#F7F8FA] p-4 transition hover:border-[#4F2FDA]/35 hover:bg-white"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FF6B2C]/15 text-[#C2410C]">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[12px] font-medium text-[#525B6F]">Phone</p>
                    <p className="font-heading text-[16px] font-bold text-[#0B102D]">
                      {SITE.phoneDisplay}
                    </p>
                  </div>
                </a>

                <a
                  href={`mailto:${SITE.email}`}
                  className="flex items-center gap-4 rounded-[18px] border border-[#E4E7F0] bg-[#F7F8FA] p-4 transition hover:border-[#4F2FDA]/35 hover:bg-white"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#4F2FDA]/12 text-[#4F2FDA]">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[12px] font-medium text-[#525B6F]">Email</p>
                    <p className="truncate font-heading text-[16px] font-bold text-[#0B102D]">
                      {SITE.email}
                    </p>
                  </div>
                </a>

                <div className="flex items-center gap-4 rounded-[18px] border border-[#E4E7F0] bg-[#F7F8FA] p-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0B102D]/8 text-[#0B102D]">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[12px] font-medium text-[#525B6F]">Office</p>
                    <p className="font-heading text-[16px] font-bold text-[#0B102D]">
                      {SITE.address.full}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-3">
                <Button asChild variant="outlineLight" size="default">
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle className="h-4 w-4 text-[#15803D]" aria-hidden="true" />
                    WhatsApp Us
                  </a>
                </Button>
                <Button asChild variant="outlineLight" size="default">
                  <a
                    href={SITE.geo.googleMapsSearchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Directions
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </Button>
              </div>
            </div>

            {/* Accurate Sector 63, Noida Map */}
            <div className="relative isolate overflow-hidden rounded-[22px] border border-[#E4E7F0] bg-[#E8ECF4]">
              <iframe
                title="Map showing Sector 63, Noida, Uttar Pradesh"
                src={SITE.geo.mapEmbedUrl}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                className="relative z-10 block h-[240px] w-full border-0 bg-[#E8ECF4]"
              />
              <div className="relative z-10 flex items-center justify-between gap-2 border-t border-[#E4E7F0] bg-[#F7F8FA] px-4 py-2.5 text-[11.5px] text-[#525B6F]">
                <span>Sector 63, Noida area pin [CONFIRM exact building]</span>
                <a
                  href={SITE.geo.googleMapsSearchUrl}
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
              {status === "success" ? (
                <div className="flex min-h-[420px] flex-col items-center justify-center rounded-[18px] border border-emerald-200 bg-white px-6 py-12 text-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                    <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-heading text-2xl font-bold text-[#0B102D]">
                    Inquiry sent successfully
                  </h3>
                  <p className="mt-2.5 max-w-md text-[15px] leading-relaxed text-[#4B5568]">
                    {feedback}
                  </p>
                  <div className="mt-7 flex flex-wrap justify-center gap-3">
                    <Button
                      type="button"
                      variant="outlineLight"
                      onClick={() => {
                        setStatus("idle");
                        setFeedback("");
                      }}
                    >
                      Send another message
                    </Button>
                    <Button asChild variant="cta">
                      <a
                        href={getWhatsAppUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Continue on WhatsApp
                      </a>
                    </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <h3 className="font-heading text-2xl font-bold text-[#0B102D]">
                      Request a free project consultation
                    </h3>
                    <p className="mt-1.5 text-[14px] text-[#525B6F]">
                      Share your goals below and we will follow up with scope thoughts and next steps.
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
                        <optgroup label={SERVICE_GROUPS.marketing.label}>
                          {marketingServices.map((s) => (
                            <option key={s.slug} value={s.name}>
                              {s.name}
                            </option>
                          ))}
                        </optgroup>
                        <optgroup label={SERVICE_GROUPS.development.label}>
                          {devServices.map((s) => (
                            <option key={s.slug} value={s.name}>
                              {s.name}
                            </option>
                          ))}
                        </optgroup>
                        <optgroup label={SERVICE_GROUPS.design.label}>
                          {designServices.map((s) => (
                            <option key={s.slug} value={s.name}>
                              {s.name}
                            </option>
                          ))}
                        </optgroup>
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
                      placeholder="Share your website URL (if any), goals, and rough timeline..."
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
                          href={getWhatsAppUrl()}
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
                      className="sm:min-w-[220px]"
                    >
                      {status === "submitting" ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                          Sending Inquiry...
                        </>
                      ) : (
                        <>
                          Send Inquiry
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </>
                      )}
                    </Button>
                    <p className="text-[12px] text-[#525B6F]">
                      Zero spam. Sent directly to {SITE.email}.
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
