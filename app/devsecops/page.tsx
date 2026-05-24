import { PageHero } from "@/components/shared/page-hero";
import { CTABlock } from "@/components/shared/cta-block";
import { FooterSection } from "@/components/layout/sections/footer";
import { ServiceLayout } from "@/components/shared/service-layout";

export const metadata = {
  title: "DevSecOps   Security Built Into Every Build & Deployment",
  description:
    "What is DevSecOps and why it matters. Bugrifix implements DevSecOps workflows, CI/CD security gates, SAST, secrets scanning, and IaC guardrails for teams shipping frequently.",
  alternates: { canonical: "https://bugrifix.com/devsecops" },
  openGraph: {
    title: "DevSecOps | Bugrifix Technologies",
    description:
      "Security embedded in every build   SAST, secrets scanning, IaC guardrails, and policy gates for fast-shipping teams.",
    url: "https://bugrifix.com/devsecops",
  },
};

export default function DevSecOpsPage() {
  return (
    <>
      <PageHero
        title="DevSecOps: Security Built Into Your Pipeline"
        description="Understand why security belongs in every step of your development and deployment process and how we implement it."
        badge="Special Focus"
      />
      <ServiceLayout
        overviewTitle="What DevSecOps means for your team"
        overview={[
          "DevSecOps embeds security into design, build, test, and deploy workflows so issues are found earlier.",
          "Instead of a last-minute audit, your pipeline enforces policies on every change.",
        ]}
        metrics={[
          {
            label: "Scan coverage",
            value: "Every build",
            description: "Automated checks from commit to release.",
          },
          {
            label: "Policy gates",
            value: "Configurable",
            description: "Adjust thresholds for your risk level.",
          },
          {
            label: "Team enablement",
            value: "Built in",
            description: "Runbooks and training included.",
          },
        ]}
        outcomes={[
          {
            title: "Shared security ownership",
            description: "Security becomes part of daily development.",
          },
          {
            title: "Earlier fixes",
            description: "Catch issues before they become incidents.",
          },
          {
            title: "Lower audit stress",
            description: "Continuous evidence for compliance reviews.",
          },
        ]}
        process={[
          {
            title: "Assess",
            description: "Review pipeline, tooling, and current gaps.",
          },
          {
            title: "Design",
            description: "Define checks and policies for your stack.",
          },
          {
            title: "Integrate",
            description: "Implement SAST, dependency, and IaC scanning.",
          },
          {
            title: "Improve",
            description: "Tune, document, and train for long-term success.",
          },
        ]}
        deliverables={[
          "Security checks embedded in CI/CD",
          "Policy thresholds and failure gates",
          "Secrets detection and container scanning",
          "Infrastructure-as-code guardrails",
          "Operational runbooks and training",
        ]}
        whoFor={[
          "Teams shipping frequently",
          "Organizations in regulated industries",
          "DevOps teams without security automation",
          "Engineering leaders needing audit readiness",
        ]}
      />
      <CTABlock />
      <FooterSection />
    </>
  );
}
