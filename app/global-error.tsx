"use client";

import "./globals.css";
import { Button } from "@/components/ui/button";
import { AlertTriangle, Home } from "lucide-react";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-background text-foreground antialiased">
        <main className="flex min-h-screen flex-col items-center justify-center px-4 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full border border-destructive/30 bg-destructive/10 text-destructive">
            <AlertTriangle className="h-7 w-7" aria-hidden />
          </div>
          <h1 className="mt-6 font-heading text-2xl font-bold">
            Something went wrong
          </h1>
          <p className="mt-3 max-w-md text-sm leading-6 text-muted-foreground">
            The site hit an unexpected error. Try again, or go back to the
            homepage.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button onClick={reset}>Try Again</Button>
            <Button asChild variant="outline">
              <a href="/">
                <Home className="mr-2 h-4 w-4" aria-hidden />
                Home
              </a>
            </Button>
          </div>
        </main>
      </body>
    </html>
  );
}
