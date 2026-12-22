import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const legacyRedirects = [
  // Home & legacy index variants
  { source: "/index.php", destination: "/", permanent: true },
  { source: "/index.html", destination: "/", permanent: true },
  { source: "/index-2.php", destination: "/", permanent: true },
  { source: "/index-2.html", destination: "/", permanent: true },
  ...Array.from({ length: 14 }, (_, i) => i + 2).flatMap((n) => [
    { source: `/index${n}.html`, destination: "/", permanent: true },
    { source: `/single-index${n}.html`, destination: "/", permanent: true },
  ]),
  { source: "/single-index1.html", destination: "/", permanent: true },

  // Core pages
  { source: "/about.php", destination: "/about", permanent: true },
  { source: "/about.html", destination: "/about", permanent: true },
  { source: "/our-work.php", destination: "/work", permanent: true },
  { source: "/our-work.html", destination: "/work", permanent: true },
  { source: "/case.php", destination: "/work", permanent: true },
  { source: "/case.html", destination: "/work", permanent: true },
  { source: "/case-single.php", destination: "/work", permanent: true },
  { source: "/case-single.html", destination: "/work", permanent: true },
  { source: "/contact.php", destination: "/contact", permanent: true },
  { source: "/contact.html", destination: "/contact", permanent: true },
  { source: "/team.php", destination: "/about", permanent: true },
  { source: "/team.html", destination: "/about", permanent: true },
  { source: "/testimonials.php", destination: "/#testimonials", permanent: true },
  { source: "/testimonials.html", destination: "/#testimonials", permanent: true },
  { source: "/faq.php", destination: "/#faq", permanent: true },
  { source: "/faq.html", destination: "/#faq", permanent: true },
  { source: "/pricing.php", destination: "/contact", permanent: true },
  { source: "/pricing.html", destination: "/contact", permanent: true },

  // Blog variants
  { source: "/blog.php", destination: "/blog", permanent: true },
  { source: "/blog.html", destination: "/blog", permanent: true },
  { source: "/blog-left.php", destination: "/blog", permanent: true },
  { source: "/blog-left.html", destination: "/blog", permanent: true },
  { source: "/blog-right.php", destination: "/blog", permanent: true },
  { source: "/blog-right.html", destination: "/blog", permanent: true },
  { source: "/blog-single.php", destination: "/blog", permanent: true },
  { source: "/blog-single.html", destination: "/blog", permanent: true },

  // Legacy template service hubs
  { source: "/service1.php", destination: "/services", permanent: true },
  { source: "/service1.html", destination: "/services", permanent: true },
  { source: "/service2.php", destination: "/services/seo-services", permanent: true },
  { source: "/service2.html", destination: "/services/seo-services", permanent: true },
  { source: "/service3.php", destination: "/services/ppc-services", permanent: true },
  { source: "/service3.html", destination: "/services/ppc-services", permanent: true },
  { source: "/service4.php", destination: "/services/digital-marketing", permanent: true },
  { source: "/service4.html", destination: "/services/digital-marketing", permanent: true },
  { source: "/service5.php", destination: "/services/smm-services", permanent: true },
  { source: "/service5.html", destination: "/services/smm-services", permanent: true },

  // Marketing services (9) + misspelled URLs
  { source: "/digital-marketing.php", destination: "/services/digital-marketing", permanent: true },
  { source: "/contant-marketing.php", destination: "/services/content-marketing", permanent: true },
  { source: "/contant-marketing", destination: "/services/content-marketing", permanent: true },
  { source: "/content-marketing.php", destination: "/services/content-marketing", permanent: true },
  { source: "/seo-services.php", destination: "/services/seo-services", permanent: true },
  { source: "/ppc-services.php", destination: "/services/ppc-services", permanent: true },
  { source: "/smm-services.php", destination: "/services/smm-services", permanent: true },
  { source: "/smo-services.php", destination: "/services/smo-services", permanent: true },
  { source: "/google-ads-management.php", destination: "/services/google-ads-management", permanent: true },
  { source: "/google-ads-managent.php", destination: "/services/google-ads-management", permanent: true },
  { source: "/google-ads-managent", destination: "/services/google-ads-management", permanent: true },
  { source: "/orm-services.php", destination: "/services/orm-services", permanent: true },
  { source: "/performance-marketing-services.php", destination: "/services/performance-marketing", permanent: true },

  // Development services (8) + legacy redirects
  { source: "/web-development.php", destination: "/services#development", permanent: true },
  { source: "/services/web-development", destination: "/services#development", permanent: true },
  { source: "/app-development.php", destination: "/services/app-development", permanent: true },
  { source: "/wordpress-development.php", destination: "/services/wordpress-development", permanent: true },
  { source: "/php-development.php", destination: "/services/php-development", permanent: true },
  { source: "/cms-web-development.php", destination: "/services/cms-web-development", permanent: true },
  { source: "/ecommerce-development.php", destination: "/services/ecommerce-development", permanent: true },
  { source: "/megento-development.php", destination: "/services/magento-development", permanent: true },
  { source: "/megento-development", destination: "/services/magento-development", permanent: true },
  { source: "/magento-development.php", destination: "/services/magento-development", permanent: true },
  { source: "/b2c-portal-development.php", destination: "/services/b2c-portal-development", permanent: true },
  { source: "/b2b-portal-development.php", destination: "/services/b2b-portal-development", permanent: true },

  // CRM & Marketplace / Tender typo redirects
  { source: "/crm-developement", destination: "/services/crm-development", permanent: true },
  { source: "/services/crm-developement", destination: "/services/crm-development", permanent: true },
  { source: "/custom-crm-developement", destination: "/services/custom-crm-development", permanent: true },
  { source: "/services/custom-crm-developement", destination: "/services/custom-crm-development", permanent: true },
  { source: "/services/government-tender-filling", destination: "/services/government-tender-filing", permanent: true },
  { source: "/services/gem-tender-filling", destination: "/services/gem-tender-filing", permanent: true },

  // Design services (9) + case/slash variants
  { source: "/Website-design-package.php", destination: "/services/website-design-package", permanent: true },
  { source: "/website-design-package.php", destination: "/services/website-design-package", permanent: true },
  { source: "/brand-logo-design.php", destination: "/services/brand-logo-design", permanent: true },
  { source: "/static-website-design.php", destination: "/services/static-website-design", permanent: true },
  { source: "/responsive-website-design.php", destination: "/services/responsive-website-design", permanent: true },
  { source: "/dynamic-website-design.php", destination: "/services/dynamic-website-design", permanent: true },
  { source: "/ui-ux-design.php", destination: "/services/ui-ux-design", permanent: true },
  { source: "/ui/ux-design.php", destination: "/services/ui-ux-design", permanent: true },
  { source: "/landing-page-design.php", destination: "/services/landing-page-design", permanent: true },
  { source: "/graphic-design.php", destination: "/services/graphic-design", permanent: true },
  { source: "/custom-website-design.php", destination: "/services/custom-website-design", permanent: true },

  // Legacy 404 / demo stubs
  { source: "/404.html", destination: "/", permanent: true },
  { source: "/404-2.php", destination: "/", permanent: true },
  { source: "/404-2.html", destination: "/", permanent: true },
  { source: "/404-3.html", destination: "/", permanent: true },
  { source: "/404-4.html", destination: "/", permanent: true },
  { source: "/demo", destination: "/", permanent: true },
  { source: "/demo/", destination: "/", permanent: true },
];

const nextConfig: NextConfig = {
  pageExtensions: ["js", "jsx", "md", "mdx", "ts", "tsx"],
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return legacyRedirects;
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
};

const withMDX = createMDX({});

export default withMDX(nextConfig);
