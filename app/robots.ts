import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
    return {
        rules: [
            {
                userAgent: "*",
                allow: "/",
                disallow: ["/api/", "/api/contact", "/api/careers"],
            },
        ],
        sitemap: "https://bugrifix.com/sitemap.xml",
        host: "https://bugrifix.com",
    };
}
