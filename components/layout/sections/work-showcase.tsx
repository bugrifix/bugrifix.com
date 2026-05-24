"use client";

import { motion } from "framer-motion";
import { fadeUp, fadeUpDelay, viewport } from "@/lib/motion";
import {
  ArrowUpRight,
  ShieldCheck,
  ShoppingCart,
  Code2,
  GitBranch,
  Sparkles,
  Globe,
} from "lucide-react";
import Link from "next/link";

const PROJECTS = [
  {
    id: 1,
    category: "Shopify",
    icon: ShoppingCart,
    title: "DTC Fashion Brand",
    description:
      "Full Shopify rebuild with custom theme, checkout optimisation, and secure payment flow. Revenue grew 340% in 90 days.",
    tags: ["Shopify", "Conversion", "UX"],
    metric: "+340%",
    metricLabel: "Revenue",
    gradient: "from-violet-500/10 via-purple-500/5 to-transparent",
    accent: "violet",
    size: "large",
  },
  {
    id: 2,
    category: "Secure MVP",
    icon: Code2,
    title: "FinTech Dashboard",
    description:
      "Secure MVP for a financial analytics platform. Built with threat modelling from day one.",
    tags: ["Next.js", "Security", "MVP"],
    metric: "6 wks",
    metricLabel: "To launch",
    gradient: "from-cyan-500/10 via-blue-500/5 to-transparent",
    accent: "cyan",
    size: "small",
  },
  {
    id: 3,
    category: "DevSecOps",
    icon: GitBranch,
    title: "CI/CD Pipeline Hardening",
    description:
      "Integrated security gates into a 12-service microservices pipeline. Zero incidents post-deploy.",
    tags: ["DevSecOps", "Docker", "AWS"],
    metric: "0",
    metricLabel: "Incidents",
    gradient: "from-emerald-500/10 via-green-500/5 to-transparent",
    accent: "emerald",
    size: "small",
  },
  {
    id: 4,
    category: "Cloud Security",
    icon: ShieldCheck,
    title: "HealthTech Infrastructure",
    description:
      "Cloud hardening and HIPAA-aligned architecture for a healthcare SaaS. Full audit trail and runtime guardrails.",
    tags: ["AWS", "HIPAA", "Cloud"],
    metric: "100%",
    metricLabel: "Audit pass",
    gradient: "from-rose-500/10 via-pink-500/5 to-transparent",
    accent: "rose",
    size: "large",
  },
  {
    id: 5,
    category: "AI Optimisation",
    icon: Sparkles,
    title: "Legacy Codebase Refactor",
    description:
      "AI-assisted refactor of a 200k-line Node.js monolith. Performance improved by 3×.",
    tags: ["AI", "Node.js", "Refactor"],
    metric: "3×",
    metricLabel: "Performance",
    gradient: "from-amber-500/10 via-orange-500/5 to-transparent",
    accent: "amber",
    size: "small",
  },
  {
    id: 6,
    category: "Web Platform",
    icon: Globe,
    title: "B2B SaaS Marketing Site",
    description:
      "High-performance marketing site with CMS, animations, and sub-1s load time.",
    tags: ["Next.js", "CMS", "SEO"],
    metric: "0.8s",
    metricLabel: "Load time",
    gradient: "from-sky-500/10 via-blue-500/5 to-transparent",
    accent: "sky",
    size: "small",
  },
];

const accentMap: Record<string, string> = {
  violet: "text-violet-400 bg-violet-500/10 border-violet-500/20",
  cyan: "text-cyan-400 bg-cyan-500/10 border-cyan-500/20",
  emerald: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
  rose: "text-rose-400 bg-rose-500/10 border-rose-500/20",
  amber: "text-amber-400 bg-amber-500/10 border-amber-500/20",
  sky: "text-sky-400 bg-sky-500/10 border-sky-500/20",
};

const metricAccent: Record<string, string> = {
  violet: "text-violet-400",
  cyan: "text-cyan-400",
  emerald: "text-emerald-400",
  rose: "text-rose-400",
  amber: "text-amber-400",
  sky: "text-sky-400",
};

function ProjectCard({
  project,
  index,
}: {
  project: (typeof PROJECTS)[0];
  index: number;
}) {
  const Icon = project.icon;
  const isLarge = project.size === "large";

  return (
    <motion.div
      variants={fadeUpDelay(index * 0.07)}
      initial="hidden"
      whileInView="show"
      viewport={viewport}
      className={`card-self-hover group relative flex flex-col overflow-hidden rounded-2xl border border-border/60 bg-card transition-all duration-300 hover:border-border hover:shadow-[0_8px_40px_-12px_hsl(var(--foreground)/0.15)] ${
        isLarge ? "md:col-span-2" : ""
      }`}
    >
      {/* Gradient wash */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 transition-opacity duration-500 group-hover:opacity-100`}
        aria-hidden
      />

      {/* Top bar */}
      <div className="relative flex items-center px-6 pt-6">
        <span
          className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium ${accentMap[project.accent]}`}
        >
          <Icon className="h-3 w-3" />
          {project.category}
        </span>
      </div>

      {/* Content */}
      <div className="relative flex flex-1 flex-col px-6 pb-6 pt-4">
        <h3 className="font-heading text-lg font-semibold text-foreground">
          {project.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {project.description}
        </p>

        {/* Tags */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md border border-border/50 bg-muted/40 px-2 py-0.5 text-[11px] font-medium text-muted-foreground"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Metric */}
        <div className="mt-5 flex items-end gap-2 border-t border-border/40 pt-4">
          <span
            className={`font-heading text-3xl font-bold leading-none ${metricAccent[project.accent]}`}
          >
            {project.metric}
          </span>
          <span className="mb-0.5 text-xs text-muted-foreground">
            {project.metricLabel}
          </span>
        </div>
      </div>
    </motion.div>
  );
}

export const WorkShowcaseSection = () => {
  return (
    <section className="border-b border-border/40 bg-card/20 py-16 md:py-24">
      <div className="container">
        {/* Header */}
        <motion.div
          className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
        >
          <div>
            <p className="section-kicker">Our Work</p>
            <h2 className="section-heading mt-2 text-left font-heading text-4xl font-bold tracking-tight text-foreground md:text-5xl">
              Built to perform.
              <br className="hidden sm:block" /> Secured to last.
            </h2>
          </div>
          <p className="max-w-sm text-sm text-muted-foreground md:text-right">
            A selection of products, platforms, and pipelines we&apos;ve shipped
            for ambitious teams.
          </p>
        </motion.div>

        {/* Bento grid */}
        <div className="mt-12 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {/* Row 1: large + small + small */}
          <div className="contents">
            {PROJECTS.slice(0, 3).map((p, i) => (
              <ProjectCard key={p.id} project={p} index={i} />
            ))}
          </div>
          {/* Row 2: small + small + large */}
          <div className="contents">
            {PROJECTS.slice(3).map((p, i) => (
              <ProjectCard key={p.id} project={p} index={i + 3} />
            ))}
          </div>
        </div>

        {/* Footer link */}
        <motion.div
          className="mt-10 flex justify-center"
          variants={fadeUpDelay(0.5)}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
        >
          <Link
            href="/case-studies"
            className="group inline-flex items-center gap-2 rounded-xl border border-border/60 bg-card/50 px-6 py-3 text-sm font-medium text-muted-foreground backdrop-blur-sm transition-all duration-200 hover:border-primary/40 hover:text-foreground"
          >
            View all case studies
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};
