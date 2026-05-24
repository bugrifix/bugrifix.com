"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight, Shield } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import { SITE } from "@/lib/constants";

export const HeroSection = () => {
  const taglineParts = SITE.tagline.split("confidence");

  return (
    <section className="relative overflow-hidden border-b border-border/40">
      <div className="container relative z-10 pt-14 pb-16 md:pt-20 md:pb-24 lg:pt-24 lg:pb-28">
        <div className="mx-auto max-w-4xl text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <Badge
              variant="secondary"
              className="badge-animated-border mb-7 gap-2 border-primary/50 bg-primary/8 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary dark:text-white"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>
              We build your digital advantage
            </Badge>
          </motion.div>

          {/* Heading */}
          <motion.h1
            className="font-heading font-bold tracking-tight text-foreground"
            style={{
              fontSize: "clamp(2.4rem, 6vw, 5rem)",
              lineHeight: 1.1,
              letterSpacing: "-0.03em",
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.55,
              delay: 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {taglineParts.length > 1 ? (
              <>
                {taglineParts[0]}
                <span className="confidence-underline">confidence</span>
                {taglineParts.slice(1).join("confidence")}
              </>
            ) : (
              SITE.tagline
            )}
          </motion.h1>

          {/* Description */}
          <motion.p
            className="mx-auto mt-6 max-w-2xl text-base text-muted-foreground md:text-lg"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.5,
              delay: 0.22,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            From business websites and ecommerce stores to secure MVPs and niche
            platforms, we build digital experiences that turn serious visitors
            into real inquiries.
          </motion.p>

          {/* CTAs */}
          <motion.div
            className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.5,
              delay: 0.34,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <Button
              asChild
              size="lg"
              className="group h-12 min-w-[200px] rounded-xl font-semibold shadow-[0_0_24px_hsl(var(--primary)/0.25)] transition-all duration-300 hover:shadow-[0_0_32px_hsl(var(--primary)/0.4)]"
            >
              <Link href="/contact">
                Book a Consultation
                <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="h-12 min-w-[200px] rounded-xl font-semibold border-border/60 bg-card/30 backdrop-blur-sm transition-all duration-300 hover:bg-card/60"
            >
              <Link href="/services">View Our Services</Link>
            </Button>
          </motion.div>

          {/* Trust bar */}
          <motion.div
            className="mt-14 flex justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <div className="flex items-center gap-2.5 rounded-xl border border-border/50 bg-card/40 px-5 py-2.5 text-sm text-muted-foreground shadow-lg backdrop-blur-md">
              <Shield className="h-4 w-4 text-primary" />
              <span>Trusted by security-conscious teams worldwide</span>
              <span className="mx-1 text-border">·</span>
              <span>150+ projects</span>
              <span className="mx-1 text-border">·</span>
              <span>20+ countries</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
