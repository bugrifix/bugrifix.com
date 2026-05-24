export const SITE = {
    name: "Bugrifix Technologies",
    domain: "https://bugrifix.com",
    tagline: "Build fast. Stay secure. Scale with confidence.",
} as const;

export const NAV_LINKS = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/careers", label: "Careers" },
    { href: "/services", label: "Services" },
    { href: "/devsecops", label: "DevSecOps" },
    { href: "/case-studies", label: "Case Studies" },
    { href: "/blog", label: "Blog" },
    { href: "/contact", label: "Contact" },
] as const;

export const SERVICES = [
    {
        slug: "secure-mvp",
        title: "Secure MVP Development",
        shortDesc: "Build your minimum viable product with security built in from day one.",
        href: "/services/secure-mvp",
    },
    {
        slug: "bug-fixing",
        title: "Bug Fixing & Debugging",
        shortDesc: "Fast, reliable resolution of critical bugs and technical debt.",
        href: "/services/bug-fixing",
    },
    {
        slug: "shopify-ecommerce",
        title: "Shopify E-commerce Solutions",
        shortDesc: "Launch and scale premium Shopify stores built for conversion.",
        href: "/services/shopify-ecommerce",
    },
    {
        slug: "devsecops",
        title: "DevSecOps Implementation",
        shortDesc: "Integrate security into your CI/CD and development lifecycle.",
        href: "/services/devsecops",
    },
    {
        slug: "cloud-security",
        title: "Cloud & Infrastructure Security",
        shortDesc: "Harden cloud environments and infrastructure as code.",
        href: "/services/cloud-security",
    },
    {
        slug: "ai-code-optimization",
        title: "AI-Powered Code Optimization",
        shortDesc: "Improve performance and maintainability with AI-assisted refactoring.",
        href: "/services/ai-code-optimization",
    },
] as const;

export const FOOTER_LINKS = {
    company: [
        { href: "/about", label: "About Us" },
        { href: "/careers", label: "Careers" },
        { href: "/contact", label: "Contact" },
        { href: "/case-studies", label: "Case Studies" },
        { href: "/blog", label: "Blog" },
    ],
    services: SERVICES.map((s) => ({ href: s.href, label: s.title })),
    resources: [
        { href: "/services/devsecops", label: "DevSecOps" },
        { href: "/services/shopify-ecommerce", label: "Shopify Solutions" },
        { href: "/blog", label: "Insights" },
    ],
} as const;
