"use client";

import { motion } from "framer-motion";
import { fadeUp, fadeUpDelay, viewport } from "@/lib/motion";

const stack = [
  { name: "Next.js", emoji: "▲" },
  { name: "React", emoji: "⚛" },
  { name: "TypeScript", emoji: "TS" },
  { name: "Node.js", emoji: "⬡" },
  { name: "Shopify", emoji: "🛍" },
  { name: "AWS", emoji: "☁" },
  { name: "Docker", emoji: "🐳" },
  { name: "Kubernetes", emoji: "⎈" },
  { name: "PostgreSQL", emoji: "🐘" },
  { name: "Tailwind CSS", emoji: "🎨" },
  { name: "GitHub Actions", emoji: "⚙" },
  { name: "Terraform", emoji: "◆" },
  { name: "Redis", emoji: "⚡" },
  { name: "GraphQL", emoji: "◈" },
  { name: "Vercel", emoji: "▲" },
  { name: "Stripe", emoji: "💳" },
];

const Pill = ({ name, emoji }: { name: string; emoji: string }) => (
  <div className="flex shrink-0 items-center gap-2.5 rounded-xl border border-border/70 bg-card/60 px-4 py-2.5 text-sm font-medium text-muted-foreground transition-colors duration-200 hover:border-primary/40 hover:text-foreground">
    <span className="text-base leading-none" aria-hidden>
      {emoji}
    </span>
    <span>{name}</span>
  </div>
);

export const TechStackSection = () => {
  return (
    <section className="border-b border-border/40 py-16 md:py-24 overflow-hidden">
      <div className="container">
        <motion.div
          className="mx-auto max-w-2xl text-center"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
        >
          <p className="section-kicker">Tech Stack</p>
          <h2 className="section-heading mt-2 font-heading text-4xl font-bold tracking-tight text-foreground md:text-5xl">
            Built with the tools that matter
          </h2>
          <p className="mt-4 text-muted-foreground">
            We work across the modern stack — from frontend frameworks to cloud
            infrastructure — so your product is always in capable hands.
          </p>
        </motion.div>
      </div>

      {/* CSS-only marquee rows — no JS animation overhead */}
      <div className="mt-12 space-y-4">
        <div className="relative">
          <div
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-background to-transparent"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-background to-transparent"
            aria-hidden
          />
          <div className="flex gap-3 animate-marquee-left">
            {[...stack, ...stack].map((item, i) => (
              <Pill key={`r1-${i}`} name={item.name} emoji={item.emoji} />
            ))}
          </div>
        </div>

        <div className="relative">
          <div
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-background to-transparent"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-background to-transparent"
            aria-hidden
          />
          <div className="flex gap-3 animate-marquee-right">
            {[
              ...stack.slice(8),
              ...stack.slice(0, 8),
              ...stack.slice(8),
              ...stack.slice(0, 8),
            ].map((item, i) => (
              <Pill key={`r2-${i}`} name={item.name} emoji={item.emoji} />
            ))}
          </div>
        </div>
      </div>

      <div className="container mt-12">
        <motion.div
          className="grid grid-cols-2 gap-4 rounded-2xl border border-border/60 bg-card/40 p-6 sm:grid-cols-4"
          variants={fadeUpDelay(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
        >
          {[
            { value: "16+", label: "Technologies" },
            { value: "Full-Stack", label: "Coverage" },
            { value: "Cloud-Native", label: "Architecture" },
            { value: "Security-First", label: "By Default" },
          ].map(({ value, label }) => (
            <div key={label} className="text-center">
              <p className="text-xl font-semibold text-foreground sm:text-2xl">
                {value}
              </p>
              <p className="mt-1 text-xs uppercase tracking-[0.18em] text-muted-foreground">
                {label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
