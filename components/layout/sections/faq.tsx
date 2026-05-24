"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { fadeUp, fadeUpDelay, viewport } from "@/lib/motion";
import Link from "next/link";

const FAQS = [
  {
    q: "What types of projects does Bugrifix work on?",
    a: "We work on secure MVP development, Shopify e-commerce stores, DevSecOps pipeline implementation, bug fixing and debugging, cloud and infrastructure security, and AI-powered code optimization. Most engagements are 2–12 weeks depending on scope.",
  },
  {
    q: "How quickly can you start on a project?",
    a: "We typically start within 3–5 business days of scope agreement. For urgent bug fixes or security incidents, we can triage within 2 hours of first contact.",
  },
  {
    q: "Do you work with early-stage startups or only enterprises?",
    a: "Both. We work with founders launching their first MVP, growing startups scaling their platform, and enterprise teams needing DevSecOps or cloud hardening. The engagement model adapts to your stage.",
  },
  {
    q: "What does 'security-first' actually mean in practice?",
    a: "It means security is designed in from the start   not added at the end. Every MVP includes auth, data protection, and secrets management. Every DevSecOps engagement adds automated scanning to your CI/CD. We don't treat security as a checkbox.",
  },
  {
    q: "How do you handle Shopify projects   theme customization or full builds?",
    a: "Both. We do full Shopify store builds from scratch, redesigns of existing stores, custom section development, app integrations, checkout optimization, and performance tuning. The scope depends on your goals.",
  },
  {
    q: "What is your typical delivery timeline?",
    a: "Secure MVPs: 2–6 weeks. Shopify stores: 2–6 weeks. DevSecOps pipeline: 1–3 weeks. Bug fixing: 1–5 days per issue. Cloud hardening: 2–4 weeks. All timelines are confirmed before work begins.",
  },
  {
    q: "Do you offer ongoing support after launch?",
    a: "Yes. We offer retainer-based ongoing support, monitoring, and iteration. Many clients continue with us after the initial engagement for feature development, security reviews, and platform maintenance.",
  },
  {
    q: "How do we get started?",
    a: "Book a free 30-minute discovery call or send us a message through the contact form. We'll review your goals, ask the right questions, and share a clear scope and timeline within 1–2 business days.",
  },
];

function FAQItem({ item, index }: { item: (typeof FAQS)[0]; index: number }) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      variants={fadeUpDelay(index * 0.05)}
      initial="hidden"
      whileInView="show"
      viewport={viewport}
      className="border-b border-border/60 last:border-0"
    >
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-start justify-between gap-4 py-5 text-left"
        aria-expanded={open}
      >
        <span className="text-sm font-medium text-foreground md:text-base">
          {item.q}
        </span>
        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-border/60 bg-muted/40 text-muted-foreground transition-colors duration-200">
          {open ? <Minus className="h-3 w-3" /> : <Plus className="h-3 w-3" />}
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="pb-5 text-sm leading-relaxed text-muted-foreground">
              {item.a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export const FAQSection = () => {
  // JSON-LD FAQ schema for SEO
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <section className="border-b border-border/40 py-16 md:py-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="container">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          {/* Left   sticky header */}
          <motion.div
            className="lg:sticky lg:top-28 lg:self-start"
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
          >
            <p className="section-kicker">FAQ</p>
            <h2 className="section-heading mt-2 text-left font-heading text-4xl font-bold tracking-tight text-foreground after:mx-0 md:text-5xl">
              Questions we get asked a lot
            </h2>
            <p className="mt-4 text-muted-foreground">
              Everything you need to know before starting a project with us.
              Still have questions?
            </p>
            <Link
              href="/contact"
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
            >
              Ask us directly →
            </Link>
          </motion.div>

          {/* Right   accordion */}
          <div className="divide-y divide-border/60 rounded-2xl border border-border/60 bg-card/40 px-6 md:px-8">
            {FAQS.map((item, i) => (
              <FAQItem key={item.q} item={item} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
