import { PageHero } from "@/components/shared/page-hero";
import { CTABlock } from "@/components/shared/cta-block";
import { FooterSection } from "@/components/layout/sections/footer";
import { ServiceLayout } from "@/components/shared/service-layout";

export const metadata = {
  title: "Cloud & Infrastructure Security   AWS, GCP & Azure Hardening",
  description:
    "Harden cloud environments and infrastructure as code. Bugrifix secures AWS, GCP, and Azure with least-privilege IAM, IaC guardrails, and continuous compliance monitoring.",
  alternates: { canonical: "https://bugrifix.com/services/cloud-security" },
  openGraph: {
    title: "Cloud & Infrastructure Security | Bugrifix Technologies",
    description:
      "AWS, GCP, and Azure hardening   least-privilege IAM, IaC guardrails, and continuous compliance.",
    url: "https://bugrifix.com/services/cloud-security",
  },
};

export default function CloudSecurityPage() {
  return (
    <>
      <PageHero
        title="Cloud & Infrastructure Security"
        description="Your cloud footprint is only as secure as its configuration. We help you harden environments and adopt secure infrastructure-as-code practices."
        badge="Services"
      />
      <ServiceLayout
        overviewTitle="Harden cloud environments with guardrails"
        overview={[
          "We secure AWS, GCP, and Azure environments with least-privilege access, encryption, and monitored configurations.",
          "Infrastructure-as-code and policy guardrails keep changes safe and auditable over time.",
        ]}
        metrics={[
          {
            label: "Cloud coverage",
            value: "AWS, GCP, Azure",
            description: "Multi-cloud support for modern teams.",
          },
          {
            label: "IaC focus",
            value: "Policy-led",
            description: "Secure configurations enforced by code.",
          },
          {
            label: "Risk reduction",
            value: "High",
            description: "Misconfiguration prevention built in.",
          },
        ]}
        outcomes={[
          {
            title: "Reduced exposure",
            description: "Minimize misconfigurations and data leaks.",
          },
          {
            title: "Audit ready",
            description: "Evidence and controls aligned to standards.",
          },
          {
            title: "Safe changes",
            description: "Controlled infrastructure updates with guardrails.",
          },
        ]}
        process={[
          {
            title: "Inventory and baseline",
            description: "Review current cloud posture and risks.",
          },
          {
            title: "Policy design",
            description: "Define least-privilege and configuration rules.",
          },
          {
            title: "Hardening",
            description: "Implement secure configurations and IaC fixes.",
          },
          {
            title: "Monitoring",
            description: "Enable alerts and continuous compliance checks.",
          },
        ]}
        deliverables={[
          "Hardened IAM roles and access policies",
          "Network segmentation and encryption guidance",
          "IaC remediation and guardrail rules",
          "Logging and monitoring configuration",
          "Compliance mapping to standards",
        ]}
        whoFor={[
          "Teams running production workloads in the cloud",
          "Organizations preparing for audits",
          "Engineering teams adopting IaC",
          "Security teams needing continuous visibility",
        ]}
      />
      <CTABlock />
      <FooterSection />
    </>
  );
}
