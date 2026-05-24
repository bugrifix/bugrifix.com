import { PageHero } from "@/components/shared/page-hero";
import { CTABlock } from "@/components/shared/cta-block";
import { FooterSection } from "@/components/layout/sections/footer";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { LearnMoreLink } from "@/components/shared/learn-more-link";
import {
  Code2,
  Bug,
  ShieldCheck,
  GitBranch,
  Cloud,
  Sparkles,
  ShoppingCart,
} from "lucide-react";
import { SERVICES } from "@/lib/constants";

const icons: Record<string, React.ElementType> = {
  "secure-mvp": Code2,
  "bug-fixing": Bug,
  "shopify-ecommerce": ShoppingCart,
  devsecops: GitBranch,
  "cloud-security": Cloud,
  "ai-code-optimization": Sparkles,
};

export const metadata = {
  title: "Services   Secure MVP, Shopify, DevSecOps & Cloud Security",
  description:
    "Bugrifix Technologies offers secure MVP development, Shopify e-commerce solutions, DevSecOps implementation, bug fixing, cloud security, and AI-powered code optimization.",
  alternates: { canonical: "https://bugrifix.com/services" },
  openGraph: {
    title: "Services | Bugrifix Technologies",
    description:
      "Secure MVP, Shopify, DevSecOps, bug fixing, cloud security, and AI code optimization.",
    url: "https://bugrifix.com/services",
  },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="Our Services"
        description="End-to-end development, e-commerce, security, and optimization services. From secure MVPs to Shopify stores and scalable platforms, we deliver with a product-first approach."
        badge="What We Offer"
      />
      <main className="container py-16 md:py-24">
        <section className="mx-auto max-w-5xl rounded-2xl border border-border bg-card/50 p-8 md:p-10">
          <div className="grid gap-8 md:grid-cols-[1.2fr_1fr]">
            <div>
              <p className="section-kicker text-lg">Our Approach</p>
              <h2 className="section-heading mt-2 font-heading text-3xl font-bold text-foreground md:text-4xl">
                Product-led delivery, built for speed
              </h2>
              <p className="mt-4 text-muted-foreground">
                We assess your product, define a clear scope, and ship in short
                cycles. UX, performance, and security are baked in from day one
                so you move faster without increasing risk.
              </p>
            </div>
            <div className="grid gap-4">
              {[
                { label: "Response time", value: "< 2 hrs" },
                { label: "Security wins", value: "1k+" },
                { label: "Quality uplift", value: "+37%" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-border bg-background/70 p-5"
                >
                  <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground">
                    {item.label}
                  </p>
                  <p className="mt-2 text-2xl font-semibold text-foreground">
                    {item.value}
                  </p>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Benchmarks from recent delivery engagements.
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-16 grid gap-6 md:grid-cols-4">
          {[
            {
              title: "Discovery",
              body: "We learn your goals, stack, and security priorities.",
            },
            {
              title: "Assessment",
              body: "UX, architecture, store, and code review to define the right scope.",
            },
            {
              title: "Execution",
              body: "Design, development, integrations, fixes, and hardening shipped fast.",
            },
            {
              title: "Validation",
              body: "Testing, monitoring, and release readiness checks.",
            },
          ].map((step) => (
            <div
              key={step.title}
              className="rounded-2xl border border-border bg-card p-6"
            >
              <h3 className="text-lg font-semibold text-foreground">
                {step.title}
              </h3>
              <p className="mt-3 text-sm text-muted-foreground">{step.body}</p>
            </div>
          ))}
        </section>

        <section className="mt-16">
          <div className="mx-auto max-w-3xl text-center">
            <p className="section-kicker text-lg">Service Areas</p>
            <h2 className="section-heading mt-2 font-heading text-3xl font-bold text-foreground md:text-4xl">
              Digital product services that scale
            </h2>
            <p className="mt-4 text-muted-foreground">
              Choose a focused engagement or combine services for full coverage
              across your product lifecycle.
            </p>
          </div>
        </section>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => {
            const Icon = icons[service.slug] ?? ShieldCheck;
            return (
              <Card
                key={service.slug}
                className="flex flex-col border-border bg-card transition-all duration-300 hover:border-primary/25 hover:shadow-[0_0_24px_-6px_hsl(var(--primary)/0.15)]"
              >
                <CardHeader className="flex flex-col gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-muted/60 text-muted-foreground">
                    <Icon className="h-6 w-6" />
                  </div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                  <CardDescription className="text-muted-foreground">
                    {service.shortDesc}
                  </CardDescription>
                  <LearnMoreLink href={service.href} className="mt-2" />
                </CardHeader>
              </Card>
            );
          })}
        </div>
        <section className="mx-auto mt-20 max-w-4xl rounded-2xl border border-border bg-card/50 p-8 md:p-10">
          <h2 className="font-heading text-xl font-bold text-foreground">
            Plan your next engagement
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Let us scope the right mix of product design, Shopify, engineering,
            security, and DevSecOps support for your team.
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <LearnMoreLink href="/devsecops">DevSecOps</LearnMoreLink>
            <LearnMoreLink href="/case-studies">Case Studies</LearnMoreLink>
            <LearnMoreLink href="/contact">Contact</LearnMoreLink>
          </div>
        </section>
      </main>
      <CTABlock />
      <FooterSection />
    </>
  );
}
