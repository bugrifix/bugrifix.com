"use client";

import { motion } from "framer-motion";
import { FileText, Search, ShieldCheck, Rocket } from "lucide-react";
import { fadeUp, fadeUpDelay, viewport } from "@/lib/motion";

const steps = [
  {
    title: "Discovery Call",
    description:
      "We map your goals, stack, and risk profile in a quick onboarding session.",
    icon: FileText,
  },
  {
    title: "Security Review",
    description:
      "We assess architecture, code, and cloud posture to prioritize what matters.",
    icon: Search,
  },
  {
    title: "Implementation",
    description:
      "Fixes, hardening, and DevSecOps improvements shipped in short cycles.",
    icon: ShieldCheck,
  },
  {
    title: "Launch Support",
    description:
      "We validate outcomes and keep your release secure and reliable.",
    icon: Rocket,
  },
];

export const EngagementSection = () => {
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
          <p className="section-kicker text-lg">Engagement</p>
          <h2 className="section-heading mt-2 font-heading text-4xl font-bold tracking-tight text-foreground md:text-5xl">
            A Professional, Proven Process
          </h2>
          <p className="mt-4 text-muted-foreground">
            Structured delivery that keeps stakeholders aligned and security
            outcomes predictable.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-6 md:grid-cols-4">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.title}
                className="rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-muted-foreground/40 hover:shadow-[0_0_24px_-10px_hsl(var(--foreground)/0.2)]"
                variants={fadeUpDelay(index * 0.08)}
                initial="hidden"
                whileInView="show"
                viewport={viewport}
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted/60 text-muted-foreground">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-foreground">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {step.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
