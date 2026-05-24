"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Timer, Sparkles, Check } from "lucide-react";
import { fadeUp, fadeUpDelay, viewport } from "@/lib/motion";

const stats = [
  {
    label: "Avg. Response Time",
    value: "< 2 hrs",
    description: "Critical issues triaged fast to reduce downtime.",
    icon: Timer,
  },
  {
    label: "Security Wins",
    value: "1k+",
    description: "Vulnerabilities fixed across modern stacks.",
    icon: ShieldCheck,
  },
  {
    label: "Quality Boost",
    value: "+37%",
    description: "Code health improvements after optimization.",
    icon: Sparkles,
  },
];

const deliverables = [
  "Threat modeling and secure architecture",
  "DevSecOps pipelines and policy gates",
  "Penetration testing and remediation",
  "Cloud hardening and runtime guardrails",
  "Secure MVP delivery and launch support",
  "Ongoing monitoring and incident response",
];

export const OutcomesSection = () => {
  return (
    <section className="border-b border-border/40 bg-background py-16 md:py-24">
      <div className="container">
        <motion.div
          className="mx-auto max-w-2xl text-center"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
        >
          <p className="section-kicker text-lg">Outcomes</p>
          <h2 className="section-heading mt-2 font-heading text-4xl font-bold tracking-tight text-foreground md:text-5xl">
            Security Impact, Measured
          </h2>
          <p className="mt-4 text-muted-foreground">
            Clear results that show how security and delivery improve when teams
            work with Bugrifix.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {stats.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.label}
                className="rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-muted-foreground/40 hover:shadow-[0_0_24px_-10px_hsl(var(--foreground)/0.2)]"
                variants={fadeUpDelay(index * 0.08)}
                initial="hidden"
                whileInView="show"
                viewport={viewport}
              >
                <div className="flex items-center gap-3 text-muted-foreground">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted/60">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="text-sm uppercase tracking-[0.2em]">
                    {item.label}
                  </span>
                </div>
                <div className="mt-4 text-3xl font-semibold text-foreground">
                  {item.value}
                </div>
                <p className="mt-2 text-sm text-muted-foreground">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          className="mt-12 rounded-2xl border border-border bg-card/60 p-8 transition-all duration-300 hover:border-muted-foreground/40 hover:shadow-[0_0_24px_-10px_hsl(var(--foreground)/0.2)]"
          variants={fadeUpDelay(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
        >
          <div className="grid gap-6 md:grid-cols-[1.2fr_1fr]">
            <div>
              <h3 className="text-xl font-semibold text-foreground">
                What your team gets
              </h3>
              <p className="mt-2 text-muted-foreground">
                Practical, production-ready security work that supports product
                velocity.
              </p>
            </div>
            <ul className="grid gap-3 text-sm text-muted-foreground sm:grid-cols-2">
              {deliverables.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="mt-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-muted/60 text-muted-foreground">
                    <Check className="h-3 w-3" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
