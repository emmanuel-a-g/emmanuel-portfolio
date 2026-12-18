"use client";

import { useEffect, useState } from "react";
import type React from "react";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { Pane } from "@/components/pane";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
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
    <Pane
      id="contact"
      index="06"
      title="Contact"
      meta="nodemailer"
      className="lg:col-span-2"
      bodyClassName="grid gap-8 p-4 sm:p-5 lg:grid-cols-2"
    >
      <div>
        <p className="text-muted-foreground text-sm leading-relaxed sm:text-base">
          I&apos;m always interested in new opportunities and collaborations.
          Whether you have a project in mind or just want to say hello, feel
          free to reach out!
        </p>
        <h3 className="mt-6 text-2xl font-semibold tracking-tight">
          Let&apos;s Connect
        </h3>
        <p className="text-muted-foreground mt-3 text-sm leading-relaxed">
          I&apos;m currently open to new opportunities and interesting projects.
          If you have a question or just want to say hi, I&apos;ll do my best to
          get back to you!
        </p>
        <ul className="mt-5 space-y-2">
          <li>
            <a
              href={`mailto:${LINKS.email}`}
              className="border-border hover:border-display focus-visible:ring-ring flex min-h-11 items-center gap-3 border px-3 py-3 focus-visible:ring-2 focus-visible:outline-none"
            >
              <Mail
                className="text-display size-4 shrink-0"
                aria-hidden="true"
              />
              <span className="min-w-0">
                <span className="block text-sm font-medium">Email</span>
                <span className="text-muted-foreground block text-sm break-all">
                  {LINKS.email}
                </span>
              </span>
            </a>
          </li>
          <li className="border-border flex min-h-11 items-center gap-3 border px-3 py-3">
            <MapPin
              className="text-display size-4 shrink-0"
              aria-hidden="true"
            />
            <span>
              <span className="block text-sm font-medium">Location</span>
              <span className="text-muted-foreground block text-sm">
                Available for remote work
              </span>
            </span>
          </li>
          <li className="border-border flex min-h-11 items-center gap-3 border px-3 py-3">
            <Phone
              className="text-display size-4 shrink-0"
              aria-hidden="true"
            />
            <span>
              <span className="block text-sm font-medium">Response Time</span>
              <span className="text-muted-foreground block text-sm">
                Usually within 24 hours
              </span>
            </span>
          </li>
        </ul>
      </div>
      <div className="bg-background border-border border p-4 sm:p-5">
        <h3 className="text-lg font-semibold">Send a Message</h3>
        <p className="text-muted-foreground mt-1 text-sm">
          Fill out the form below and I&apos;ll get back to you as soon as
          possible.
        </p>
        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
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
            className="h-12 w-full rounded-md"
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
              "rounded-md border px-3 py-2 text-sm",
              status === "success" && "border-border bg-pane",
              status === "error" && "border-display",
              !status && "sr-only"
            )}
          >
            {statusMessage}
          </p>
        </form>
      </div>
    </Pane>
  );
}
