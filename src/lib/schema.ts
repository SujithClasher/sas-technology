import { DEFAULT_CONTACT_SETTINGS, type ContactSettings } from "@/data/site";
import { HOME_FAQS } from "@/data/home";
import type { ServiceItem } from "@/data/services";

export function getLocalBusinessSchema(contact: ContactSettings = DEFAULT_CONTACT_SETTINGS) {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: contact.name,
    url: contact.url,
    logo: `${contact.url}/images/brand/sas-it-logo.png`,
    image: `${contact.url}/images/brand/sas-it-logo.png`,
    telephone: contact.phoneE164,
    email: contact.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: contact.address.street,
      addressLocality: contact.address.city,
      addressRegion: contact.address.region,
      postalCode: contact.address.postalCode,
      addressCountry: contact.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: contact.geo.lat,
      longitude: contact.geo.lng,
    },
    sameAs: contact.socials.map((s) => s.href),
    areaServed: ["Noida", "Delhi NCR", "India"],
    priceRange: "$$",
  };
}

export function getHomeFaqSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: HOME_FAQS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function getServiceSchema(
  service: ServiceItem,
  contact: ContactSettings = DEFAULT_CONTACT_SETTINGS
) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    description: service.seoDescription || service.heroDescription,
    serviceType: service.name,
    url: `${contact.url}/services/${service.slug}`,
    provider: {
      "@type": "LocalBusiness",
      name: contact.name,
      url: contact.url,
      telephone: contact.phoneE164,
      email: contact.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: contact.address.street,
        addressLocality: contact.address.city,
        addressRegion: contact.address.region,
        postalCode: contact.address.postalCode,
        addressCountry: contact.address.country,
      },
    },
    areaServed: ["Noida", "Delhi NCR", "India"],
  };
}
