"use client";

import { useEffect, useState } from "react";
import type React from "react";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { SectionHeading } from "@/components/section-heading";
import { LINKS } from "@/lib/constants";
import { cn } from "@/lib/utils";

type FormStatus = "success" | "error" | null;

const initialForm = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

export function ContactSection() {
  const [formData, setFormData] = useState(initialForm);
  const [status, setStatus] = useState<FormStatus>(null);
  const [statusMessage, setStatusMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!status) return;
    const timeout = window.setTimeout(() => {
      setStatus(null);
      setStatusMessage("");
    }, 6000);
    return () => window.clearTimeout(timeout);
  }, [status, statusMessage]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setStatus(null);
    setStatusMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = (await response.json()) as {
        message?: string;
        error?: string;
      };

      if (!response.ok) {
        throw new Error(data.error || data.message || "Something went wrong");
      }

      setStatus("success");
      setStatusMessage("Your message was sent successfully!");
      setFormData(initialForm);
    } catch (error: unknown) {
      setStatus("error");
      setStatusMessage(
        error instanceof Error
          ? error.message
          : "An error occurred. Please try again later."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((previous) => ({
      ...previous,
      [event.target.name]: event.target.value,
    }));
  };

  return (
    <section id="contact" className="border-border border-t py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="reveal">
          <SectionHeading
            index="03"
            title="Get In Touch"
            description="I'm always interested in new opportunities and collaborations. Whether you have a project in mind or just want to say hello, feel free to reach out!"
          />
        </div>

        <div className="reveal mt-12 grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
          <div>
            <h3 className="font-display text-3xl tracking-tight">
              Let&apos;s Connect
            </h3>
            <p className="text-muted-foreground mt-4 leading-relaxed">
              I&apos;m currently open to new opportunities and interesting
              projects. If you have a question or just want to say hi, I&apos;ll
              do my best to get back to you!
            </p>

            <ul className="mt-8 space-y-3">
              <li>
                <a
                  href={`mailto:${LINKS.email}`}
                  className="group border-border bg-card/70 hover:border-copper/40 focus-visible:ring-ring flex items-center gap-4 rounded-2xl border p-4 transition-colors focus-visible:ring-2 focus-visible:outline-none"
                >
                  <span className="bg-copper/10 text-copper grid size-11 shrink-0 place-items-center rounded-full">
                    <Mail className="size-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-medium">Email</span>
                    <span className="text-muted-foreground block text-sm break-all">
                      {LINKS.email}
                    </span>
                  </span>
                </a>
              </li>
              <li className="border-border bg-card/70 flex items-center gap-4 rounded-2xl border p-4">
                <span className="bg-copper/10 text-copper grid size-11 shrink-0 place-items-center rounded-full">
                  <MapPin className="size-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-sm font-medium">Location</span>
                  <span className="text-muted-foreground block text-sm">
                    Available for remote work
                  </span>
                </span>
              </li>
              <li className="border-border bg-card/70 flex items-center gap-4 rounded-2xl border p-4">
                <span className="bg-copper/10 text-copper grid size-11 shrink-0 place-items-center rounded-full">
                  <Phone className="size-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-sm font-medium">
                    Response Time
                  </span>
                  <span className="text-muted-foreground block text-sm">
                    Usually within 24 hours
                  </span>
                </span>
              </li>
            </ul>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                className="border-border hover:border-copper/40 focus-visible:ring-ring inline-flex h-10 items-center rounded-full border px-4 text-sm focus-visible:ring-2 focus-visible:outline-none"
              >
                GitHub
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              <a
                href={LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="border-border hover:border-copper/40 focus-visible:ring-ring inline-flex h-10 items-center rounded-full border px-4 text-sm focus-visible:ring-2 focus-visible:outline-none"
              >
                LinkedIn
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </div>

          <div className="border-border bg-card relative overflow-hidden rounded-3xl border p-6 sm:p-8">
            <div
              aria-hidden="true"
              className="via-copper absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent to-transparent"
            />
            <h3 className="text-xl font-medium tracking-tight">
              Send a Message
            </h3>
            <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
              Fill out the form below and I&apos;ll get back to you as soon as
              possible.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium">
                    Name <span aria-hidden="true">*</span>
                    <span className="sr-only"> required</span>
                  </label>
                  <Input
                    id="name"
                    name="name"
                    autoComplete="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium">
                    Email <span aria-hidden="true">*</span>
                    <span className="sr-only"> required</span>
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your.email@example.com"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="subject" className="text-sm font-medium">
                  Subject <span aria-hidden="true">*</span>
                  <span className="sr-only"> required</span>
                </label>
                <Input
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="What's this about?"
                  required
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium">
                  Message <span aria-hidden="true">*</span>
                  <span className="sr-only"> required</span>
                </label>
                <Textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project or just say hello!"
                  rows={5}
                  required
                />
              </div>

              <Button
                type="submit"
                className="h-12 w-full"
                size="lg"
                disabled={isSubmitting}
                aria-busy={isSubmitting}
              >
                <Send className="size-4" aria-hidden="true" />
                {isSubmitting ? "Sending..." : "Send Message"}
              </Button>

              <p
                role="status"
                aria-live="polite"
                className={cn(
                  "rounded-xl border px-4 py-3 text-center text-sm",
                  status === "success" &&
                    "border-emerald-600/30 bg-emerald-500/10 text-emerald-800 dark:text-emerald-200",
                  status === "error" &&
                    "border-red-600/30 bg-red-500/10 text-red-800 dark:text-red-200",
                  !status && "sr-only"
                )}
              >
                {statusMessage}
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
