"use client";

import Image from "next/image";
import { Menu, ChevronDown } from "lucide-react";
import React from "react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
  SheetTrigger,
} from "../ui/sheet";
import { Separator } from "../ui/separator";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "../ui/navigation-menu";
import { Button } from "../ui/button";
import Link from "next/link";
import { ToggleTheme } from "./toogle-theme";
import { SITE, SERVICES } from "@/lib/constants";

export const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  return (
    <header className="fixed top-0 z-50 w-full px-4 pt-4 md:px-6 md:pt-5">
      <div className="container">
        <nav className="flex h-14 items-center justify-between rounded-2xl border border-border/70 bg-background/72 px-4 shadow-[0_18px_60px_-36px_hsl(var(--primary)/0.8)] backdrop-blur-2xl md:h-16 md:px-6">
          <Link
            href="/"
            className="flex items-center transition-opacity duration-150 hover:opacity-90"
            prefetch
          >
            <Image
              src="/images/logos/logo_bugrifix.png"
              alt={SITE.name}
              width={160}
              height={40}
              className="h-8 w-auto brightness-125 contrast-125 md:h-9"
              priority
            />
          </Link>

          {/* Mobile */}
          <div className="flex items-center gap-2 lg:hidden">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="rounded-xl"
                  aria-label="Open menu"
                >
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent
                side="right"
                className="flex h-full flex-col justify-between rounded-l-3xl border-border bg-card/95 shadow-xl backdrop-blur-xl"
              >
                <div>
                  <SheetHeader className="mb-6">
                    <SheetTitle className="flex items-center">
                      <Image
                        src="/images/logos/logo_bugrifix.png"
                        alt={SITE.name}
                        width={160}
                        height={40}
                        className="h-8 w-auto brightness-125 contrast-125"
                      />
                    </SheetTitle>
                  </SheetHeader>
                  <nav className="flex max-h-[calc(100vh-220px)] flex-col gap-0.5 overflow-y-auto pr-1">
                    <Link
                      href="/"
                      onClick={() => setIsOpen(false)}
                      prefetch
                      className="rounded-xl px-4 py-2.5 text-base font-medium transition-colors duration-150 hover:bg-muted"
                    >
                      Home
                    </Link>
                    <Link
                      href="/about"
                      onClick={() => setIsOpen(false)}
                      className="rounded-xl px-4 py-2.5 text-base font-medium transition-colors duration-150 hover:bg-muted"
                    >
                      About
                    </Link>
                    <Link
                      href="/careers"
                      onClick={() => setIsOpen(false)}
                      className="rounded-xl px-4 py-2.5 text-base font-medium transition-colors duration-150 hover:bg-muted"
                    >
                      Careers
                    </Link>
                    <div className="px-4 py-2 text-sm font-semibold text-muted-foreground">
                      Services
                    </div>
                    {SERVICES.map((s) => (
                      <Link
                        key={s.slug}
                        href={s.href}
                        onClick={() => setIsOpen(false)}
                        className="rounded-xl px-6 py-2.5 text-sm text-muted-foreground transition-colors duration-150 hover:bg-muted hover:text-foreground"
                      >
                        {s.title}
                      </Link>
                    ))}
                    <Link
                      href="/case-studies"
                      onClick={() => setIsOpen(false)}
                      className="rounded-xl px-4 py-2.5 text-base font-medium transition-colors duration-150 hover:bg-muted"
                    >
                      Case Studies
                    </Link>
                    <Link
                      href="/blog"
                      onClick={() => setIsOpen(false)}
                      className="rounded-xl px-4 py-2.5 text-base font-medium transition-colors duration-150 hover:bg-muted"
                    >
                      Blog
                    </Link>
                    <Link
                      href="/contact"
                      onClick={() => setIsOpen(false)}
                      className="rounded-xl px-4 py-2.5 text-base font-medium transition-colors duration-150 hover:bg-muted"
                    >
                      Contact
                    </Link>
                  </nav>
                </div>
                <SheetFooter className="flex flex-col gap-3">
                  <Separator className="w-full" />
                  <ToggleTheme />
                </SheetFooter>
              </SheetContent>
            </Sheet>
          </div>

          {/* Desktop */}
          <NavigationMenu className="hidden lg:flex">
            <NavigationMenuList className="gap-1">
              <NavigationMenuItem>
                <Link href="/" legacyBehavior passHref>
                  <NavigationMenuLink className="rounded-xl px-3.5 py-2 text-sm font-medium text-muted-foreground transition-colors duration-150 hover:bg-muted/80 hover:text-foreground">
                    Home
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <Link href="/about" legacyBehavior passHref>
                  <NavigationMenuLink className="rounded-xl px-3.5 py-2 text-sm font-medium text-muted-foreground transition-colors duration-150 hover:bg-muted/80 hover:text-foreground">
                    About
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <Link href="/careers" legacyBehavior passHref>
                  <NavigationMenuLink className="rounded-xl px-3.5 py-2 text-sm font-medium text-muted-foreground transition-colors duration-150 hover:bg-muted/80 hover:text-foreground">
                    Careers
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuTrigger className="rounded-xl px-3.5 py-2 text-sm font-medium text-muted-foreground hover:text-foreground [&>svg]:size-4">
                  Services
                  <ChevronDown className="ml-0.5 transition-transform duration-200 group-data-[state=open]:rotate-180" />
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-[420px] gap-1 rounded-2xl border border-border/80 bg-card/95 p-2 shadow-2xl backdrop-blur-xl md:w-[520px] md:grid-cols-2">
                    {SERVICES.map((s) => (
                      <li key={s.slug}>
                        <NavigationMenuLink asChild>
                          <Link
                            href={s.href}
                            className="block select-none rounded-xl p-3 leading-none no-underline outline-none transition-colors duration-150 hover:bg-muted focus:bg-muted"
                          >
                            <div className="font-medium text-foreground">
                              {s.title}
                            </div>
                            <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
                              {s.shortDesc}
                            </p>
                          </Link>
                        </NavigationMenuLink>
                      </li>
                    ))}
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <Link href="/case-studies" legacyBehavior passHref>
                  <NavigationMenuLink className="rounded-xl px-3.5 py-2 text-sm font-medium text-muted-foreground transition-colors duration-150 hover:bg-muted/80 hover:text-foreground">
                    Case Studies
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <Link href="/blog" legacyBehavior passHref>
                  <NavigationMenuLink className="rounded-xl px-3.5 py-2 text-sm font-medium text-muted-foreground transition-colors duration-150 hover:bg-muted/80 hover:text-foreground">
                    Blog
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <Link href="/contact" legacyBehavior passHref>
                  <NavigationMenuLink className="rounded-xl px-3.5 py-2 text-sm font-medium text-muted-foreground transition-colors duration-150 hover:bg-muted/80 hover:text-foreground">
                    Contact
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>

          <div className="hidden items-center gap-2 lg:flex">
            <ToggleTheme />
            <Button asChild size="sm" className="rounded-xl font-medium">
              <Link href="/contact">Get in Touch</Link>
            </Button>
          </div>
        </nav>
      </div>
    </header>
  );
};
