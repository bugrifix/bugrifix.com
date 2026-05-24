import { PageHero } from "@/components/shared/page-hero";
import { CTABlock } from "@/components/shared/cta-block";
import { FooterSection } from "@/components/layout/sections/footer";
import { ServiceLayout } from "@/components/shared/service-layout";

export const metadata = {
  title: "Secure MVP Development   Ship Fast Without Security Debt",
  description:
    "Build your minimum viable product with security built in from day one. Bugrifix delivers secure MVP development for startups and enterprises in 2–6 weeks.",
  alternates: { canonical: "https://bugrifix.com/services/secure-mvp" },
  openGraph: {
    title: "Secure MVP Development | Bugrifix Technologies",
    description:
      "Ship your MVP in 2–6 weeks with security, auth, and scalable architecture built in from day one.",
    url: "https://bugrifix.com/services/secure-mvp",
  },
};

export default function SecureMVPPage() {
  return (
    <>
      <PageHero
        title="Secure MVP Development"
        description="Ship your minimum viable product faster without compromising on security. We build MVPs that are ready for scale and scrutiny."
        badge="Services"
      />
      <ServiceLayout
        overviewTitle="MVPs built secure from day one"
        overview={[
          "We design and ship MVPs with authentication, authorization, and data protection in place so your first users are protected.",
          "Security debt created at launch is expensive to fix. We help you avoid rework while keeping delivery fast.",
        ]}
        metrics={[
          {
            label: "Launch readiness",
            value: "2-6 weeks",
            description: "Typical delivery window for a secure MVP scope.",
          },
          {
            label: "Security baseline",
            value: "Day 1",
            description: "Core safeguards included before first release.",
          },
          {
            label: "Growth ready",
            value: "Built-in",
            description: "Scalable architecture patterns from the start.",
          },
        ]}
        outcomes={[
          {
            title: "Secure foundation",
            description:
              "Authentication, data protection, and safe defaults baked in.",
          },
          {
            title: "Investor confidence",
            description:
              "Security posture that supports diligence and enterprise deals.",
          },
          {
            title: "Scalable roadmap",
            description: "Architecture that is ready for growth and audits.",
          },
        ]}
        process={[
          {
            title: "Discovery and scope",
            description: "Define product goals, users, and critical risks.",
          },
          {
            title: "Threat modeling",
            description: "Identify the highest impact security controls early.",
          },
          {
            title: "Build and review",
            description: "Ship in short sprints with secure code reviews.",
          },
          {
            title: "Launch hardening",
            description: "Finalize deployment guardrails and monitoring.",
          },
        ]}
        deliverables={[
          "Secure authentication and role-based access",
          "Data encryption and secure storage practices",
          "CI/CD guardrails and secrets management",
          "Infrastructure baseline for AWS, GCP, or Azure",
          "Security documentation for future audits",
        ]}
        whoFor={[
          "Founders launching a new product",
          "Teams raising capital or seeking enterprise buyers",
          "Products handling sensitive user data",
          "Organizations preparing for compliance",
        ]}
      />
      <CTABlock />
      <FooterSection />
    </>
  );
}
