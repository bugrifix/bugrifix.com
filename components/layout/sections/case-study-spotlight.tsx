"use client";

import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, TrendingUp, Zap, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { fadeUp, fadeUpDelay, scaleIn, viewport } from "@/lib/motion";

const metrics = [
  { icon: TrendingUp, value: "+340%", label: "Conversion lift" },
  { icon: ShieldCheck, value: "0", label: "Security incidents post-launch" },
  { icon: Zap, value: "1.8s", label: "Page load time" },
  { icon: Clock, value: "6 weeks", label: "Delivery timeline" },
];

const tags = ["Shopify", "DevSecOps", "Performance", "Secure Checkout"];

export const CaseStudySpotlightSection = () => {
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
          <p className="section-kicker">Case Study</p>
          <h2 className="section-heading mt-2 font-heading text-4xl font-bold tracking-tight text-foreground md:text-5xl">
            From broken store to best quarter ever
          </h2>
        </motion.div>

        <motion.div
          className="mt-12 overflow-hidden rounded-2xl border border-border/70 bg-card"
          variants={fadeUpDelay(0.08)}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
        >
          {/* Top accent bar */}
          <div
            className="h-1 w-full bg-gradient-to-r from-primary/60 via-primary to-primary/40"
            aria-hidden
          />

          <div className="grid lg:grid-cols-[1fr_1px_1fr]">
            {/* Left   story */}
            <div className="flex flex-col justify-between gap-8 p-8 md:p-10">
              <div>
                <div className="flex flex-wrap gap-2">
                  {tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-primary/25 bg-primary/10 px-3 py-0.5 text-xs font-medium text-primary dark:text-white"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="mt-6 font-heading text-2xl font-bold text-foreground md:text-3xl">
                  E-commerce brand scaling from $40k to $180k/month
                </h3>

                <p className="mt-4 text-sm leading-7 text-muted-foreground">
                  A fast-growing DTC brand came to us with a Shopify store that
                  was leaking revenue slow load times, a checkout riddled with
                  friction, and zero security hardening on their payment flow.
                  We rebuilt the theme from scratch, locked down the stack with
                  DevSecOps practices, and shipped in 6 weeks.
                </p>

                <blockquote className="mt-6 border-l-2 border-primary/40 pl-4 text-sm italic text-muted-foreground">
                  &ldquo;Bugrifix didn&apos;t just fix the store they
                  transformed how we think about our tech. Best investment we
                  made this year.&rdquo;
                  <footer className="mt-2 not-italic font-medium text-foreground">
                    Head of Growth, DTC Brand
                  </footer>
                </blockquote>
              </div>

              <Button
                asChild
                variant="outline"
                className="group w-fit rounded-xl"
              >
                <Link href="/case-studies">
                  View all case studies
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </Button>
            </div>

            {/* Divider */}
            <div className="hidden bg-border/50 lg:block" aria-hidden />

            {/* Right   metrics */}
            <div className="grid grid-cols-2 gap-px bg-border/40 lg:grid-rows-2">
              {metrics.map(({ icon: Icon, value, label }, i) => (
                <motion.div
                  key={label}
                  className="flex flex-col justify-between bg-card p-7"
                  variants={scaleIn}
                  initial="hidden"
                  whileInView="show"
                  viewport={viewport}
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
                    <Icon className="h-4 w-4 text-primary" aria-hidden />
                  </div>
                  <div className="mt-6">
                    <p className="font-heading text-3xl font-bold text-foreground md:text-4xl">
                      {value}
                    </p>
                    <p className="mt-1 text-xs uppercase tracking-[0.18em] text-muted-foreground">
                      {label}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
