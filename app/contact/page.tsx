"use client";

import { PageHero } from "@/components/shared/page-hero";
import { FooterSection } from "@/components/layout/sections/footer";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Building2, Mail, MessageSquare, Phone, Shield } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";

const formSchema = z.object({
  firstName: z.string().min(2, "Please enter your first name").max(100),
  lastName: z.string().min(2, "Please enter your last name").max(100),
  email: z.string().email("Please enter a valid email"),
  company: z.string().optional(),
  message: z.string().min(10, "Please provide at least a brief message").max(2000),
});

type FormValues = z.infer<typeof formSchema>;

export default function ContactPage() {
  const [submitStatus, setSubmitStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      company: "",
      message: "",
    },
  });

  async function onSubmit(values: FormValues) {
    setSubmitStatus("submitting");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      if (!response.ok) {
        setSubmitStatus("error");
        return;
      }

      setSubmitStatus("success");
      form.reset();
    } catch (error) {
      setSubmitStatus("error");
    }
  }

  return (
    <>
      <PageHero
        title="Secure Your Product Today"
        description="Get in touch for a no-obligation consultation. Tell us about your project and we’ll respond with a clear path forward."
        badge="Contact"
      />
      <main className="container py-16 md:py-24">
        <div className="mx-auto max-w-5xl">
          <div className="grid gap-10 lg:grid-cols-5">
            <div className="lg:col-span-2">
              <div className="space-y-6">
                <div>
                  <h2 className="font-heading text-xl font-bold text-foreground">Contact Bugrifix</h2>
                  <p className="mt-2 text-muted-foreground">
                    Whether you need a secure MVP, a Shopify store, DevSecOps implementation, or expert bug fixing we’re here to help. Fill out the form and we’ll get back to you shortly.
                  </p>
                </div>
                <div className="space-y-4">
                  <div className="flex gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-primary">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Email</p>
                      <a href="mailto:contact@bugrifix.com" className="text-sm text-muted-foreground hover:text-primary">
                        contact@bugrifix.com
                      </a>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-primary">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Mobile</p>
                      <a href="tel:+91927461004" className="text-sm text-muted-foreground hover:text-primary">
                        +91 9274 61004
                      </a>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-primary">
                      <Building2 className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Company</p>
                      <p className="text-sm text-muted-foreground">Bugrifix Technologies</p>
                    </div>
                  </div>
                </div>
                <div className="rounded-2xl border border-border bg-card/50 p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                    What happens next
                  </p>
                  <div className="mt-4 space-y-3">
                    {[
                      "We review your request and confirm scope.",
                      "A product lead shares a plan and timeline.",
                      "You get a clear next-step proposal.",
                    ].map((step, index) => (
                      <div key={step} className="flex gap-3 text-sm text-muted-foreground">
                        <span className="mt-0.5 flex h-6 w-6 items-center justify-center rounded-full border border-border bg-background text-xs font-semibold text-foreground">
                          {index + 1}
                        </span>
                        <span>{step}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-2 rounded-lg border border-primary/20 bg-primary/5 p-4">
                  <Shield className="h-5 w-5 shrink-0 text-primary" />
                  <p className="text-sm text-muted-foreground">
                    All inquiries are treated confidentially. We never share your information with third parties.
                  </p>
                </div>
              </div>
            </div>
            <Card className="lg:col-span-3 border-border bg-card">
              <CardHeader>
                <CardTitle className="font-heading flex items-center gap-2">
                  <MessageSquare className="h-5 w-5 text-primary" />
                  Send a Message
                </CardTitle>
                <CardDescription>
                  Tell us about your project, timeline, and what you’re looking for. We’ll respond within 1–2 business days.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <FormField
                        control={form.control}
                        name="firstName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>First name</FormLabel>
                            <FormControl>
                              <Input placeholder="Jane" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="lastName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Last name</FormLabel>
                            <FormControl>
                              <Input placeholder="Doe" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email</FormLabel>
                          <FormControl>
                            <Input type="email" placeholder="jane@company.com" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="company"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Company (optional)</FormLabel>
                          <FormControl>
                            <Input placeholder="Acme Inc." {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Message</FormLabel>
                          <FormControl>
                            <Textarea
                              rows={5}
                              placeholder="Describe your project, timeline, and what you need..."
                              className="resize-none"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    {submitStatus === "success" && (
                      <div className="rounded-lg border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-primary">
                        Message sent successfully. We will get back to you shortly.
                      </div>
                    )}
                    {submitStatus === "error" && (
                      <p className="text-sm text-destructive">Something went wrong. Please try again.</p>
                    )}
                    <Button type="submit" size="lg" className="w-full sm:w-auto" disabled={submitStatus === "submitting"}>
                      {submitStatus === "submitting" ? (
                        <span className="inline-flex items-center">
                          <span className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-primary/30 border-t-primary" />
                          Sending...
                        </span>
                      ) : (
                        "Send message"
                      )}
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      <FooterSection />
    </>
  );
}
