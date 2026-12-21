import { HeroSection } from "@/components/home/hero-section";
import { ClientLogosSection } from "@/components/home/client-logos";
import { ServicesBentoSection } from "@/components/home/services-bento";
import { SelectedWorkSection } from "@/components/home/selected-work";
import { ProcessTimelineSection } from "@/components/home/process-timeline";
import { WhyUsSection } from "@/components/home/why-us-section";
import { TestimonialsSection } from "@/components/home/testimonials-section";
import { FaqSection } from "@/components/home/faq-section";
import { LeadFormSection } from "@/components/home/lead-form-section";
import { getHomeFaqSchema } from "@/lib/schema";

export default function HomePage() {
  const faqSchema = getHomeFaqSchema();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <HeroSection />
      <ClientLogosSection />
      <ServicesBentoSection />
      <SelectedWorkSection />
      <ProcessTimelineSection />
      <WhyUsSection />
      <TestimonialsSection />
      <FaqSection />
      <LeadFormSection />
    </>
  );
}
