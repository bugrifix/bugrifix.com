"use client";

import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { LearnMoreLink } from "@/components/shared/learn-more-link";
import { motion } from "framer-motion";
import {
  Code2,
  Bug,
  ShieldCheck,
  GitBranch,
  Cloud,
  Sparkles,
  ShoppingCart,
} from "lucide-react";
import { SERVICES } from "@/lib/constants";
import { fadeUp, fadeUpDelay, fadeIn, viewport } from "@/lib/motion";

const icons: Record<string, React.ElementType> = {
  "secure-mvp": Code2,
  "bug-fixing": Bug,
  "shopify-ecommerce": ShoppingCart,
  devsecops: GitBranch,
  "cloud-security": Cloud,
  "ai-code-optimization": Sparkles,
};

export const ServicesOverviewSection = () => {
  return (
    <section
      id="services"
      className="border-b border-border/40 bg-background py-16 md:py-24"
    >
      <div className="container">
        <motion.div
          className="mx-auto max-w-2xl text-center"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
        >
          <p className="section-kicker text-lg">Services</p>
          <h2 className="section-heading mt-2 font-heading text-4xl font-bold tracking-tight text-foreground md:text-5xl">
            What We Do
          </h2>
          <p className="mt-4 text-muted-foreground">
            End-to-end product, e-commerce, security, and development services
            to build, sell, harden, and scale.
          </p>
        </motion.div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, i) => {
            const Icon = icons[service.slug] ?? ShieldCheck;
            return (
              <motion.div
                key={service.slug}
                variants={fadeUpDelay(i * 0.06)}
                initial="hidden"
                whileInView="show"
                viewport={viewport}
              >
                <Card className="h-full border-border bg-card transition-all duration-300 hover:-translate-y-0.5 hover:border-muted-foreground/40 hover:shadow-[0_0_24px_-10px_hsl(var(--foreground)/0.2)]">
                  <CardHeader className="flex flex-col gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-muted/60 text-muted-foreground">
                      <Icon className="h-5 w-5" />
                    </div>
                    <CardTitle className="text-lg">{service.title}</CardTitle>
                    <CardDescription className="text-muted-foreground">
                      {service.shortDesc}
                    </CardDescription>
                    <LearnMoreLink href={service.href} />
                  </CardHeader>
                </Card>
              </motion.div>
            );
          })}
        </div>
        <motion.div
          className="mt-8 text-center"
          variants={fadeIn}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
        >
          <LearnMoreLink href="/services" className="px-6 py-3 text-base">
            View All Services
          </LearnMoreLink>
        </motion.div>
      </div>
    </section>
  );
};
