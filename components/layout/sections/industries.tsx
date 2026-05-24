"use client";

import { motion } from "framer-motion";
import { fadeUp, fadeIn, viewport } from "@/lib/motion";

const industries = [
  "Fintech & Banking",
  "Healthcare & HealthTech",
  "SaaS & B2B Platforms",
  "E-commerce & Retail",
  "Government & Public Sector",
  "Startups & Scale-ups",
];

export const IndustriesSection = () => {
  return (
    <section className="border-b border-border/40 bg-card/30 py-16 md:py-24">
      <div className="container">
        <motion.div
          className="mx-auto max-w-2xl text-center"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
        >
          <p className="section-kicker">Industries</p>
          <h2 className="section-heading mt-2 font-heading text-4xl font-bold tracking-tight text-foreground md:text-5xl">
            Who We Serve
          </h2>
          <p className="mt-4 text-muted-foreground">
            We work with organizations that need robust security and reliable
            delivery from regulated industries to high-growth product companies.
          </p>
        </motion.div>
        <motion.ul
          className="mt-12 flex flex-wrap justify-center gap-3"
          variants={fadeIn}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
        >
          {industries.map((name) => (
            <li key={name}>
              <span className="inline-flex rounded-full border border-border bg-background px-5 py-2.5 text-sm font-medium text-foreground transition-colors duration-200 hover:border-primary/30">
                {name}
              </span>
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
};
