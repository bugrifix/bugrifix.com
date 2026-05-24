"use client";

import { motion } from "framer-motion";

interface ServiceMetric {
  label: string;
  value: string;
  description: string;
}

interface ServiceItem {
  title: string;
  description: string;
}

interface ServiceLayoutProps {
  kicker?: string;
  overviewTitle: string;
  overview: string[];
  metrics: ServiceMetric[];
  outcomesTitle?: string;
  outcomes: ServiceItem[];
  processTitle?: string;
  process: ServiceItem[];
  deliverablesTitle?: string;
  deliverables: string[];
  whoForTitle?: string;
  whoFor: string[];
}

const MotionSection = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <motion.section
    className={className}
    initial={{ opacity: 0, y: 8 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.25 }}
  >
    {children}
  </motion.section>
);

export const ServiceLayout = ({
  kicker = "Overview",
  overviewTitle,
  overview,
  metrics,
  outcomesTitle = "Outcomes",
  outcomes,
  processTitle = "Process",
  process,
  deliverablesTitle = "Deliverables",
  deliverables,
  whoForTitle = "Who this is for",
  whoFor,
}: ServiceLayoutProps) => {
  return (
    <main className="container py-16 md:py-24">
      <div className="mx-auto max-w-5xl space-y-16">
        <MotionSection className="grid gap-8 rounded-2xl border border-border bg-card/50 p-8 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/80 hover:shadow-[0_0_26px_-6px_hsl(var(--primary)/0.35)] md:grid-cols-[1.2fr_1fr] md:p-10">
          <div>
            <p className="section-kicker text-lg">{kicker}</p>
            <h2 className="section-heading mt-2 font-heading text-3xl font-bold text-foreground md:text-4xl">
              {overviewTitle}
            </h2>
            {overview.map((item) => (
              <p key={item} className="mt-4 text-muted-foreground">
                {item}
              </p>
            ))}
          </div>
          <div className="grid gap-4">
            {metrics.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-border bg-background/70 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/80 hover:shadow-[0_0_24px_-8px_hsl(var(--primary)/0.3)]"
              >
                <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground">{item.label}</p>
                <p className="mt-2 text-2xl font-semibold text-foreground">{item.value}</p>
                <p className="mt-2 text-sm text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </MotionSection>

        <MotionSection className="grid gap-6 md:grid-cols-3">
          {outcomes.map((item, index) => (
            <motion.div
              key={item.title}
              className="rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/80 hover:shadow-[0_0_26px_-6px_hsl(var(--primary)/0.35)]"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.2, delay: index * 0.04 }}
            >
              <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground">{outcomesTitle}</p>
              <h3 className="mt-3 text-lg font-semibold text-foreground">{item.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{item.description}</p>
            </motion.div>
          ))}
        </MotionSection>

        <MotionSection>
          <div className="mx-auto max-w-3xl text-center">
            <p className="section-kicker text-lg">{processTitle}</p>
            <h2 className="section-heading mt-2 font-heading text-3xl font-bold text-foreground md:text-4xl">
              A structured engagement path
            </h2>
            <p className="mt-4 text-muted-foreground">
              We run short, transparent cycles that keep stakeholders aligned and security measurable.
            </p>
          </div>
        </MotionSection>

        <MotionSection className="grid gap-6 md:grid-cols-4">
          {process.map((item, index) => (
            <motion.div
              key={item.title}
              className="rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/80 hover:shadow-[0_0_26px_-6px_hsl(var(--primary)/0.35)]"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.2, delay: index * 0.04 }}
            >
              <h3 className="text-lg font-semibold text-foreground">{item.title}</h3>
              <p className="mt-3 text-sm text-muted-foreground">{item.description}</p>
            </motion.div>
          ))}
        </MotionSection>

        <MotionSection className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/80 hover:shadow-[0_0_26px_-6px_hsl(var(--primary)/0.35)]">
            <h3 className="text-lg font-semibold text-foreground">{deliverablesTitle}</h3>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              {deliverables.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/80 hover:shadow-[0_0_26px_-6px_hsl(var(--primary)/0.35)]">
            <h3 className="text-lg font-semibold text-foreground">{whoForTitle}</h3>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              {whoFor.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </MotionSection>
      </div>
    </main>
  );
};
