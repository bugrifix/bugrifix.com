import { PageHero } from "@/components/shared/page-hero";
import { CTABlock } from "@/components/shared/cta-block";
import { FooterSection } from "@/components/layout/sections/footer";
import { LearnMoreLink } from "@/components/shared/learn-more-link";
import { SITE } from "@/lib/constants";

export const metadata = {
  title: "About Us   Security-First Engineering Partner",
  description:
    "Learn about Bugrifix Technologies   a security-first engineering partner helping product teams ship secure MVPs, Shopify stores, and DevSecOps pipelines with confidence.",
  alternates: { canonical: "https://bugrifix.com/about" },
  openGraph: {
    title: "About Bugrifix Technologies",
    description:
      "Security-first engineering partner for ambitious product teams worldwide.",
    url: "https://bugrifix.com/about",
  },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About Bugrifix Technologies"
        description="We exist to make the digital world more secure one codebase and one infrastructure at a time."
        badge="Our Story"
      />
      <main className="container py-16 md:py-24">
        <div className="mx-auto max-w-5xl space-y-16">
          <section className="grid gap-8 rounded-2xl border border-border bg-card/50 p-8 md:grid-cols-[1.3fr_1fr] md:p-10">
            <div>
              <p className="section-kicker text-lg">Who We Are</p>
              <h2 className="section-heading mt-2 font-heading text-3xl font-bold text-foreground md:text-4xl">
                A security-first engineering partner
              </h2>
              <p className="mt-4 text-muted-foreground">
                {SITE.name} helps product teams ship with confidence. We combine
                cybersecurity, secure development, and DevSecOps delivery so
                your releases move fast without opening risk.
              </p>
              <p className="mt-4 text-muted-foreground">
                From early-stage MVPs to enterprise platforms, we embed security
                in your roadmap, code, and infrastructure while keeping delivery
                practical and measurable.
              </p>
            </div>
            <div className="grid gap-4">
              <div className="rounded-xl border border-border bg-background/70 p-5">
                <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground">
                  Founded
                </p>
                <p className="mt-2 text-2xl font-semibold text-foreground">
                  Security-led teams
                </p>
                <p className="mt-2 text-sm text-muted-foreground">
                  Built by engineers who have shipped products and handled real
                  incidents.
                </p>
              </div>
              <div className="rounded-xl border border-border bg-background/70 p-5">
                <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground">
                  Focus
                </p>
                <p className="mt-2 text-2xl font-semibold text-foreground">
                  Secure delivery
                </p>
                <p className="mt-2 text-sm text-muted-foreground">
                  We align security work with business outcomes and release
                  cadence.
                </p>
              </div>
            </div>
          </section>

          <section className="grid gap-6 md:grid-cols-3">
            {[
              {
                title: "Mission",
                body: "Make security accessible and actionable for every product team we work with.",
              },
              {
                title: "Vision",
                body: "A world where secure software is the default, not the exception.",
              },
              {
                title: "Promise",
                body: "Clear communication, rapid delivery, and measurable risk reduction.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-border bg-card p-6"
              >
                <h3 className="text-lg font-semibold text-foreground">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm text-muted-foreground">
                  {item.body}
                </p>
              </div>
            ))}
          </section>

          <section className="grid gap-8 md:grid-cols-[1.2fr_1fr]">
            <div className="space-y-4">
              <h2 className="font-heading text-2xl font-bold text-foreground">
                The Problem We Solve
              </h2>
              <p className="text-muted-foreground">
                Teams are expected to ship quickly while handling growing
                security and compliance demands. Traditional dev shops treat
                security as a final checklist. We treat it as part of the build.
              </p>
              <p className="text-muted-foreground">
                Our approach blends development, DevOps, and security expertise,
                so you get faster fixes, safer deployments, and architecture
                that stands up to real-world threats.
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-card/60 p-6">
              <h3 className="text-lg font-semibold text-foreground">
                What we deliver
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
                <li>Secure MVP builds with security baked in</li>
                <li>Vulnerability remediation and bug fixing</li>
                <li>DevSecOps pipelines with guardrails</li>
                <li>Cloud hardening and runtime monitoring</li>
                <li>AI-assisted code optimization</li>
              </ul>
            </div>
          </section>

          <section className="rounded-2xl border border-border bg-card/50 p-8 md:p-10">
            <div className="grid gap-6 md:grid-cols-3">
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
                  <p className="mt-2 text-3xl font-semibold text-foreground">
                    {item.value}
                  </p>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Benchmarks from recent delivery engagements.
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-border bg-card p-6">
              <h3 className="text-lg font-semibold text-foreground">
                How we work
              </h3>
              <ol className="mt-4 space-y-3 text-sm text-muted-foreground">
                <li>1. Discovery and risk mapping</li>
                <li>2. Security review and prioritization</li>
                <li>3. Implementation in short cycles</li>
                <li>4. Validation, monitoring, and support</li>
              </ol>
            </div>
            <div className="rounded-2xl border border-border bg-card p-6">
              <h3 className="text-lg font-semibold text-foreground">
                Our values
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
                <li>Trust through honest assessment</li>
                <li>Excellence in security and performance</li>
                <li>Partnership over handoffs</li>
                <li>Continuous learning and improvement</li>
              </ul>
            </div>
          </section>

          <section className="mx-auto max-w-4xl rounded-2xl border border-border bg-card/50 p-8 md:p-10">
            <h2 className="font-heading text-xl font-bold text-foreground">
              Next steps
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Explore our services, review success stories, or start a
              conversation with our team.
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <LearnMoreLink href="/services">Our Services</LearnMoreLink>
              <LearnMoreLink href="/case-studies">Case Studies</LearnMoreLink>
              <LearnMoreLink href="/contact">Contact Us</LearnMoreLink>
            </div>
          </section>
        </div>
      </main>
      <CTABlock />
      <FooterSection />
    </>
  );
}
