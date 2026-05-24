import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact   Book a Free Consultation",
  description:
    "Get in touch with Bugrifix Technologies. Book a free consultation for secure MVP development, Shopify e-commerce, DevSecOps implementation, or bug fixing. Response within 2 hours.",
  alternates: { canonical: "https://bugrifix.com/contact" },
  openGraph: {
    title: "Contact Bugrifix Technologies",
    description:
      "Book a free consultation   secure MVP, Shopify, DevSecOps, or bug fixing. We respond within 2 hours.",
    url: "https://bugrifix.com/contact",
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
