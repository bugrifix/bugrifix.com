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
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Briefcase, MapPin, Clock } from "lucide-react";

const positions = [
  {
    title: "Security Engineer",
    location: "Remote / India",
    type: "Full-time",
  },
  {
    title: "DevSecOps Engineer",
    location: "Remote / India",
    type: "Full-time",
  },
  {
    title: "Full Stack Engineer",
    location: "Remote / India",
    type: "Full-time",
  },
  {
    title: "QA Automation Engineer",
    location: "Remote / India",
    type: "Full-time",
  },
  {
    title: "Frontend Developer",
    location: "Remote / India",
    type: "Full-time",
  },
  {
    title: "Backend Developer",
    location: "Remote / India",
    type: "Full-time",
  },
  {
    title: "UI/UX Designer",
    location: "Remote / India",
    type: "Full-time",
  },
  {
    title: "Android Developer",
    location: "Remote / India",
    type: "Full-time",
  },
];

const formSchema = z.object({
  name: z.string().min(2, "Please enter your full name").max(120),
  email: z.string().email("Please enter a valid email"),
  phone: z.string().min(7, "Please enter a valid phone number").max(20),
  role: z.string().min(2, "Please select a position").max(120),
  experience: z.string().min(1, "Please select your experience"),
  message: z.string().max(2000).optional(),
});

type FormValues = z.infer<typeof formSchema>;

export default function CareersPage() {
  const [showForm, setShowForm] = useState(false);
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [resumeError, setResumeError] = useState<string | null>(null);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const formRef = useRef<HTMLDivElement | null>(null);
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      role: "",
      experience: "",
      message: "",
    },
  });

  async function onSubmit(values: FormValues) {
    if (!resumeFile) {
      setResumeError("Please upload your resume.");
      return;
    }

    setResumeError(null);
    setSubmitStatus("submitting");

    const payload = new FormData();
    payload.append("name", values.name);
    payload.append("email", values.email);
    payload.append("phone", values.phone);
    payload.append("role", values.role);
    payload.append("experience", values.experience);
    payload.append("message", values.message ?? "");
    payload.append("resume", resumeFile);

    try {
      const response = await fetch("/api/careers", {
        method: "POST",
        body: payload,
      });

      if (!response.ok) {
        setSubmitStatus("error");
        return;
      }

      setSubmitStatus("success");
      form.reset();
      setResumeFile(null);
    } catch (error) {
      setSubmitStatus("error");
    }
  }

  const handleApply = (title: string) => {
    setShowForm(true);
    form.setValue("role", title, { shouldValidate: true });
    requestAnimationFrame(() => {
      formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  return (
    <>
      <PageHero
        title="Careers at Bugrifix"
        description="Join a security-first team solving real-world engineering and cybersecurity challenges."
        badge="Careers"
      />
      <main className="container py-16 md:py-24">
        <div className="mx-auto max-w-5xl space-y-12">
          <section className="rounded-2xl border border-border bg-card/50 p-6 md:p-8">
            <p className="section-kicker text-sm">Why Bugrifix</p>
            <h2 className="mt-2 font-heading text-2xl font-bold text-foreground">
              Build secure software with a team that cares about quality.
            </h2>
            <p className="mt-3 text-sm text-muted-foreground">
              We are a security-first engineering group solving real-world product and infrastructure
              challenges. If you love clean architecture, reliable delivery, and measurable impact, you
              will fit in.
            </p>
            <div className="mt-4 flex flex-wrap gap-2 text-xs text-muted-foreground">
              <span className="rounded-full border border-border bg-background px-3 py-1">Remote-friendly</span>
              <span className="rounded-full border border-border bg-background px-3 py-1">Security-first culture</span>
              <span className="rounded-full border border-border bg-background px-3 py-1">Continuous learning</span>
            </div>
          </section>

          <section className="grid gap-6 md:grid-cols-2">
            {positions.map((role) => (
              <Card key={role.title} className="border-border bg-card">
                <CardHeader>
                  <CardTitle className="text-xl">{role.title}</CardTitle>
                  <CardDescription className="flex flex-wrap gap-4 text-sm">
                    <span className="inline-flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-primary" />
                      {role.location}
                    </span>
                    <span className="inline-flex items-center gap-2">
                      <Clock className="h-4 w-4 text-primary" />
                      {role.type}
                    </span>
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button
                    size="sm"
                    className="rounded-xl"
                    onClick={() => handleApply(role.title)}
                  >
                    Apply now
                  </Button>
                </CardContent>
              </Card>
            ))}
          </section>

          {showForm && (
            <section id="apply" ref={formRef} className="grid gap-8 lg:grid-cols-[1.1fr_1.4fr]">
              <div className="self-start rounded-2xl border border-border bg-card/50 p-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/15 text-primary">
                    <Briefcase className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground">How to apply</p>
                    <h2 className="font-heading text-xl font-bold text-foreground">Share your details</h2>
                  </div>
                </div>
                <p className="mt-4 text-sm text-muted-foreground">
                  Fill out the form, upload your resume, and share your best work so we can review it quickly.
                </p>
                <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                  <li>Share your GitHub, portfolio, or case studies.</li>
                  <li>Include a couple of projects you are proud of.</li>
                  <li>Highlight the role and experience level you want.</li>
                </ul>
              </div>

              <Card className="border-border bg-card">
                <CardHeader>
                  <CardTitle className="font-heading text-xl">Apply now</CardTitle>
                  <CardDescription>We will review your application and respond soon.</CardDescription>
                </CardHeader>
                <CardContent>
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Full name</FormLabel>
                            <FormControl>
                              <Input placeholder="Your name" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <div className="grid gap-4 sm:grid-cols-2">
                        <FormField
                          control={form.control}
                          name="email"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Email</FormLabel>
                              <FormControl>
                                <Input type="email" placeholder="you@email.com" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="phone"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Mobile</FormLabel>
                              <FormControl>
                                <Input placeholder="+91 9XXXXXXXXX" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                      <FormItem>
                        <FormLabel>Upload resume</FormLabel>
                        <FormControl>
                          <Input
                            type="file"
                            accept=".pdf,.doc,.docx"
                            onChange={(event) => {
                              const file = event.target.files?.[0] ?? null;
                              setResumeFile(file);
                              setResumeError(null);
                            }}
                          />
                        </FormControl>
                        {resumeError && <p className="text-sm text-destructive">{resumeError}</p>}
                      </FormItem>
                      <FormField
                        control={form.control}
                        name="role"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Position</FormLabel>
                            <Select onValueChange={field.onChange} value={field.value}>
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select a position" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {positions.map((pos) => (
                                  <SelectItem key={pos.title} value={pos.title}>
                                    {pos.title}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="experience"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Experience</FormLabel>
                            <Select onValueChange={field.onChange} value={field.value}>
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select experience" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {["0-1 years", "2-4 years", "5-7 years", "8+ years"].map((exp) => (
                                  <SelectItem key={exp} value={exp}>
                                    {exp}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="message"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Message (optional)</FormLabel>
                            <FormControl>
                              <Textarea
                                rows={5}
                                placeholder="Optional: share your experience, links, and notes."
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
                          Application sent successfully. We will review it and get back to you shortly.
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
                          "Submit application"
                        )}
                      </Button>
                    </form>
                  </Form>
                </CardContent>
              </Card>
            </section>
          )}
        </div>
      </main>
      <FooterSection />
    </>
  );
}
