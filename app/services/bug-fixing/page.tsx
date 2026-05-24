import { PageHero } from "@/components/shared/page-hero";
import { CTABlock } from "@/components/shared/cta-block";
import { FooterSection } from "@/components/layout/sections/footer";
import { ServiceLayout } from "@/components/shared/service-layout";

export const metadata = {
  title: "Bug Fixing & Debugging   Fast Resolution for Production Issues",
  description:
    "Fast, reliable resolution of critical bugs and technical debt. Bugrifix provides expert bug fixing and debugging for production systems with < 2hr response time.",
  alternates: { canonical: "https://bugrifix.com/services/bug-fixing" },
  openGraph: {
    title: "Bug Fixing & Debugging | Bugrifix Technologies",
    description:
      "Critical bugs fixed fast   < 2hr response, root cause analysis, and security patching included.",
    url: "https://bugrifix.com/services/bug-fixing",
  },
};

export default function BugFixingPage() {
  return (
    <>
      <PageHero
        title="Bug Fixing & Debugging"
        description="Critical bugs don’t wait. We help you diagnose, fix, and harden so your systems stay stable and secure."
        badge="Services"
      />
      <ServiceLayout
        overviewTitle="Rapid incident recovery and stability"
        overview={[
          "We provide expert debugging for production incidents, security bugs, and performance bottlenecks.",
          "Our fixes are paired with root-cause analysis so issues do not return.",
        ]}
        metrics={[
          {
            label: "Response time",
            value: "< 2 hrs",
            description: "Critical issues triaged quickly.",
          },
          {
            label: "Fix velocity",
            value: "1-5 days",
            description: "Typical resolution window based on severity.",
          },
          {
            label: "Risk reduction",
            value: "High",
            description: "Security and stability focus in every fix.",
          },
        ]}
        outcomes={[
          {
            title: "Faster recovery",
            description: "Restore stability with minimal disruption to users.",
          },
          {
            title: "Reduced recurrence",
            description: "Root cause fixes and hardening recommendations.",
          },
          {
            title: "Stronger systems",
            description:
              "Performance, security, and reliability improved together.",
          },
        ]}
        process={[
          {
            title: "Triage and reproduce",
            description: "Confirm scope, impact, and reproduction steps.",
          },
          {
            title: "Root cause analysis",
            description: "Identify underlying code or infrastructure issues.",
          },
          {
            title: "Fix and test",
            description: "Implement safe changes with validation checks.",
          },
          {
            title: "Post-incident report",
            description: "Share findings and prevention guidance.",
          },
        ]}
        deliverables={[
          "Targeted fix PRs and deployment guidance",
          "Root cause summary and impact analysis",
          "Security patching where applicable",
          "Test coverage or regression recommendations",
          "Monitoring and alerting improvements",
        ]}
        whoFor={[
          "Teams facing production outages",
          "Products with growing technical debt",
          "Security bugs and vulnerability fixes",
          "Performance issues blocking growth",
        ]}
      />
      <CTABlock />
      <FooterSection />
    </>
  );
}
