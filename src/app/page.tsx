import { HeroSection } from "@/components/home/hero-section";
import { ClientLogosSection } from "@/components/home/client-logos";
import { ServicesBentoSection } from "@/components/home/services-bento";
import { SelectedWorkSection } from "@/components/home/selected-work";
import { ProcessTimelineSection } from "@/components/home/process-timeline";
import { WhyUsSection } from "@/components/home/why-us-section";
import { TestimonialsSection } from "@/components/home/testimonials-section";
import { FaqSection } from "@/components/home/faq-section";
import { LeadFormSection } from "@/components/home/lead-form-section";
import { getStore } from "@/lib/cms-store";
import { getHomeFaqSchema } from "@/lib/schema";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const { services, projects, contact } = await getStore();
  const faqSchema = getHomeFaqSchema();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <HeroSection contact={contact} serviceCount={services.length} />
      <ClientLogosSection />
      <ServicesBentoSection services={services} />
      <SelectedWorkSection projects={projects} />
      <ProcessTimelineSection />
      <WhyUsSection />
      <TestimonialsSection />
      <FaqSection contact={contact} />
      <LeadFormSection services={services} contact={contact} source="Home Page Form" />
    </>
  );
}
