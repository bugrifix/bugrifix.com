import { PageHero } from "@/components/shared/page-hero";
import { CTABlock } from "@/components/shared/cta-block";
import { FooterSection } from "@/components/layout/sections/footer";
import { ServiceLayout } from "@/components/shared/service-layout";
import { LearnMoreLink } from "@/components/shared/learn-more-link";
import {
  BarChart3,
  CheckCircle2,
  LayoutDashboard,
  Layers3,
  MousePointerClick,
  Palette,
  Search,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Truck,
  Zap,
} from "lucide-react";

export const metadata = {
  title: "Shopify E-commerce Development   Premium Stores Built to Convert",
  description:
    "Premium Shopify e-commerce design and development. Bugrifix builds fast, conversion-focused storefronts, custom sections, checkout experiences, and scalable Shopify integrations.",
  alternates: { canonical: "https://bugrifix.com/services/shopify-ecommerce" },
  openGraph: {
    title: "Shopify E-commerce Solutions | Bugrifix Technologies",
    description:
      "Premium Shopify stores built for conversion   custom themes, checkout optimization, and scalable integrations.",
    url: "https://bugrifix.com/services/shopify-ecommerce",
  },
};

const trustHighlights = [
  {
    value: "UX-first",
    label: "Store strategy",
    description:
      "Every page is planned around how customers browse, compare, trust, and buy.",
  },
  {
    value: "Mobile",
    label: "Shopping flow",
    description:
      "Responsive layouts are shaped for thumb-friendly discovery and checkout.",
  },
  {
    value: "Speed",
    label: "Performance",
    description:
      "Theme choices, media handling, and app setup are tuned for faster storefronts.",
  },
  {
    value: "Scale",
    label: "Operations",
    description:
      "Collections, products, apps, tracking, and content blocks are built to grow.",
  },
];

const uxSections = [
  {
    icon: Search,
    title: "Product discovery that feels obvious",
    body: "We simplify menus, filters, collections, search patterns, and featured sections so visitors can find the right product without friction.",
  },
  {
    icon: Palette,
    title: "Premium visual direction",
    body: "Your Shopify store should feel like a real brand, not a template. We refine spacing, typography, imagery, colors, and UI states for a polished buying experience.",
  },
  {
    icon: MousePointerClick,
    title: "Conversion-focused product pages",
    body: "We structure product pages with clear benefits, trust signals, strong CTAs, variants, reviews, FAQs, shipping details, and decision-making content.",
  },
  {
    icon: Smartphone,
    title: "Mobile-first checkout journey",
    body: "Most buyers check products on mobile first. We design layouts, sticky actions, content rhythm, and checkout paths to feel smooth on smaller screens.",
  },
];

const customerJourney = [
  {
    step: "01",
    title: "First impression",
    detail:
      "Premium above-the-fold design, clear offer, fast visual load, and instant brand trust.",
  },
  {
    step: "02",
    title: "Product confidence",
    detail:
      "Better product pages with benefits, proof, images, size or variant clarity, and answers to objections.",
  },
  {
    step: "03",
    title: "Purchase momentum",
    detail:
      "Clear CTAs, cart clarity, checkout preparation, and fewer distracting steps before payment.",
  },
  {
    step: "04",
    title: "Repeat growth",
    detail:
      "Email capture, analytics, campaigns, bundles, upsells, and a store structure that supports new launches.",
  },
];

const techStack = [
  {
    icon: ShoppingBag,
    title: "Shopify setup",
    text: "Themes, sections, navigation, products, collections, markets, and policies.",
  },
  {
    icon: Layers3,
    title: "Custom sections",
    text: "Reusable homepage and product blocks your team can update without code.",
  },
  {
    icon: Truck,
    title: "Commerce operations",
    text: "Shipping, payments, tax settings, inventory flows, and app configuration.",
  },
  {
    icon: BarChart3,
    title: "Analytics readiness",
    text: "Tracking-friendly structure for campaign measurement and store decisions.",
  },
  {
    icon: Zap,
    title: "Performance tuning",
    text: "Cleaner theme choices, optimized media, and app discipline for smoother browsing.",
  },
  {
    icon: LayoutDashboard,
    title: "Admin clarity",
    text: "A maintainable Shopify admin setup that does not feel confusing after launch.",
  },
];

