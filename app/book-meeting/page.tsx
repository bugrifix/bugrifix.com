import type { Metadata } from "next";
import { CalendarCheck, ShieldCheck } from "lucide-react";
import { FooterSection } from "@/components/layout/sections/footer";
import { PageHero } from "@/components/shared/page-hero";
import { SITE } from "@/lib/constants";

const calendlyUrl =
  "https://calendly.com/work-smitmiyani/30min?background_color=090f1a&text_color=f8fafc&primary_color=124d43";

export const metadata: Metadata = {
  title: "Book a Meeting   Free 30-Min Strategy Call",
  description:
    "Schedule a free 30-minute strategy call with Bugrifix Technologies. Discuss your website, Shopify store, secure MVP, DevSecOps pipeline, or security project.",
  alternates: { canonical: "https://bugrifix.com/book-meeting" },
  openGraph: {
    title: "Book a Meeting | Bugrifix Technologies",
    description:
      "Free 30-minute strategy call   website, Shopify, secure MVP, DevSecOps, or security project.",
    url: "https://bugrifix.com/book-meeting",
  },
};

export default function BookMeetingPage() {
  return (
    <>
      <PageHero
        badge="Book Meeting"
        title="Schedule a strategy call"
        description="Pick a time that works for you. We will discuss your goals, current challenges, and the clearest next step for your project."
      />
      <main className="container py-14 md:py-20">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[0.72fr_1.28fr]">
          <aside className="space-y-4">
            <div className="rounded-lg border border-border bg-card/60 p-6">
              <CalendarCheck className="h-8 w-8 text-primary" aria-hidden />
              <h2 className="mt-5 font-heading text-2xl font-bold text-foreground">
                30-minute discovery meeting
              </h2>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                Use this session to share what you want to build, improve,
                secure, or launch. We will help you understand the right
                direction before you commit.
              </p>
            </div>
            <div className="rounded-lg border border-border bg-card/60 p-6">
              <ShieldCheck className="h-8 w-8 text-primary" aria-hidden />
              <h3 className="font-heading text-xl font-bold text-foreground">
                What we can cover
              </h3>
              <ul className="mt-4 space-y-3 text-sm leading-6 text-muted-foreground">
                <li>Website or ecommerce development scope</li>
                <li>Secure MVP planning and launch roadmap</li>
                <li>Bug fixing, DevSecOps, or security concerns</li>
                <li>Timeline, budget direction, and next steps</li>
              </ul>
            </div>
          </aside>

          <section className="overflow-hidden rounded-lg border border-border bg-[#090f1a]">
            <iframe
              src={calendlyUrl}
              title={`Book a meeting with ${SITE.name}`}
              className="h-[760px] w-full border-0 bg-[#090f1a]"
            />
          </section>
        </div>
      </main>
      <FooterSection />
    </>
  );
}
