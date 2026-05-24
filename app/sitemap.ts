import type { MetadataRoute } from "next";

const BASE = "https://bugrifix.com";

export default function sitemap(): MetadataRoute.Sitemap {
    const now = new Date();

    const staticRoutes: MetadataRoute.Sitemap = [
        { url: BASE, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
        { url: `${BASE}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
        { url: `${BASE}/services`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
        { url: `${BASE}/services/secure-mvp`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
        { url: `${BASE}/services/bug-fixing`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
        { url: `${BASE}/services/shopify-ecommerce`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
        { url: `${BASE}/services/devsecops`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
        { url: `${BASE}/services/cloud-security`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
        { url: `${BASE}/services/ai-code-optimization`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
        { url: `${BASE}/devsecops`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
        { url: `${BASE}/case-studies`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
        { url: `${BASE}/blog`, lastModified: now, changeFrequency: "weekly", priority: 0.75 },
        { url: `${BASE}/blog/why-devsecops-matters`, lastModified: new Date("2025-09-12"), changeFrequency: "yearly", priority: 0.65 },
        { url: `${BASE}/blog/secure-mvp-checklist`, lastModified: new Date("2025-08-27"), changeFrequency: "yearly", priority: 0.65 },
        { url: `${BASE}/blog/dependency-management-security`, lastModified: new Date("2025-10-03"), changeFrequency: "yearly", priority: 0.65 },
        { url: `${BASE}/blog/cloud-misconfigurations`, lastModified: new Date("2025-07-18"), changeFrequency: "yearly", priority: 0.65 },
        { url: `${BASE}/blog/ai-code-review`, lastModified: new Date("2025-11-05"), changeFrequency: "yearly", priority: 0.65 },
        { url: `${BASE}/blog/shopify-ecommerce-growth-guide`, lastModified: new Date("2025-06-22"), changeFrequency: "yearly", priority: 0.75 },
        { url: `${BASE}/careers`, lastModified: now, changeFrequency: "weekly", priority: 0.7 },
        { url: `${BASE}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
        { url: `${BASE}/book-meeting`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    ];

    return staticRoutes;
}
