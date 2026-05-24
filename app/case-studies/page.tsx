import { PageHero } from "@/components/shared/page-hero";
import { CTABlock } from "@/components/shared/cta-block";
import { FooterSection } from "@/components/layout/sections/footer";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { LearnMoreLink } from "@/components/shared/learn-more-link";

const caseStudies = [
  {
    title: "FinTech Startup: Secure MVP to Production",
    problem:
      "A seed-stage fintech needed to launch an MVP that could pass a security review from their first banking partner. Their initial build had been done quickly with minimal security focus.",
    solution:
      "We conducted a security assessment, fixed critical issues (auth, data handling, API security), and implemented secure deployment and monitoring. We also introduced basic DevSecOps checks in their CI pipeline.",
    impact:
      "MVP launched on schedule; passed partner security review. Zero critical findings in follow-up audit. Team adopted our security checklist for future features.",
    tags: ["Secure MVP", "Security Audit", "DevSecOps"],
  },
  {
    title: "HealthTech: Legacy App Hardening & Bug Remediation",
    problem:
      "A healthtech company had accumulated technical debt and several production bugs that were affecting user trust. They needed fixes without a full rewrite.",
    solution:
      "We prioritized critical bugs and security-related issues, refactored high-risk modules, and improved logging and error handling. We also ran a focused security assessment and provided a remediation roadmap.",
    impact:
      "Critical bugs resolved within weeks. Security posture improved; several high-severity issues fixed. Clear roadmap for ongoing hardening.",
    tags: ["Bug Fixing", "Cybersecurity", "Refactoring"],
  },
  {
    title: "B2B SaaS: DevSecOps Pipeline Implementation",
    problem:
      "A growing B2B SaaS company was deploying multiple times per day but had no automated security checks. They needed to meet customer security questionnaires and reduce deployment risk.",
    solution:
      "We designed and implemented a DevSecOps pipeline: dependency scanning, SAST, secrets detection, and container scanning in their existing GitHub Actions workflow. We also added infrastructure-as-code checks for their Terraform repos.",
    impact:
      "Every PR and deployment now runs security gates. Vulnerable dependencies and misconfigurations are caught before production. Sales and compliance can point to a documented, automated security process.",
    tags: ["DevSecOps", "CI/CD", "Cloud Security"],
  },
  {
    title: "Skyliora: Full-Stack Ecommerce for a Jewelry Brand",
    problem:
      "A jewelry brand needed a premium ecommerce experience with secure checkout, inventory syncing, and a scalable catalog for new collections.",
    solution:
      "We delivered full-stack ecommerce: product management, secure payments, order flows, and performance tuning for high-resolution imagery and fast browsing.",
    impact:
      "Launched a polished shopping experience with reliable order fulfillment, improved page speed, and a smoother purchase journey.",
    tags: ["Full Stack", "Ecommerce", "Performance"],
  },
  {
    title: "Akshira Jewels: Ecommerce + Inventory Management",
    problem:
      "The team needed a robust ecommerce storefront plus a custom inventory management system to track stock, variants, and store operations.",
    solution:
      "We built the full-stack storefront and a dedicated inventory management app with role-based access, real-time stock updates, and low-stock alerts.",
    impact:
      "Reduced stock errors, improved operational visibility, and enabled faster product updates across sales channels.",
    tags: ["Full Stack", "Inventory", "Retail"],
  },
  {
    title: "Eira Candles: Full-Stack Commerce and Brand Experience",
    problem:
      "A premium candle brand wanted a modern storefront with reliable fulfillment and an experience that matched their brand.",
    solution:
      "We implemented a full-stack ecommerce build with secure checkout, optimized product pages, and streamlined order management.",
    impact:
      "Delivered a clean, fast shopping experience with improved conversion and simplified operations for the team.",
    tags: ["Full Stack", "Ecommerce", "Brand"],
  },
  {
    title: "Logistics SaaS: Real-Time Operations Dashboard",
    problem:
      "A logistics company needed a unified view of orders, fleet status, and SLA risks to reduce delays.",
    solution:
      "We built a real-time dashboard with event-driven updates, alerting workflows, and role-based access for operations teams.",
    impact:
      "Improved on-time delivery visibility and reduced response time to SLA risks.",
    tags: ["Full Stack", "Real-Time", "Operations"],
  },
  {
    title: "Enterprise Retail: Secure Omnichannel Reporting",
    problem:
      "Leadership lacked a reliable, secure reporting layer across multiple stores and systems.",
    solution:
      "We created a secure reporting service with automated ETL, access controls, and audit-ready exports.",
    impact:
      "Enabled consistent metrics across regions and faster decision-making with trusted data.",
    tags: ["Data", "Security", "Enterprise"],
  },
];

export const metadata = {
  title: "Case Studies   Real Projects, Real Results",
  description:
    "Real-world Bugrifix engagements: secure MVP development for FinTech, Shopify e-commerce for DTC brands, DevSecOps pipelines for SaaS, and cloud security for HealthTech.",
  alternates: { canonical: "https://bugrifix.com/case-studies" },
  openGraph: {
    title: "Case Studies | Bugrifix Technologies",
    description:
      "Secure MVPs, Shopify stores, DevSecOps pipelines, and cloud hardening   real projects and measurable outcomes.",
    url: "https://bugrifix.com/case-studies",
  },
};

export default function CaseStudiesPage() {
  return (
    <>
      <PageHero
        title="Case Studies & Projects"
        description="Types of projects we work on and example outcomes. Problem → Solution → Impact."
        badge="Work"
      />
      <main className="container py-16 md:py-24">
        <div className="mx-auto max-w-3xl text-center text-muted-foreground">
          <p>
            We work on secure MVP builds, Shopify e-commerce solutions, bug
            fixing and debugging, DevSecOps implementation, cloud security, and
            AI-powered code optimization. The examples below are representative
            of the kinds of challenges we solve and the results we deliver.
          </p>
        </div>
        <div className="mt-14 space-y-12">
          {caseStudies.map((cs) => (
            <Card
              key={cs.title}
              className="border-border bg-card transition-all duration-300 hover:border-primary/20 hover:shadow-[0_0_24px_-6px_hsl(var(--primary)/0.15)]"
            >
              <CardHeader>
                <div className="flex flex-wrap gap-2">
                  {cs.tags.map((tag) => (
                    <Badge
                      key={tag}
                      variant="secondary"
                      className="font-normal"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
                <CardTitle className="font-heading text-xl">
                  {cs.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="font-semibold text-foreground">Problem</h3>
                  <CardDescription className="mt-1">
                    {cs.problem}
                  </CardDescription>
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">Solution</h3>
                  <CardDescription className="mt-1">
                    {cs.solution}
                  </CardDescription>
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">Impact</h3>
                  <CardDescription className="mt-1">
                    {cs.impact}
                  </CardDescription>
                </div>
                <LearnMoreLink href="/contact" className="mt-2">
                  Discuss your project
                </LearnMoreLink>
              </CardContent>
            </Card>
          ))}
        </div>
        <section className="mx-auto mt-20 max-w-3xl rounded-2xl border border-border bg-card/50 p-8 md:p-10">
          <h2 className="font-heading text-xl font-bold text-foreground">
            Related
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Explore our services or discuss a similar project.
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <LearnMoreLink href="/services">Our Services</LearnMoreLink>
            <LearnMoreLink href="/devsecops">DevSecOps</LearnMoreLink>
            <LearnMoreLink href="/contact">Discuss your project</LearnMoreLink>
          </div>
        </section>
      </main>
      <CTABlock />
      <FooterSection />
    </>
  );
}
