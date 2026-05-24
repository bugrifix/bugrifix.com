import { Suspense } from "react";
import { HeroSection } from "@/components/layout/sections/hero";
import { ServicesOverviewSection } from "@/components/layout/sections/services-overview";
import { OutcomesSection } from "@/components/layout/sections/outcomes";
import { TechStackSection } from "@/components/layout/sections/tech-stack";
import { EngagementSection } from "@/components/layout/sections/engagement";
import { WhyChooseSection } from "@/components/layout/sections/why-choose";
import { OurApproachSection } from "@/components/layout/sections/our-approach";
import { IndustriesSection } from "@/components/layout/sections/industries";
import { TestimonialSection } from "@/components/layout/sections/testimonial";
import { CaseStudySpotlightSection } from "@/components/layout/sections/case-study-spotlight";
import { WorkShowcaseSection } from "@/components/layout/sections/work-showcase";
import { FAQSection } from "@/components/layout/sections/faq";
import { CTASection } from "@/components/layout/sections/cta";
import { FooterSection } from "@/components/layout/sections/footer";

export const metadata = {
  title: "Bugrifix Technologies | Secure MVP, Shopify & DevSecOps",
  description:
    "Bugrifix Technologies builds secure MVPs, Shopify e-commerce stores, DevSecOps pipelines, and cloud-hardened platforms. Security-first digital products for ambitious teams worldwide.",
  alternates: { canonical: "https://bugrifix.com" },
  openGraph: {
    title: "Bugrifix Technologies | Secure MVP, Shopify & DevSecOps",
    description:
      "Security-first digital products: secure MVPs, Shopify stores, DevSecOps pipelines, and cloud hardening for ambitious teams worldwide.",
    url: "https://bugrifix.com",
    images: [
      {
        url: "https://bugrifix.com/images/og-image.png",
        width: 1200,
        height: 630,
      },
    ],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://bugrifix.com/#organization",
      name: "Bugrifix Technologies",
      url: "https://bugrifix.com",
      logo: {
        "@type": "ImageObject",
        url: "https://bugrifix.com/images/logos/logo_bugrifix_border.png",
      },
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+91-92745-61004",
        contactType: "customer service",
        email: "hr@bugrifix.com",
        availableLanguage: "English",
      },
      sameAs: [],
      description:
        "Bugrifix Technologies builds secure MVPs, Shopify e-commerce stores, DevSecOps pipelines, and cloud-hardened platforms.",
    },
    {
      "@type": "WebSite",
      "@id": "https://bugrifix.com/#website",
      url: "https://bugrifix.com",
      name: "Bugrifix Technologies",
      publisher: { "@id": "https://bugrifix.com/#organization" },
      potentialAction: {
        "@type": "SearchAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: "https://bugrifix.com/blog?q={search_term_string}",
        },
        "query-input": "required name=search_term_string",
      },
    },
    {
      "@type": "WebPage",
      "@id": "https://bugrifix.com/#webpage",
      url: "https://bugrifix.com",
      name: "Bugrifix Technologies | Secure MVP, Shopify & DevSecOps",
      isPartOf: { "@id": "https://bugrifix.com/#website" },
      about: { "@id": "https://bugrifix.com/#organization" },
      description:
        "Security-first digital products: secure MVPs, Shopify stores, DevSecOps pipelines, and cloud hardening.",
    },
    {
      "@type": "ProfessionalService",
      "@id": "https://bugrifix.com/#service",
      name: "Bugrifix Technologies",
      url: "https://bugrifix.com",
      telephone: "+91-92745-61004",
      email: "hr@bugrifix.com",
      priceRange: "$$",
      areaServed: "Worldwide",
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Digital Product Services",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: "Secure MVP Development" },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Shopify E-commerce Solutions",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "DevSecOps Implementation",
            },
          },
          {
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: "Bug Fixing & Debugging" },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Cloud & Infrastructure Security",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "AI-Powered Code Optimization",
            },
          },
        ],
      },
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* Above fold — render immediately */}
      <HeroSection />
      <ServicesOverviewSection />
      <OutcomesSection />

      {/* Below fold — wrapped in Suspense so they don't block initial paint */}
      <Suspense fallback={null}>
        <TechStackSection />
        <EngagementSection />
        <WhyChooseSection />
        <OurApproachSection />
        <IndustriesSection />
        <TestimonialSection />
        <CaseStudySpotlightSection />
        <WorkShowcaseSection />
        <FAQSection />
        <CTASection />
        <FooterSection />
      </Suspense>
    </>
  );
}
