import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Careers   Join the Bugrifix Engineering Team",
  description:
    "Join Bugrifix Technologies   a security-first engineering team hiring Security Engineers, DevSecOps Engineers, Full Stack Developers, and UI/UX Designers. Remote-friendly, India-based.",
  alternates: { canonical: "https://bugrifix.com/careers" },
  openGraph: {
    title: "Careers | Bugrifix Technologies",
    description:
      "Security Engineers, DevSecOps, Full Stack, and UI/UX roles. Remote-friendly, security-first culture.",
    url: "https://bugrifix.com/careers",
  },
};

export default function CareersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
