"use client";

import { motion } from "framer-motion";

interface PageHeroProps {
  title: string;
  description?: string;
  badge?: string;
}

export function PageHero({ title, description, badge }: PageHeroProps) {
  return (
    <section className="border-b border-border/40 bg-gradient-to-b from-background to-card/20 py-12 md:py-20">
      <div className="container">
        <div className="mx-auto max-w-3xl text-center">
          {badge && (
            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className="mx-auto inline-flex w-fit items-center rounded-full border border-border/60 bg-foreground/10 px-4 py-1.5 text-base font-semibold uppercase tracking-[0.18em] text-foreground"
            >
              {badge}
            </motion.p>
          )}
          <motion.h1
            className="mt-3 font-heading text-3xl font-bold tracking-tight text-foreground md:text-4xl lg:text-5xl"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2, delay: 0.02 }}
          >
            {title}
          </motion.h1>
          {description && (
            <motion.p
              className="mt-3 text-lg text-muted-foreground"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2, delay: 0.04 }}
            >
              {description}
            </motion.p>
          )}
        </div>
      </div>
    </section>
  );
}
