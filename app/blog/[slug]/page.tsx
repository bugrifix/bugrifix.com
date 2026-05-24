import { PageHero } from "@/components/shared/page-hero";
import { FooterSection } from "@/components/layout/sections/footer";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

type PostSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

type PostFaq = {
  question: string;
  answer: string;
};

type Post = {
  title: string;
  category: string;
  date: string;
  summary: string;
  takeaways: string[];
  sections: PostSection[];
  checklistTitle?: string;
  checklist?: string[];
  faqs?: PostFaq[];
};

const author = {
  name: "Bugrifix Team",
  role: "Security Engineering",
};

const slugify = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

const posts: Record<string, Post> = {
  "why-devsecops-matters": {
    title: "Why DevSecOps Matters for Every Product Team",
    category: "DevSecOps",
    date: "2025-09-12",
    summary:
      "DevSecOps is the practice of embedding security into development, testing, and deployment so every release is evaluated before it ships. It reduces risk, speeds up feedback, and makes security a shared responsibility instead of a last-minute audit.",
    takeaways: [
      "Security checks belong in every build, not only before launch.",
      "Automation catches common issues quickly, while humans focus on context.",
      "A lightweight start can deliver immediate risk reduction.",
    ],
    sections: [
      {
        heading: "What DevSecOps really means",
        paragraphs: [
          "DevSecOps connects security with the same workflows your team already uses: design reviews, pull requests, CI builds, and deployments. Instead of security reviews happening once a year, every change is evaluated with automated checks and clear policies.",
          "The goal is not to slow delivery. It is to find issues earlier, when they are less expensive to fix and easier to communicate to stakeholders.",
        ],
      },
      {
        heading: "Why traditional DevOps leaves a gap",
        paragraphs: [
          "DevOps improves velocity, but it often assumes security can be handled later. That creates a backlog of risks: vulnerable dependencies, exposed secrets, misconfigurations, and weak authentication patterns that reach production.",
          "When security is bolted on, the blast radius is larger and fixes are more disruptive. DevSecOps avoids this by shifting security left and making it continuous.",
        ],
      },
      {
        heading: "Core practices that matter most",
        paragraphs: [
          "A solid DevSecOps program starts with a handful of high-impact practices. These create immediate value while keeping the pipeline fast.",
        ],
        bullets: [
          "Dependency and container scanning on every build",
          "Secrets detection in code and CI logs",
          "SAST for critical repositories and high-risk services",
          "Policy checks for infrastructure-as-code",
          "Consistent alerting and triage workflows",
        ],
      },
      {
        heading: "A practical implementation roadmap",
        paragraphs: [
          "Start with visibility and low friction checks. Then introduce enforcement gates once the team understands the results and knows how to fix them.",
          "Over time, you can expand to full coverage across repositories and environments, including production posture checks and runtime monitoring.",
        ],
        bullets: [
          "Phase 1: Baseline scans and reporting",
          "Phase 2: Policy thresholds and alerts",
          "Phase 3: Enforced gates on critical services",
          "Phase 4: Continuous monitoring and audit readiness",
        ],
      },
    ],
    faqs: [
      {
        question: "Does DevSecOps slow down releases?",
        answer:
          "When implemented correctly, DevSecOps speeds up delivery by catching issues early and reducing late-stage rework. Start with non-blocking checks and add gates as confidence grows.",
      },
      {
        question: "Which tools should we use first?",
        answer:
          "Begin with dependency scanning, secrets detection, and a lightweight SAST tool. These provide immediate value with minimal setup.",
      },
      {
        question: "Who owns DevSecOps?",
        answer:
          "Security is shared. Developers, DevOps, and security teams collaborate around the same pipeline and shared metrics.",
      },
    ],
  },
  "secure-mvp-checklist": {
    title: "A Security Checklist for Your MVP",
    category: "Secure MVP",
    date: "2025-08-27",
    summary:
      "Launching an MVP without security controls can create long-term risk. This checklist helps founders and early engineering teams ship fast while protecting users, data, and credibility.",
    takeaways: [
      "You can be fast and secure with a focused baseline.",
      "Most early risks come from weak authentication and exposed secrets.",
      "Security debt is expensive once users and investors arrive.",
    ],
    sections: [
      {
        heading: "Why MVP security matters",
        paragraphs: [
          "The MVP often becomes the foundation of your product. If security is ignored early, the cost to fix it grows with every new feature, integration, and customer.",
          "A basic security baseline protects your users and signals maturity to partners, investors, and enterprise customers.",
        ],
      },
      {
        heading: "Focus on the highest impact risks",
        paragraphs: [
          "You do not need a full enterprise security program on day one. You need a clear, repeatable baseline that prevents common failures and supports safe growth.",
        ],
        bullets: [
          "Strong authentication and access control",
          "Data encryption in transit and at rest",
          "Dependency and secrets scanning",
          "Minimal permissions for cloud resources",
          "Logging and error monitoring",
        ],
      },
      {
        heading: "The minimum viable security stack",
        paragraphs: [
          "A lightweight, automated stack keeps you moving. The goal is to avoid manual steps that get skipped when you are shipping fast.",
        ],
        bullets: [
          "CI checks for dependencies and secrets",
          "Secure environment configuration",
          "Password hashing and token storage best practices",
          "Alerting for failed logins and suspicious activity",
        ],
      },
    ],
    checklistTitle: "Secure MVP checklist",
    checklist: [
      "Authentication and authorization implemented with clear roles",
      "Sensitive data encrypted at rest and in transit",
      "Secrets stored in a vault or environment manager",
      "Dependency scanning enabled in CI",
      "Basic logging and alerting in production",
      "Backups and recovery tested at least once",
      "Admin access protected with MFA",
      "Production environment separated from staging",
    ],
    faqs: [
      {
        question: "How much security is enough for an MVP?",
        answer:
          "Start with the checklist above. It covers the most common risks without slowing delivery. Expand once the product gains traction or handles sensitive data.",
      },
      {
        question: "Should we hire a security engineer early?",
        answer:
          "Not always. A specialist can help establish the baseline and automate checks, then the team can maintain it with lightweight processes.",
      },
      {
        question: "What is the biggest early mistake?",
        answer:
          "Leaving secrets in code or shared docs. Use a secrets manager from day one.",
      },
    ],
  },
  "dependency-management-security": {
    title: "Dependency Management and Security: What to Automate",
    category: "Cybersecurity",
    date: "2025-10-03",
    summary:
      "Dependencies are one of the largest sources of security risk. Automating scanning, updates, and approval workflows reduces exposure while keeping development fast.",
    takeaways: [
      "Automate detection and triage to avoid noisy backlogs.",
      "Treat high severity findings as release blockers.",
      "Keep your dependency graph lean and documented.",
    ],
    sections: [
      {
        heading: "Why dependency risk keeps growing",
        paragraphs: [
          "Modern applications rely on hundreds or thousands of packages. Vulnerabilities appear weekly across popular ecosystems, and attackers often target unpatched libraries.",
          "Without automation, teams fall behind and security alerts become background noise.",
        ],
      },
      {
        heading: "What to automate first",
        paragraphs: [
          "Start with the checks that catch the most common issues and integrate them with developer workflows.",
        ],
        bullets: [
          "Dependency scanning on every pull request",
          "Daily or weekly upgrade PRs",
          "License compliance checks",
          "Blocked builds for critical vulnerabilities",
        ],
      },
      {
        heading: "Triage without slowing the team",
        paragraphs: [
          "Not every finding should block a release. Use severity thresholds, exploitability context, and ownership rules to keep remediation focused.",
          "Document exceptions and revisit them regularly to avoid permanent risk acceptance.",
        ],
      },
      {
        heading: "Keep the graph lean",
        paragraphs: [
          "Reduce duplicate packages, remove unused dependencies, and prefer well-maintained libraries. Smaller dependency graphs are easier to secure and update.",
        ],
        bullets: [
          "Audit unused packages quarterly",
          "Lock versions and track changes",
          "Prefer maintained libraries with strong communities",
        ],
      },
    ],
    faqs: [
      {
        question: "Should we auto-merge dependency updates?",
        answer:
          "For low-risk patches with good test coverage, yes. For major or security-critical updates, require review and testing.",
      },
      {
        question: "How do we handle transitive vulnerabilities?",
        answer:
          "Track them in the same workflow. Prefer upgrading the direct dependency or using overrides when necessary.",
      },
      {
        question: "What if a fix breaks our build?",
        answer:
          "Treat it as a risk decision. Document the impact, set a timeline for remediation, and monitor for exploit activity.",
      },
    ],
  },
  "cloud-misconfigurations": {
    title: "Common Cloud Misconfigurations and How to Fix Them",
    category: "Cloud Security",
    date: "2025-07-18",
    summary:
      "Cloud misconfigurations are a leading cause of data exposure. Most are preventable with policy guardrails, least-privilege access, and infrastructure-as-code discipline.",
    takeaways: [
      "Default settings are rarely secure for production.",
      "Policy-as-code prevents risky deployments before they happen.",
      "Continuous monitoring is essential for drift detection.",
    ],
    sections: [
      {
        heading: "The most common misconfigurations",
        paragraphs: [
          "The same issues appear across AWS, GCP, and Azure: public storage, permissive IAM, open security groups, and missing logging.",
          "These are often introduced during fast growth or manual changes outside IaC workflows.",
        ],
        bullets: [
          "Public storage buckets and open blob containers",
          "IAM roles with wildcard permissions",
          "Unrestricted inbound access on critical ports",
          "Missing audit logs and alerting",
        ],
      },
      {
        heading: "How to fix and prevent them",
        paragraphs: [
          "Start by defining baseline security policies and apply them across accounts. Then enforce with automated checks so misconfigurations cannot ship.",
        ],
        bullets: [
          "Adopt least-privilege IAM policies",
          "Encrypt data at rest by default",
          "Use IaC with policy checks",
          "Monitor continuously for drift",
        ],
      },
      {
        heading: "Build guardrails with IaC",
        paragraphs: [
          "Infrastructure-as-code makes security repeatable. Pair it with policy-as-code tools to block risky changes before they reach production.",
        ],
      },
    ],
    faqs: [
      {
        question: "Do we need security tools for every cloud?",
        answer:
          "Start with the provider native tools, then expand with unified policy and monitoring as your footprint grows.",
      },
      {
        question: "How often should we review cloud configs?",
        answer:
          "Continuously. Schedule formal reviews quarterly and rely on automated drift detection between reviews.",
      },
      {
        question: "What is the fastest win?",
        answer:
          "Lock down IAM and public storage first. Those changes reduce the largest exposure quickly.",
      },
    ],
  },
  "ai-code-review": {
    title: "Using AI in Code Review: Opportunities and Limits",
    category: "AI & Code",
    date: "2025-11-05",
    summary:
      "AI can accelerate code review and surface patterns faster, but it does not replace security expertise. The best results come from pairing AI analysis with human judgment and clear guardrails.",
    takeaways: [
      "Use AI to triage and summarize, not to approve blindly.",
      "Security-sensitive changes still need expert review.",
      "Protect proprietary code and data with strict policies.",
    ],
    sections: [
      {
        heading: "Where AI adds value",
        paragraphs: [
          "AI is excellent at spotting patterns across large codebases, summarizing diff risk, and suggesting refactors. It can reduce review time by flagging likely issues early.",
        ],
        bullets: [
          "Detecting duplicated logic and unsafe patterns",
          "Summarizing large pull requests",
          "Suggesting performance improvements",
        ],
      },
      {
        heading: "Where AI falls short",
        paragraphs: [
          "AI lacks full context: business logic, threat models, and system architecture. That makes it risky to accept suggestions without review.",
          "Security decisions require human validation, especially when data handling or authentication is involved.",
        ],
      },
      {
        heading: "Safe adoption guidelines",
        paragraphs: [
          "Treat AI as a reviewer that proposes, not approves. Define rules for data handling and limit access to sensitive repositories.",
        ],
        bullets: [
          "Keep critical repos private and restrict tool access",
          "Require human approval for security-sensitive changes",
          "Log AI recommendations for auditability",
          "Validate performance improvements with benchmarks",
        ],
      },
    ],
    faqs: [
      {
        question: "Can AI replace code reviewers?",
        answer:
          "No. It can accelerate review but cannot replace security and architectural judgment.",
      },
      {
        question: "Is AI safe for proprietary code?",
        answer:
          "It depends on your vendor and configuration. Use tools with strong privacy guarantees and limit data exposure.",
      },
      {
        question: "How do we measure AI impact?",
        answer:
          "Track review time, defect rates, and post-release incidents to confirm improvements.",
      },
    ],
  },
  "shopify-ecommerce-growth-guide": {
    title:
      "Shopify E-commerce Growth Guide: How to Build a Store That Actually Converts",
    category: "E-commerce",
    date: "2025-06-22",
    summary:
      "Most Shopify stores lose sales to slow pages, poor mobile UX, and weak product pages. This guide covers everything   from store setup and theme optimisation to checkout conversion and post-launch growth   so you can build a Shopify store that turns visitors into buyers.",
    takeaways: [
      "Page speed and mobile UX are the two biggest conversion killers on Shopify.",
      "Product pages need to answer objections, not just describe features.",
      "Post-launch growth comes from email capture, analytics, and iterating on data.",
    ],
    sections: [
      {
        heading: "Why most Shopify stores underperform",
        paragraphs: [
          "Shopify makes it easy to launch a store. It does not make it easy to build one that converts. Most stores fail at the same points: slow load times, cluttered navigation, product pages that describe instead of sell, and a checkout flow that creates friction instead of removing it.",
          "The difference between a store doing $10k/month and one doing $100k/month is rarely the product. It is the experience   how fast the page loads, how clearly the value is communicated, and how easy it is to buy on a phone.",
        ],
      },
      {
        heading: "Shopify store setup: getting the foundation right",
        paragraphs: [
          "Before you think about marketing, the foundation needs to be solid. That means choosing a theme built for performance, not just aesthetics. It means setting up collections logically so customers can find products without thinking. It means configuring your domain, SSL, payment providers, and shipping zones correctly from day one.",
          "A clean Shopify admin setup also matters. Stores that grow fast need a maintainable structure   sensible product tags, clear metafields, and reusable sections that your team can update without a developer.",
        ],
        bullets: [
          "Choose a lightweight, performance-optimised theme",
          "Structure collections around how customers shop, not how you organise inventory",
          "Set up payment providers, shipping zones, and tax settings before launch",
          "Use Shopify Markets if you plan to sell internationally",
          "Install only the apps you need   every app adds load time",
        ],
      },
      {
        heading:
          "Product pages that convert: the anatomy of a high-performing listing",
        paragraphs: [
          "Your product page is where the sale happens or does not. Most product pages fail because they describe the product instead of selling it. Customers do not buy features   they buy outcomes, confidence, and the removal of doubt.",
          "A high-converting product page answers the questions a customer has before they ask them: What does this actually do for me? Is it the right size or variant? Can I trust this brand? What happens if it does not work? How fast will it arrive?",
        ],
        bullets: [
          "Lead with the benefit, not the product name",
          "Use high-quality images showing the product in context, not just on white",
          "Add a clear, prominent CTA above the fold on mobile",
          "Include social proof   reviews, ratings, and real customer photos",
          "Answer objections with FAQs, size guides, and return policies on the page",
          "Show shipping time and delivery confidence signals near the buy button",
        ],
      },
      {
        heading: "Mobile-first checkout: where most revenue is lost",
        paragraphs: [
          "Over 70% of Shopify traffic comes from mobile. Yet most stores are designed on desktop and tested on desktop. The result is a checkout experience that feels clunky on a phone   small tap targets, too many steps, and a cart that is hard to review.",
          "Optimising for mobile checkout means sticky add-to-cart buttons, a simplified cart drawer, Shop Pay or Apple Pay enabled, and a checkout flow that removes every unnecessary field and step.",
        ],
        bullets: [
          "Enable Shop Pay, Apple Pay, and Google Pay for one-tap checkout",
          "Use a sticky add-to-cart bar on product pages",
          "Simplify the cart with a slide-out drawer instead of a full page",
          "Reduce checkout steps   guest checkout should be the default",
          "Test the full purchase flow on a real phone before launch",
        ],
      },
      {
        heading:
          "Shopify performance optimisation: speed is a conversion lever",
        paragraphs: [
          "A one-second delay in page load time reduces conversions by up to 7%. On Shopify, the biggest performance killers are unoptimised images, too many third-party apps, and heavy theme JavaScript.",
          "Performance optimisation is not a one-time task. It is an ongoing discipline   compressing images, auditing apps quarterly, lazy-loading below-the-fold content, and monitoring Core Web Vitals after every significant change.",
        ],
        bullets: [
          "Compress all product images to WebP format under 200KB",
          "Audit and remove unused Shopify apps every quarter",
          "Lazy-load images and videos below the fold",
          "Use Shopify's built-in CDN   avoid self-hosting media",
          "Monitor Core Web Vitals with Google Search Console",
        ],
      },
      {
        heading: "Post-launch growth: email, analytics, and iteration",
        paragraphs: [
          "Launch is not the finish line. The stores that grow consistently are the ones that capture email addresses from day one, set up proper analytics, and make decisions based on data rather than gut feel.",
          "Email marketing consistently delivers the highest ROI of any e-commerce channel. A welcome flow, abandoned cart sequence, and post-purchase series can add 20–30% to revenue without increasing ad spend.",
        ],
        bullets: [
          "Set up a welcome email flow with a discount or value offer",
          "Configure abandoned cart and browse abandonment sequences",
          "Install Google Analytics 4 and Shopify's built-in analytics",
          "Track conversion rate, average order value, and cart abandonment rate weekly",
          "Run A/B tests on product page headlines and CTA copy",
          "Use heatmaps to understand where customers drop off",
        ],
      },
      {
        heading: "When to hire a Shopify development agency",
        paragraphs: [
          "DIY Shopify works up to a point. When you need a custom theme that matches your brand precisely, complex integrations with ERP or inventory systems, a checkout experience that stands out, or a store that needs to handle serious traffic   that is when a specialist pays for itself.",
          "A good Shopify agency does not just build what you ask for. They ask the right questions about your customers, your margins, and your growth goals, then build a store that serves all three.",
        ],
        bullets: [
          "Custom theme development beyond what page builders can do",
          "Shopify Plus migrations and enterprise-level customisation",
          "Third-party integrations with ERP, PIM, or fulfilment systems",
          "Performance audits and conversion rate optimisation",
          "Ongoing retainer for new collection launches and campaigns",
        ],
      },
    ],
    checklistTitle: "Shopify launch checklist",
    checklist: [
      "Theme is performance-optimised and mobile-tested",
      "All product images are compressed and in WebP format",
      "Collections are structured around customer intent",
      "Product pages include reviews, FAQs, and shipping info",
      "Shop Pay and Apple Pay are enabled",
      "Abandoned cart email flow is live",
      "Google Analytics 4 is installed and tracking",
      "Core Web Vitals score is above 70 on mobile",
      "SSL certificate is active and checkout is secure",
      "Return policy and shipping times are clearly visible",
    ],
    faqs: [
      {
        question: "How much does a professional Shopify store cost?",
        answer:
          "A custom Shopify store built by a professional agency typically ranges from $1,500 to $8,000+ depending on the number of products, custom sections, integrations, and design complexity. At Bugrifix, we scope every project before quoting so there are no surprises.",
      },
      {
        question: "How long does it take to build a Shopify store?",
        answer:
          "A well-scoped Shopify store takes 2–6 weeks from kickoff to launch. Simpler stores with an existing theme and clear product catalog can be done in 2 weeks. Custom theme builds with integrations typically take 4–6 weeks.",
      },
      {
        question:
          "Can you redesign my existing Shopify store without losing my data?",
        answer:
          "Yes. We can redesign your theme, restructure your collections, and improve your product pages without touching your order history, customer data, or inventory. We always work on a duplicate theme before going live.",
      },
      {
        question: "What Shopify apps do you recommend?",
        answer:
          "We recommend keeping your app count low. Essential apps include a reviews app (Judge.me or Okendo), an email marketing tool (Klaviyo), and a heatmap tool (Hotjar or Microsoft Clarity). Every additional app adds load time, so we audit carefully.",
      },
      {
        question: "Do you offer ongoing Shopify support after launch?",
        answer:
          "Yes. We offer monthly retainers for ongoing Shopify support   new collection launches, campaign banners, app configuration, performance monitoring, and conversion optimisation. Most clients stay with us after the initial build.",
      },
    ],
  },
};

