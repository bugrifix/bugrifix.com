"use client";

import { motion } from "framer-motion";
import { Lock, Users, Zap, Award } from "lucide-react";
import { fadeUp, fadeUpDelay, viewport } from "@/lib/motion";

const items = [
  {
    icon: Lock,
    title: "Security-First Mindset",
    description:
      "Every line of code and every deployment is evaluated for security. We don't bolt security on we build it in from the start.",
  },
  {
    icon: Users,
    title: "Enterprise-Grade Expertise",
    description:
      "Our team brings experience from high-stakes environments where uptime and security are non-negotiable.",
  },
  {
    icon: Zap,
    title: "Fast, Reliable Delivery",
    description:
      "Structured processes and clear communication mean you get results on time, without cutting corners on quality or security.",
  },
  {
    icon: Award,
    title: "Trust & Transparency",
    description:
      "We work as an extension of your team. Honest assessments, clear recommendations, and no hidden surprises.",
  },
];

export const WhyChooseSection = () => {
  return (
    <section className="border-b border-border/40 bg-background/95 py-16 md:py-24 backdrop-blur-[2px]">
      <div className="container">
        <motion.div
          className="mx-auto max-w-2xl text-center"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
        >
          <p className="section-kicker">Why Bugrifix</p>
          <h2 className="section-heading mt-2 font-heading text-4xl font-bold tracking-tight text-foreground md:text-5xl">
            Trust, Security, Expertise
          </h2>
          <p className="mt-4 text-muted-foreground">
            We&apos;re not a typical dev agency. We specialize in making your
            systems secure, performant, and maintainable.
          </p>
        </motion.div>
        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, i) => (
            <motion.div
              key={item.title}
              className="flex flex-col items-center text-center"
              variants={fadeUpDelay(i * 0.08)}
              initial="hidden"
              whileInView="show"
              viewport={viewport}
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-border bg-muted/60 text-muted-foreground">
                <item.icon className="h-7 w-7" />
              </div>
              <h3 className="mt-4 font-heading text-lg font-semibold text-foreground">
                {item.title}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
