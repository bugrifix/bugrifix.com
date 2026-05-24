import Image from "next/image";
import { PageHero } from "@/components/shared/page-hero";
import { FooterSection } from "@/components/layout/sections/footer";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Link from "next/link";
import { LearnMoreLink } from "@/components/shared/learn-more-link";

const posts = [
  {
    slug: "why-devsecops-matters",
    title: "Why DevSecOps Matters for Every Product Team",
    excerpt:
      "DevSecOps embeds security into development, testing, and deployment so every release is evaluated before it ships. Learn how to start and scale it.",
    date: "2025-09-12",
    category: "DevSecOps",
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=600&q=80",
    imageAlt: "DevSecOps and pipeline",
  },
  {
    slug: "secure-mvp-checklist",
    title: "A Security Checklist for Your MVP",
    excerpt:
      "A practical security checklist for founders and early teams. Ship fast without exposing users, data, or investor confidence.",
    date: "2025-08-27",
    category: "Secure MVP",
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=600&q=80",
    imageAlt: "Secure development",
  },
  {
    slug: "dependency-management-security",
    title: "Dependency Management and Security: What to Automate",
    excerpt:
      "Automate scanning, updates, and triage to reduce dependency risk without slowing the team. A practical roadmap for modern stacks.",
    date: "2025-10-03",
    category: "Cybersecurity",
    image:
      "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=600&q=80",
    imageAlt: "Cybersecurity",
  },
  {
    slug: "cloud-misconfigurations",
    title: "Common Cloud Misconfigurations and How to Fix Them",
    excerpt:
      "The most common cloud security gaps and how to fix them with least-privilege, policy-as-code, and continuous monitoring.",
    date: "2025-07-18",
    category: "Cloud Security",
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80",
    imageAlt: "Cloud infrastructure",
  },
  {
    slug: "ai-code-review",
    title: "Using AI in Code Review: Opportunities and Limits",
    excerpt:
      "AI can accelerate code review, but it cannot replace security judgment. Learn how to adopt it safely and effectively.",
    date: "2025-11-05",
    category: "AI & Code",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=600&q=80",
    imageAlt: "AI and code",
  },
  {
    slug: "shopify-ecommerce-growth-guide",
    title:
      "Shopify E-commerce Growth Guide: How to Build a Store That Actually Converts",
    excerpt:
      "Most Shopify stores lose sales to slow pages, poor mobile UX, and weak product pages. Here's the complete guide to building a store that converts visitors into buyers.",
    date: "2025-06-22",
    category: "E-commerce",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=600&q=80",
    imageAlt: "Shopify ecommerce store",
  },
];

export const metadata = {
  title: "Blog & Insights - Cybersecurity & Development for Product Teams",
  description:
    "Cybersecurity and development insights from Bugrifix: DevSecOps implementation, secure MVP checklists, cloud security, dependency management, and AI-powered code review.",
  alternates: { canonical: "https://bugrifix.com/blog" },
  openGraph: {
    title: "Blog & Insights | Bugrifix Technologies",
    description:
      "Practical cybersecurity and development guidance   DevSecOps, secure MVP, cloud security, and AI code optimization.",
    url: "https://bugrifix.com/blog",
  },
};

export default function BlogPage() {
  return (
    <>
      <PageHero
        title="Blog & Insights"
        description="Cybersecurity and development best practices, lessons from the field, and practical guidance for product teams."
        badge="Insights"
      />
      <main className="container py-16 md:py-24">
        <div className="mx-auto max-w-4xl text-center">
          <p className="section-kicker text-lg">Latest Updates</p>
          <h2 className="section-heading mt-2 font-heading text-3xl font-bold text-foreground md:text-4xl">
            Practical security guidance for product teams
          </h2>
          <p className="mt-4 text-muted-foreground">
            Actionable checklists, implementation playbooks, and expert
            commentary to help you ship securely.
          </p>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <Card
              key={post.slug}
              className="flex flex-col overflow-hidden border-border bg-card transition-all duration-300 hover:border-primary/25 hover:shadow-[0_0_24px_-6px_hsl(var(--primary)/0.12)]"
            >
              <div className="relative aspect-video w-full">
                <Image
                  src={post.image}
                  alt={post.imageAlt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <div className="absolute left-3 top-3">
                  <span className="rounded-md bg-background/90 px-2 py-1 text-xs font-medium text-foreground backdrop-blur-sm">
                    {post.category}
                  </span>
                </div>
              </div>
              <CardHeader className="flex-1">
                <CardTitle className="font-heading text-lg leading-tight">
                  <Link href={`/blog/${post.slug}`} className="hover:underline">
                    {post.title}
                  </Link>
                </CardTitle>
                <CardDescription className="line-clamp-3">
                  {post.excerpt}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-3 pt-0">
                <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  <time dateTime={post.date}>
                    {new Date(post.date).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </time>
                </div>
                <LearnMoreLink href={`/blog/${post.slug}`}>
                  Read more
                </LearnMoreLink>
              </CardContent>
            </Card>
          ))}
        </div>
        <section className="mx-auto mt-20 max-w-3xl rounded-2xl border border-border bg-card/50 p-8 md:p-10">
          <h2 className="font-heading text-xl font-bold text-foreground">
            Related
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Explore our services and insights.
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <LearnMoreLink href="/services">Our Services</LearnMoreLink>
            <LearnMoreLink href="/devsecops">DevSecOps</LearnMoreLink>
            <LearnMoreLink href="/contact">Contact</LearnMoreLink>
          </div>
        </section>
      </main>
      <FooterSection />
    </>
  );
}
