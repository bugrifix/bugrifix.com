import { PageHero } from "@/components/shared/page-hero";
import { CTABlock } from "@/components/shared/cta-block";
import { FooterSection } from "@/components/layout/sections/footer";
import { ServiceLayout } from "@/components/shared/service-layout";

export const metadata = {
  title: "AI-Powered Code Optimization   Faster, Cleaner, Safer Code",
  description:
    "Improve performance and maintainability with AI-assisted refactoring. Bugrifix uses AI tooling with expert validation to deliver cleaner, faster, more secure code.",
  alternates: {
    canonical: "https://bugrifix.com/services/ai-code-optimization",
  },
  openGraph: {
    title: "AI-Powered Code Optimization | Bugrifix Technologies",
    description:
      "AI-assisted refactoring with expert validation   faster performance, reduced debt, and security uplift.",
    url: "https://bugrifix.com/services/ai-code-optimization",
  },
};

export default function AICodeOptimizationPage() {
  return (
    <>
      <PageHero
        title="AI-Powered Code Optimization"
        description="Leverage AI to refactor, optimize, and harden your codebase faster reviews, better performance, and fewer defects."
        badge="Services"
      />
      <ServiceLayout
        overviewTitle="AI-assisted refactoring with human validation"
        overview={[
          "We combine AI analysis with expert review to improve performance, maintainability, and security.",
          "Every change is validated by engineers before it reaches production.",
        ]}
        metrics={[
          {
            label: "Analysis speed",
            value: "Hours",
            description: "Large codebases reviewed quickly.",
          },
          {
            label: "Refactor scope",
            value: "Targeted",
            description: "High-impact improvements first.",
          },
          {
            label: "Quality gains",
            value: "+37%",
            description: "Typical code health uplift.",
          },
        ]}
        outcomes={[
          {
            title: "Performance gains",
            description: "Faster execution and improved resource use.",
          },
          {
            title: "Reduced debt",
            description: "Cleaner code with fewer maintenance burdens.",
          },
          {
            title: "Security uplift",
            description: "AI surface area reviewed by experts.",
          },
        ]}
        process={[
          {
            title: "Baseline",
            description: "Measure current performance and risk.",
          },
          {
            title: "AI analysis",
            description: "Generate refactor and optimization candidates.",
          },
          {
            title: "Human review",
            description: "Validate and prioritize recommendations.",
          },
          {
            title: "Rollout",
            description: "Implement changes with benchmarks and tests.",
          },
        ]}
        deliverables={[
          "Refactor and optimization PRs",
          "Performance benchmarks and before/after metrics",
          "Security fixes and hardening changes",
          "Code quality rules and linting guidance",
          "Optimization roadmap for ongoing work",
        ]}
        whoFor={[
          "Teams with large or legacy codebases",
          "Products facing performance bottlenecks",
          "Organizations wanting safer refactors",
          "Engineering teams short on review capacity",
        ]}
      />
      <CTABlock />
      <FooterSection />
    </>
  );
}
