"use client";

import { MessageCircle, Phone } from "lucide-react";
import { getTelUrl, getWhatsAppUrl, SITE } from "@/data/site";

export function FloatingActions() {
  return (
    <div
      aria-label="Quick contact actions"
      className="fixed bottom-4 right-4 z-30 flex items-center gap-2 sm:bottom-6 sm:right-6"
    >
      <a
        href={getTelUrl()}
        aria-label={`Call Sas It Technology on ${SITE.phoneDisplay}`}
        className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-[#070F24] text-white shadow-[0_12px_30px_-8px_rgba(7,15,36,0.55)] transition hover:-translate-y-0.5 hover:bg-[#101A38] sm:h-11 sm:w-auto sm:gap-2 sm:px-4"
      >
        <Phone className="h-4 w-4 text-[#FF8A56]" aria-hidden="true" />
        <span className="hidden text-[13px] font-semibold sm:inline">Call</span>
      </a>
      <a
        href={getWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Sas It Technology on WhatsApp"
        className="inline-flex h-12 items-center gap-2 rounded-full bg-[#15803D] px-4 text-[13px] font-semibold text-white shadow-[0_12px_30px_-8px_rgba(21,128,61,0.55)] transition hover:-translate-y-0.5 hover:bg-[#166534] sm:h-11"
      >
        <MessageCircle className="h-4 w-4" aria-hidden="true" />
        <span>WhatsApp</span>
      </a>
    </div>
  );
}
