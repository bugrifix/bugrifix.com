"use client";

import { Button } from "@/components/ui/button";
import { LearnMoreLink } from "@/components/shared/learn-more-link";
import { Shield } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import { fadeUp, viewport } from "@/lib/motion";

export const CTASection = () => {
  return (
    <section className="border-b border-border/40 bg-card/50 py-16 md:py-24">
      <div className="container">
        <motion.div
          className="mx-auto max-w-3xl rounded-2xl border border-primary/20 bg-primary/5 px-8 py-16 text-center md:px-12 md:py-20"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
        >
          <div className="flex justify-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/15 text-primary/95">
              <Shield className="h-7 w-7 drop-shadow-[0_0_14px_hsl(var(--primary)/0.45)]" />
            </div>
          </div>
          <h2 className="mt-6 font-heading text-3xl font-bold text-foreground md:text-4xl">
            Secure Your Product Today
          </h2>
          <p className="mt-4 text-muted-foreground">
            Whether you need a secure MVP, a Shopify store, or DevSecOps
            implementation we’re here to help. Book a consultation and get a
            clear path forward.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <LearnMoreLink href="/contact" className="px-6 py-3 text-base">
              Book a Consultation
            </LearnMoreLink>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="min-w-[220px]"
            >
              <Link href="/services">Explore Services</Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
