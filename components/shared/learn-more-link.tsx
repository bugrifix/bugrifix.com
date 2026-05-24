"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface LearnMoreLinkProps {
  href: string;
  children?: React.ReactNode;
  className?: string;
}

export function LearnMoreLink({ href, children = "Learn more", className }: LearnMoreLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group relative inline-flex w-fit max-w-full items-center justify-center gap-2 rounded-full border border-border/80 bg-transparent px-4 py-2.5 text-sm font-semibold text-foreground",
        "transition-all duration-300 ease-out",
        "hover:border-primary hover:shadow-[0_0_0_1px_hsl(var(--primary))]",
        "active:scale-[0.98]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        className
      )}
    >
      <span className="relative z-10">{children}</span>
      <ArrowRight className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
    </Link>
  );
}
