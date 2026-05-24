import { Shield } from "lucide-react";
import { LearnMoreLink } from "@/components/shared/learn-more-link";

export function CTABlock() {
  return (
    <section className="border-t border-border/40 bg-card/30 py-16 md:py-20">
      <div className="container">
        <div className="mx-auto max-w-2xl rounded-xl border border-primary/20 bg-primary/5 px-6 py-12 text-center md:px-10 md:py-14">
          <div className="flex justify-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/15 text-primary/95">
              <Shield className="h-6 w-6 drop-shadow-[0_0_12px_hsl(var(--primary)/0.45)]" />
            </div>
          </div>
          <h2 className="mt-4 font-heading text-2xl font-bold text-foreground md:text-3xl">
            Secure Your Product Today
          </h2>
          <p className="mt-3 text-muted-foreground">
            Book a consultation and get a clear path forward. No obligation.
          </p>
          <LearnMoreLink href="/contact" className="mt-6 px-6 py-3 text-base">
            Contact Us
          </LearnMoreLink>
        </div>
      </div>
    </section>
  );
}