const wordCount = (post: Post) => {
  const parts = [
    post.summary,
    ...post.takeaways,
    ...post.sections.flatMap((s) => [
      s.heading,
      ...s.paragraphs,
      ...(s.bullets ?? []),
    ]),
  ];
  if (post.checklist) parts.push(...post.checklist);
  if (post.faqs)
    parts.push(...post.faqs.flatMap((f) => [f.question, f.answer]));
  return parts.join(" ").split(/\s+/).filter(Boolean).length;
};

const readingTime = (post: Post) => {
  const minutes = Math.max(1, Math.round(wordCount(post) / 220));
  return `${minutes} min read`;
};

export async function generateStaticParams() {
  return Object.keys(posts).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = posts[slug];
  if (!post) return { title: "Post Not Found" };
  return {
    title: post.title,
    description: post.summary.slice(0, 160),
    alternates: { canonical: `https://bugrifix.com/blog/${slug}` },
    openGraph: {
      title: post.title,
      description: post.summary.slice(0, 160),
      url: `https://bugrifix.com/blog/${slug}`,
      type: "article",
      publishedTime: post.date,
      authors: ["Bugrifix Technologies"],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = posts[slug];
  if (!post) notFound();

  return (
    <>
      <PageHero title={post.title} badge={post.category} />
      <main className="container py-12 md:py-16">
        <div className="mx-auto max-w-3xl">
          <Link
            href="/blog"
            className="mb-8 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Blog
          </Link>
          <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
            <time dateTime={post.date}>
              {new Date(post.date).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </time>
            <span aria-hidden>•</span>
            <span>{readingTime(post)}</span>
            <span aria-hidden>•</span>
            <span>{author.name}</span>
          </div>
          <div className="mt-4 rounded-2xl border border-border bg-card/40 p-4 text-sm text-muted-foreground md:p-5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-semibold text-foreground">
                {author.name}
              </span>
              <span aria-hidden>•</span>
              <span>{author.role}</span>
            </div>
          </div>
          <div className="mt-6 rounded-2xl border border-border bg-card/40 p-6">
            <h2 className="text-base font-semibold text-foreground">
              On this page
            </h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-muted-foreground">
              <li>
                <a href="#key-takeaways" className="hover:text-foreground">
                  Key takeaways
                </a>
              </li>
              {post.sections.map((section) => (
                <li key={section.heading}>
                  <a
                    href={`#${slugify(section.heading)}`}
                    className="hover:text-foreground"
                  >
                    {section.heading}
                  </a>
                </li>
              ))}
              {post.checklist && post.checklistTitle && (
                <li>
                  <a
                    href={`#${slugify(post.checklistTitle)}`}
                    className="hover:text-foreground"
                  >
                    {post.checklistTitle}
                  </a>
                </li>
              )}
              {post.faqs && (
                <li>
                  <a href="#faqs" className="hover:text-foreground">
                    FAQs
                  </a>
                </li>
              )}
            </ul>
          </div>
          <div className="mt-6 space-y-10">
            <section className="rounded-2xl border border-border bg-card/60 p-6 md:p-8">
              <p className="text-lg leading-relaxed text-foreground/90">
                {post.summary}
              </p>
            </section>

            <section
              id="key-takeaways"
              className="rounded-2xl border border-border bg-card/40 p-6 md:p-8"
            >
              <h2 className="font-heading text-xl font-semibold text-foreground">
                Key takeaways
              </h2>
              <div className="mt-4 grid gap-4 md:grid-cols-3">
                {post.takeaways.map((item, index) => (
                  <div
                    key={item}
                    className="rounded-xl border border-border bg-background/70 p-4"
                  >
                    <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                      Takeaway {index + 1}
                    </p>
                    <p className="mt-2 text-sm text-foreground/90">{item}</p>
                  </div>
                ))}
              </div>
            </section>

            {post.sections.map((section) => (
              <section
                key={section.heading}
                className="rounded-2xl border border-border bg-card/40 p-6 md:p-8"
              >
                <h2
                  id={slugify(section.heading)}
                  className="font-heading text-xl font-semibold text-foreground"
                >
                  {section.heading}
                </h2>
                <div className="mt-4 space-y-4 text-muted-foreground">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph} className="leading-relaxed">
                      {paragraph}
                    </p>
                  ))}
                </div>
                {section.bullets && (
                  <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-muted-foreground">
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            {post.checklist && post.checklistTitle && (
              <section className="rounded-2xl border border-border bg-card/40 p-6 md:p-8">
                <h2
                  id={slugify(post.checklistTitle)}
                  className="font-heading text-xl font-semibold text-foreground"
                >
                  {post.checklistTitle}
                </h2>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {post.checklist.map((item) => (
                    <div
                      key={item}
                      className="rounded-xl border border-border bg-background/70 p-3 text-sm text-muted-foreground"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {post.faqs && (
              <section className="rounded-2xl border border-border bg-card/40 p-6 md:p-8">
                <h2
                  id="faqs"
                  className="font-heading text-xl font-semibold text-foreground"
                >
                  FAQs
                </h2>
                <dl className="mt-4 grid gap-4">
                  {post.faqs.map((item) => (
                    <div
                      key={item.question}
                      className="rounded-xl border border-border bg-background/60 p-4"
                    >
                      <dt className="text-base font-semibold text-foreground">
                        {item.question}
                      </dt>
                      <dd className="mt-2 text-sm text-muted-foreground">
                        {item.answer}
                      </dd>
                    </div>
                  ))}
                </dl>
              </section>
            )}
          </div>
        </div>
      </main>
      <FooterSection />
    </>
  );
}