const faqs = [
  {
    question: "Can you redesign an existing Shopify store?",
    answer:
      "Yes. We can refresh the UI, improve product pages, reorganize collections, clean up apps, and make the store feel more premium without disrupting the whole business.",
  },
  {
    question: "Do you help with copy and product-page structure?",
    answer:
      "Yes. We help shape the store message, product benefits, CTA hierarchy, FAQs, trust blocks, and conversion-focused content layout.",
  },
  {
    question: "Will I be able to manage the store after launch?",
    answer:
      "Yes. We build reusable Shopify sections and keep the admin setup understandable so your team can update banners, products, collections, and content.",
  },
  {
    question: "Can you connect apps and marketing tools?",
    answer:
      "Yes. We can configure useful Shopify apps and integrations for reviews, email, analytics, shipping, subscriptions, bundles, and upsells.",
  },
];

export default function ShopifyEcommercePage() {
  return (
    <>
      <PageHero
        title="Shopify E-commerce Solutions"
        description="Build a premium online store that looks sharp, loads fast, and turns visitors into customers."
        badge="Services"
      />
      <ServiceLayout
        overviewTitle="Conversion-focused Shopify storefronts"
        overview={[
          "We design and develop Shopify stores with polished UI, smooth buying flows, responsive layouts, and performance-first implementation.",
          "From new store launches to redesigns, app integrations, custom sections, and checkout optimization, we help brands sell with confidence.",
        ]}
        metrics={[
          {
            label: "Launch time",
            value: "2-6 weeks",
            description:
              "Depending on catalog size, theme complexity, and integrations.",
          },
          {
            label: "Store focus",
            value: "Conversion",
            description:
              "Product pages, navigation, and checkout flows built to sell.",
          },
          {
            label: "Platform",
            value: "Shopify",
            description:
              "Theme customization, app setup, and scalable storefront delivery.",
          },
        ]}
        outcomes={[
          {
            title: "Premium storefront",
            description:
              "A modern, responsive Shopify experience aligned with your brand.",
          },
          {
            title: "Better buying flows",
            description:
              "Clear product discovery, faster decisions, and fewer checkout drop-offs.",
          },
          {
            title: "Scalable operations",
            description:
              "Clean setup for products, collections, apps, analytics, and campaigns.",
          },
        ]}
        process={[
          {
            title: "Store strategy",
            description:
              "Define products, audience, brand direction, and conversion goals.",
          },
          {
            title: "UX and design",
            description:
              "Plan navigation, product pages, sections, and mobile-first flows.",
          },
          {
            title: "Build and integrate",
            description:
              "Customize the Shopify theme, configure apps, and connect key tools.",
          },
          {
            title: "Launch polish",
            description:
              "Test responsiveness, speed, checkout, tracking, and launch readiness.",
          },
        ]}
        deliverables={[
          "Custom Shopify theme setup or redesign",
          "Homepage, collection, and product page sections",
          "Mobile-optimized shopping experience",
          "App integrations and store configuration",
          "Analytics, tracking, and launch checklist",
        ]}
        whoFor={[
          "Brands launching a new Shopify store",
          "Existing stores needing a premium redesign",
          "D2C businesses improving conversions",
          "Founders moving from marketplace selling to owned commerce",
        ]}
      />
      <main className="border-t border-border/40 bg-background">
        <section className="container py-16 md:py-24">
          <div className="mx-auto max-w-3xl text-center">
            <p className="section-kicker text-lg">Why Brands Trust Us</p>
            <h2 className="section-heading mt-2 font-heading text-3xl font-bold text-foreground md:text-4xl">
              A Shopify store should feel premium before a customer clicks buy
            </h2>
            <p className="mt-4 text-muted-foreground">
              We do not treat Shopify as only a theme setup. We plan the
              experience like a digital product: clear positioning, strong
              visual hierarchy, smooth mobile flows, fast pages, and content
              that helps customers make confident purchase decisions.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {trustHighlights.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-border bg-card/70 p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/70 hover:shadow-[0_0_28px_-12px_hsl(var(--primary)/0.5)]"
              >
                <p className="text-2xl font-bold text-foreground">
                  {item.value}
                </p>
                <h3 className="mt-3 text-base font-semibold text-foreground">
                  {item.label}
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="border-y border-border/40 bg-card/30 py-16 md:py-24">
          <div className="container">
            <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
              <div>
                <p className="section-kicker text-lg">UI/UX Focus</p>
                <h2 className="section-heading mt-2 text-left font-heading text-3xl font-bold text-foreground after:mx-0 md:text-4xl">
                  Built around the buyer journey, not random sections
                </h2>
                <p className="mt-4 text-muted-foreground">
                  A beautiful store is useful only when it helps people buy. We
                  look at the full journey from landing page to product
                  discovery, product detail, cart, checkout, and post-launch
                  marketing.
                </p>
                <div className="mt-8 rounded-2xl border border-primary/20 bg-primary/5 p-6">
                  <div className="flex items-center gap-3">
                    <Sparkles className="h-5 w-5 text-primary" />
                    <h3 className="font-semibold text-foreground">
                      What makes the experience feel premium
                    </h3>
                  </div>
                  <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
                    {[
                      "Clear content hierarchy that guides attention.",
                      "Polished spacing, cards, buttons, states, and product visuals.",
                      "Trust-building details like policies, reviews, FAQs, and delivery clarity.",
                      "Mobile layouts that keep CTAs accessible and product details readable.",
                    ].map((item) => (
                      <li key={item} className="flex gap-3">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                {uxSections.map((item) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.title}
                      className="rounded-2xl border border-border bg-background/80 p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/70 hover:shadow-[0_0_28px_-12px_hsl(var(--primary)/0.5)]"
                    >
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="mt-5 text-lg font-semibold text-foreground">
                        {item.title}
                      </h3>
                      <p className="mt-3 text-sm leading-6 text-muted-foreground">
                        {item.body}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        <section className="border-y border-border/40 bg-card/30 py-16 md:py-24">
          <div className="container">
            <div className="mx-auto max-w-3xl text-center">
              <p className="section-kicker text-lg">Customer Journey</p>
              <h2 className="section-heading mt-2 font-heading text-3xl font-bold text-foreground md:text-4xl">
                We design for the moments that decide a sale
              </h2>
            </div>

            <div className="mt-12 grid gap-6 lg:grid-cols-4">
              {customerJourney.map((item) => (
                <div
                  key={item.step}
                  className="rounded-2xl border border-border bg-background/80 p-6"
                >
                  <p className="text-sm font-semibold uppercase tracking-[0.22em] text-primary">
                    {item.step}
                  </p>
                  <h3 className="mt-4 text-lg font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="container py-16 md:py-24">
          <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
            <div>
              <p className="section-kicker text-lg">Technical Confidence</p>
              <h2 className="section-heading mt-2 text-left font-heading text-3xl font-bold text-foreground after:mx-0 md:text-4xl">
                Clean Shopify implementation your team can actually run
              </h2>
              <p className="mt-4 text-muted-foreground">
                A store should not become hard to manage after launch. We build
                with practical admin control, sensible app choices, reusable
                sections, and a setup that supports future campaigns.
              </p>
              <div className="mt-8">
                <LearnMoreLink href="/contact" className="px-6 py-3 text-base">
                  Discuss Your Store
                </LearnMoreLink>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              {techStack.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-border bg-card/70 p-6"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-muted text-muted-foreground">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-5 text-base font-semibold text-foreground">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                      {item.text}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="border-t border-border/40 bg-card/30 py-16 md:py-24">
          <div className="container">
            <div className="mx-auto max-w-3xl text-center">
              <p className="section-kicker text-lg">Common Questions</p>
              <h2 className="section-heading mt-2 font-heading text-3xl font-bold text-foreground md:text-4xl">
                Clear answers before we start
              </h2>
            </div>

            <div className="mx-auto mt-12 grid max-w-4xl gap-5">
              {faqs.map((item) => (
                <div
                  key={item.question}
                  className="rounded-2xl border border-border bg-background/80 p-6"
                >
                  <h3 className="text-lg font-semibold text-foreground">
                    {item.question}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">
                    {item.answer}
                  </p>
                </div>
              ))}
            </div>

            <div className="mx-auto mt-12 max-w-4xl rounded-2xl border border-primary/20 bg-primary/5 p-8 text-center md:p-10">
              <h2 className="font-heading text-2xl font-bold text-foreground md:text-3xl">
                Want a Shopify store that feels premium and sells with
                confidence?
              </h2>
              <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">
                Share your products, brand direction, and launch goals. We will
                help you shape a practical store plan with the right UX,
                development scope, and launch timeline.
              </p>
              <LearnMoreLink
                href="/contact"
                className="mt-6 px-6 py-3 text-base"
              >
                Start Your Shopify Project
              </LearnMoreLink>
            </div>
          </div>
        </section>
      </main>
      <CTABlock />
      <FooterSection />
    </>
  );
}
