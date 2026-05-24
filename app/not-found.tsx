import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Shield } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-[80vh] flex-col items-center justify-center px-4">
      <Shield className="h-16 w-16 text-primary" aria-hidden />
      <h1 className="mt-6 font-heading text-2xl font-bold text-foreground">Page not found</h1>
      <p className="mt-2 text-center text-muted-foreground">
        The page you’re looking for doesn’t exist or has been moved.
      </p>
      <Button asChild className="mt-8">
        <Link href="/">Back to home</Link>
      </Button>
    </div>
  );
}
