import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import {
  ArrowRight,
  Code2,
  Mail,
  Phone,
  Rocket,
  ShieldCheck,
  ShoppingCart,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import { SITE, FOOTER_LINKS } from "@/lib/constants";

const footerHighlights = [
  { label: "Websites", Icon: Code2 },
  { label: "Ecommerce", Icon: ShoppingCart },
  { label: "Secure MVPs", Icon: Rocket },
  { label: "DevSecOps", Icon: ShieldCheck },
];

export const FooterSection = () => {
  return (
    <footer id="footer" className="border-t border-border bg-background">
      <div className="container pb-8 pt-16 sm:pb-10 sm:pt-20">
        <div className="footer-animated-border rounded-lg p-6 sm:p-8 lg:p-10">
          <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:gap-12">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/35 bg-primary/10 px-3 py-1 text-sm font-medium text-primary dark:text-white">
                <Sparkles className="h-4 w-4" aria-hidden />
                Ready when your idea is
              </div>
              <h2 className="mt-5 max-w-2xl font-heading text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                Have a website, store, platform, or MVP in mind?
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">
                Share the goal. We will help shape the strategy, build the
                experience, and keep the technology secure from the first click.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
              <Button asChild size="lg" className="group w-full sm:w-auto">
                <Link href="/book-meeting">
                  Book Meeting
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="w-full sm:w-auto"
              >
                <Link href="/case-studies">View Work</Link>
              </Button>
            </div>
          </div>
          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {footerHighlights.map(({ label, Icon }) => (
              <div
                key={label}
                className="flex min-h-12 items-center gap-3 rounded-md border border-border/70 bg-card/60 px-4 py-3 text-sm text-muted-foreground"
              >
                <Icon className="h-4 w-4 text-primary" aria-hidden />
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 grid gap-y-10 md:grid-cols-2 md:gap-x-10 lg:grid-cols-[1.2fr_0.8fr_1fr_0.9fr] lg:gap-x-12">
          <div>
            <Link
              href="/"
              className="inline-flex items-center transition-opacity duration-150 hover:opacity-90"
            >
              <Image
                src="/images/logos/logo_bugrifix_border.png"
                alt={SITE.name}
                width={200}
                height={50}
                className="h-12 w-auto"
              />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-6 text-muted-foreground">
              Digital experiences for ambitious teams: websites, ecommerce,
              secure MVPs, DevSecOps, and scalable product engineering.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-foreground">Company</h3>
            <ul className="mt-5 flex flex-col gap-3">
              {FOOTER_LINKS.company.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-foreground">Services</h3>
            <ul className="mt-5 flex flex-col gap-3">
              {FOOTER_LINKS.services.slice(0, 5).map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-foreground">Contact</h3>
            <div className="mt-5 flex flex-col gap-3">
              <a
                href="tel:+919274561004"
                className="group flex items-center gap-3 rounded-xl border border-border/50 bg-card/40 px-4 py-3 transition-all duration-200 hover:border-primary/40 hover:bg-card/70"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 transition-colors duration-200 group-hover:bg-primary/20">
                  <Phone className="h-3.5 w-3.5 text-primary" aria-hidden />
                </span>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-muted-foreground/60">
                    Phone
                  </p>
                  <p className="text-sm font-medium text-foreground">
                    +91 92745 61004
                  </p>
                </div>
              </a>
              <a
                href="mailto:hr@bugrifix.com"
                className="group flex items-center gap-3 rounded-xl border border-border/50 bg-card/40 px-4 py-3 transition-all duration-200 hover:border-primary/40 hover:bg-card/70"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 transition-colors duration-200 group-hover:bg-primary/20">
                  <Mail className="h-3.5 w-3.5 text-primary" aria-hidden />
                </span>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-muted-foreground/60">
                    Email
                  </p>
                  <p className="text-sm font-medium text-foreground">
                    hr@bugrifix.com
                  </p>
                </div>
              </a>
            </div>
          </div>
        </div>

        <Separator className="mb-6 mt-12" />

        <div className="flex min-h-6 items-center justify-center text-center">
          <p className="text-sm leading-6 text-muted-foreground">
            &copy; {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
