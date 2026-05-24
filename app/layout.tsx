import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { Navbar } from "@/components/layout/navbar";
import { ThemeProvider } from "@/components/layout/theme-provider";
import { NavigationProgress } from "@/components/layout/navigation-progress";
import { PageTransition } from "@/components/layout/page-transition";
import { SITE } from "@/lib/constants";
import { DisableContextMenu } from "@/components/layout/disable-context-menu";
import { SmoothScrollProvider } from "@/components/layout/smooth-scroll-provider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  title: {
    default: "Bugrifix Technologies | Secure MVP, Shopify & DevSecOps",
    template: "%s | Bugrifix Technologies",
  },
  description:
    "Bugrifix Technologies builds secure MVPs, Shopify e-commerce stores, DevSecOps pipelines, and cloud-hardened platforms. Security-first digital products for ambitious teams worldwide.",
  metadataBase: new URL("https://bugrifix.com"),
  keywords: [
    "secure MVP development",
    "Shopify development agency",
    "DevSecOps implementation",
    "bug fixing service",
    "cloud security",
    "AI code optimization",
    "web development company India",
    "cybersecurity development",
    "Next.js development",
    "Bugrifix Technologies",
  ],
  authors: [{ name: "Bugrifix Technologies", url: "https://bugrifix.com" }],
  creator: "Bugrifix Technologies",
  publisher: "Bugrifix Technologies",
  icons: {
    icon: [{ url: "/favicon.ico", sizes: "any" }],
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },
  category: "Technology",
  openGraph: {
    type: "website",
    url: "https://bugrifix.com",
    siteName: "Bugrifix Technologies",
    title: "Bugrifix Technologies | Secure MVP, Shopify & DevSecOps",
    description:
      "Security-first digital products: secure MVPs, Shopify stores, DevSecOps pipelines, and cloud hardening for ambitious teams worldwide.",
    locale: "en_US",
    images: [
      {
        url: "https://bugrifix.com/images/og-image.png",
        width: 1200,
        height: 630,
        alt: "Bugrifix Technologies   Build fast. Stay secure. Scale with confidence.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@bugrifix",
    creator: "@bugrifix",
    title: "Bugrifix Technologies | Secure MVP, Shopify & DevSecOps",
    description:
      "Security-first digital products: secure MVPs, Shopify stores, DevSecOps pipelines, and cloud hardening.",
    images: ["https://bugrifix.com/images/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://bugrifix.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="dark">
      <body
        className={cn(
          "min-h-screen bg-background font-sans antialiased pt-[72px] md:pt-[84px]",
          inter.className,
        )}
      >
        <DisableContextMenu />
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {/* Base background color */}
          <SmoothScrollProvider />
          <div
            className="pointer-events-none fixed inset-0 z-[-2] bg-background"
            aria-hidden
          />
          {/* Subtle grid overlay   visible across entire site */}
          <div
            className="pointer-events-none fixed inset-0 z-[-1]"
            style={{
              backgroundImage:
                "linear-gradient(hsl(var(--foreground)/0.04) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--foreground)/0.04) 1px, transparent 1px)",
              backgroundSize: "48px 48px",
            }}
            aria-hidden
          />
          <NavigationProgress />
          <Navbar />
          <div className="relative z-0">
            <PageTransition>{children}</PageTransition>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
