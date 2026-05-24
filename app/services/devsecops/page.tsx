import { PageHero } from "@/components/shared/page-hero";
import { CTABlock } from "@/components/shared/cta-block";
import { FooterSection } from "@/components/layout/sections/footer";
import { ServiceLayout } from "@/components/shared/service-layout";

export const metadata = {
  title: "DevSecOps Implementation   Security in Every Build & Deploy",
  description:
    "Integrate security into your CI/CD and development lifecycle. Bugrifix implements DevSecOps practices, SAST, secrets scanning, and policy gates for safer, faster releases.",
  alternates: { canonical: "https://bugrifix.com/services/devsecops" },
  openGraph: {
    title: "DevSecOps Implementation | Bugrifix Technologies",
    description:
      "Security integrated into every build and deployment   SAST, secrets scanning, container checks, and policy gates.",
    url: "https://bugrifix.com/services/devsecops",
  },
};

export default function DevSecOpsServicePage() {
  return (
    <>
      <PageHero
        title="DevSecOps Implementation"
        description="Security integrated into every build and deployment not bolted on at the end. We design and implement DevSecOps that fits your pipeline."
        badge="Services"
      />
      <ServiceLayout
        overviewTitle="Integrate security into every release"
        overview={[
          "We embed security controls into your CI/CD pipeline so every build is evaluated before it ships.",
          "This keeps delivery fast while reducing vulnerabilities and compliance risk.",
        ]}
        metrics={[
          {
            label: "Pipeline coverage",
            value: "End to end",
            description: "Checks from commit through deployment.",
          },
          {
            label: "Detection time",
            value: "Minutes",
            description: "Automated scans run on every change.",
          },
          {
            label: "Compliance",
            value: "Continuous",
            description: "Audit trails with every release.",
          },
        ]}
        outcomes={[
          {
            title: "Safer releases",
            description: "Security checks built into the pipeline.",
          },
          {
            title: "Earlier detection",
            description: "Catch issues before they reach production.",
          },
          {
            title: "Consistent controls",
            description: "Policy enforcement across environments.",
          },
        ]}
        process={[
          {
            title: "Pipeline assessment",
            description: "Review current CI/CD and tooling gaps.",
          },
          {
            title: "Tooling design",
            description: "Select scanners and policy checks.",
          },
          {
            title: "Integration",
            description: "Add security gates without blocking velocity.",
          },
          {
            title: "Enablement",
            description: "Runbooks and training for your team.",
          },
        ]}
        deliverables={[
          "SAST, dependency, and secrets scanning",
          "Container and IaC security checks",
          "Policy thresholds and enforcement rules",
          "Alerting and reporting dashboards",
          "Documentation and training materials",
        ]}
        whoFor={[
          "Teams shipping weekly or daily",
          "Organizations with compliance needs",
          "DevOps teams lacking security automation",
          "Products scaling quickly",
        ]}
      />
      <CTABlock />
      <FooterSection />
    </>
  );
}
