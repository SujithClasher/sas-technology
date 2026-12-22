import { MessageCircle } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";
import { HOME_FAQS } from "@/data/home";
import {
  DEFAULT_CONTACT_SETTINGS,
  getWhatsAppUrl,
  type ContactSettings,
} from "@/data/site";

export function FaqSection({
  contact = DEFAULT_CONTACT_SETTINGS,
}: {
  contact?: ContactSettings;
}) {
  return (
    <section
      id="faq"
      className="border-t border-[#E4E7F0] bg-[#F7F8FA] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#4F2FDA]">
                FAQ
              </p>
              <h2 className="mt-3 font-heading text-[clamp(2rem,3.4vw,2.9rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[#0B102D]">
                Straight answers before we start.
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[#4B5568]">
                Have a specific question about your existing website, SEO migration, or campaign scope? Reach us directly on WhatsApp.
              </p>
              <div className="mt-6">
                <Button asChild variant="outlineLight" size="lg">
                  <a
                    href={getWhatsAppUrl(undefined, contact)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle className="h-4 w-4 text-[#15803D]" aria-hidden="true" />
                    Ask on WhatsApp
                  </a>
                </Button>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7">
            <Accordion type="single" collapsible defaultValue="faq-0" className="space-y-3">
              {HOME_FAQS.map((item, idx) => (
                <AccordionItem key={item.question} value={`faq-${idx}`}>
                  <AccordionTrigger>{item.question}</AccordionTrigger>
                  <AccordionContent>{item.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
