"use client";

import { motion } from "framer-motion";
import { fadeUp, fadeUpDelay, viewport } from "@/lib/motion";

const steps = [
  {
    step: "01",
    title: "Assess",
    desc: "We review your architecture, codebase, and threat model to identify gaps and priorities.",
  },
  {
    step: "02",
    title: "Design",
    desc: "Security requirements are defined and integrated into your roadmap no afterthoughts.",
  },
  {
    step: "03",
    title: "Build & Harden",
    desc: "Development and security run in parallel. Code reviews, SAST/DAST, and secure defaults are standard.",
  },
  {
    step: "04",
    title: "Deploy & Monitor",
    desc: "CI/CD pipelines include security gates. We help you monitor and respond to issues in production.",
  },
];

export const OurApproachSection = () => {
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
          <p className="section-kicker">Our Approach</p>
          <h2 className="section-heading mt-2 font-heading text-4xl font-bold tracking-tight text-foreground md:text-5xl">
            Security-First Development Lifecycle
          </h2>
          <p className="mt-4 text-muted-foreground">
            Security isn&apos;t a phase it&apos;s embedded in every stage of how
            we work with you.
          </p>
        </motion.div>
        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((item, i) => (
            <motion.div
              key={item.step}
              className="relative rounded-lg border border-border bg-card p-6 transition-[border-color] duration-200 hover:border-primary/20"
              variants={fadeUpDelay(i * 0.08)}
              initial="hidden"
              whileInView="show"
              viewport={viewport}
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-gradient-to-br from-background to-primary/15 font-mono text-base font-semibold tracking-wide text-foreground">
                {item.step}
              </span>
              <h3 className="mt-3 font-heading text-lg font-semibold text-foreground">
                {item.title}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">{item.desc}</p>
              {i < steps.length - 1 && (
                <div
                  className="absolute -right-4 top-1/2 hidden h-8 w-8 -translate-y-1/2 rounded-full border border-border bg-background lg:block"
                  aria-hidden
                />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
