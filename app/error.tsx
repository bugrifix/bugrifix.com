"use client";

import { Button } from "@/components/ui/button";
import { AlertTriangle, RefreshCcw } from "lucide-react";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-[80vh] flex-col items-center justify-center px-4 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-full border border-destructive/30 bg-destructive/10 text-destructive">
        <AlertTriangle className="h-7 w-7" aria-hidden />
      </div>
      <h1 className="mt-6 font-heading text-2xl font-bold text-foreground">
        Something went wrong
      </h1>
      <p className="mt-3 max-w-md text-sm leading-6 text-muted-foreground">
        The page could not load correctly. Try refreshing this view, or return to the homepage.
      </p>
      <Button onClick={reset} className="mt-8 gap-2">
        <RefreshCcw className="h-4 w-4" aria-hidden />
        Try Again
      </Button>
    </div>
  );
}
