"use client";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import { BadgeCheck, Quote, ShieldCheck, Star, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { fadeUp, fadeUpDelay, viewport } from "@/lib/motion";

const reviews = [
  {
    name: "Sarah Chen",
    role: "VP Engineering, FinTech",
    comment:
      "Bugrifix helped us ship our MVP without compromising on security. Their DevSecOps setup cut our deployment risk significantly. Professional and responsive.",
    rating: 5,
    initials: "SC",
  },
  {
    name: "Marcus Webb",
    role: "CTO, HealthTech Startup",
    comment:
      "We needed someone who could fix critical bugs and harden our infrastructure. Bugrifix delivered on both clear communication and no surprises. Highly recommend.",
    rating: 5,
    initials: "MW",
  },
  {
    name: "Elena Rodriguez",
    role: "Security Lead, Enterprise SaaS",
    comment:
      "The Shopify redesign was polished, fast, and conversion-focused. They didn't just make it look better; they helped us simplify the buying journey.",
    rating: 5,
    initials: "ER",
  },
  {
    name: "James Okonkwo",
    role: "Founder, B2B Platform",
    comment:
      "From secure MVP development to ongoing optimization, Bugrifix has been a reliable extension of our team. Security-first mindset shows in every deliverable.",
    rating: 5,
    initials: "JO",
  },
];

const featuredReview = reviews[0];

const proofPoints = [
  { label: "Client Rating", value: "5.0", Icon: Star },
  { label: "Secure Delivery", value: "100%", Icon: ShieldCheck },
  { label: "Growth Focused", value: "Built", Icon: TrendingUp },
];

export const TestimonialSection = () => {
  const [api, setApi] = useState<CarouselApi | null>(null);
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    if (!api) return;

    const onSelect = () => {
      setSelectedIndex(api.selectedScrollSnap());
    };

    onSelect();
    api.on("select", onSelect);
    api.on("reInit", onSelect);

    return () => {
      api.off("select", onSelect);
      api.off("reInit", onSelect);
    };
  }, [api]);

  useEffect(() => {
    if (!api) return;
    const interval = setInterval(() => {
      api.scrollNext();
    }, 4500);
    return () => clearInterval(interval);
  }, [api]);

  return (
    <section
      id="testimonials"
      className="border-b border-border/40 bg-background py-16 md:py-24"
    >
      <div className="container">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
          >
            <p className="section-kicker">Testimonials</p>
            <h2 className="section-heading mt-2 max-w-xl font-heading text-4xl font-bold tracking-tight text-foreground md:text-5xl">
              Real teams. Real launches. Real confidence.
            </h2>
          </motion.div>
          <motion.p
            className="max-w-2xl text-base leading-7 text-muted-foreground lg:justify-self-end lg:text-right"
            variants={fadeUpDelay(0.08)}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
          >
            Product teams trust Bugrifix to build cleaner websites, fix critical
            issues, harden systems, and move from idea to launch without losing
            momentum.
          </motion.p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <motion.div
            className="no-card-hover relative overflow-hidden rounded-lg border border-border/80 bg-[linear-gradient(145deg,hsl(var(--card)),hsl(var(--card)/0.72))] p-6 md:p-8"
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
          >
            <div className="absolute right-6 top-6 text-primary/10" aria-hidden>
              <Quote className="h-24 w-24" />
            </div>
            <div className="relative">
              <div className="no-card-hover inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-sm font-medium text-primary dark:text-white">
                <BadgeCheck className="h-4 w-4" aria-hidden />
                Featured client story
              </div>
              <div className="mt-8 flex gap-1">
                {Array.from({ length: featuredReview.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-5 w-5 fill-amber-400 text-amber-400"
                  />
                ))}
              </div>
              <blockquote className="mt-5 max-w-2xl text-xl font-medium leading-9 text-foreground md:text-2xl md:leading-10">
                &ldquo;{featuredReview.comment}&rdquo;
              </blockquote>
              <div className="mt-8 flex items-center gap-4">
                <Avatar className="h-12 w-12 border border-primary/30">
                  <AvatarFallback className="bg-primary/15 font-semibold text-primary">
                    {featuredReview.initials}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold text-foreground">
                    {featuredReview.name}
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {featuredReview.role}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="grid gap-6"
            variants={fadeUpDelay(0.1)}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
          >
            <div className="grid gap-3 sm:grid-cols-3">
              {proofPoints.map(({ label, value, Icon }) => (
                <div
                  key={label}
                  className="no-card-hover rounded-lg border border-border/80 bg-[linear-gradient(145deg,hsl(var(--card)/0.9),hsl(var(--card)/0.58))] p-4"
                >
                  <Icon className="h-4 w-4 text-primary" aria-hidden />
                  <p className="mt-3 text-2xl font-semibold text-foreground">
                    {value}
                  </p>
                  <p className="mt-1 text-xs uppercase tracking-[0.18em] text-muted-foreground">
                    {label}
                  </p>
                </div>
              ))}
            </div>

            <Carousel
              opts={{ align: "start", loop: true }}
              setApi={setApi}
              className="w-full"
            >
              <CarouselContent>
                {reviews.map((review) => (
                  <CarouselItem key={review.name}>
                    <div className="no-card-hover min-h-[270px] rounded-lg border border-border/80 bg-[linear-gradient(145deg,hsl(var(--card)/0.92),hsl(var(--card)/0.62))]">
                      <div className="p-6">
                        <div className="flex items-center justify-between gap-4">
                          <div className="flex gap-1">
                            {Array.from({ length: review.rating }).map(
                              (_, i) => (
                                <Star
                                  key={i}
                                  className="h-4 w-4 fill-amber-400 text-amber-400"
                                />
                              ),
                            )}
                          </div>
                          <Quote
                            className="h-5 w-5 text-primary/70"
                            aria-hidden
                          />
                        </div>
                        <p className="mt-5 text-base leading-7 text-muted-foreground">
                          &ldquo;{review.comment}&rdquo;
                        </p>
                      </div>
                      <div className="flex flex-row items-center gap-3 p-6 pt-0">
                        <Avatar className="h-11 w-11 border border-border">
                          <AvatarFallback className="bg-primary/15 text-primary">
                            {review.initials}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <h3 className="text-base font-semibold leading-none tracking-tight text-foreground">
                            {review.name}
                          </h3>
                          <p className="mt-1 text-sm text-muted-foreground">
                            {review.role}
                          </p>
                        </div>
                      </div>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
            </Carousel>

            <div className="flex items-center gap-2 md:pl-28">
              {reviews.map((review, index) => (
                <button
                  key={review.name}
                  type="button"
                  aria-label={`Show testimonial from ${review.name}`}
                  onClick={() => api?.scrollTo(index)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    selectedIndex === index
                      ? "w-8 bg-primary"
                      : "w-2 bg-muted-foreground/35"
                  }`}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
