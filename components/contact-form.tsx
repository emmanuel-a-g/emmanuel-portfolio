"use client";

import { useEffect, useState } from "react";
import type React from "react";
import { Send } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

const initialForm = { name: "", email: "", subject: "", message: "" };

export function ContactForm() {
  const [formData, setFormData] = useState(initialForm);
  const [status, setStatus] = useState<"success" | "error" | null>(null);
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
    <form onSubmit={handleSubmit} className="space-y-3">
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="space-y-1 text-sm font-medium">
          Name <span className="sr-only">required</span>
          <Input
            name="name"
            autoComplete="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Your name"
            required
          />
        </label>
        <label className="space-y-1 text-sm font-medium">
          Email <span className="sr-only">required</span>
          <Input
            name="email"
            type="email"
            autoComplete="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="your.email@example.com"
            required
          />
        </label>
      </div>
      <label className="block space-y-1 text-sm font-medium">
        Subject <span className="sr-only">required</span>
        <Input
          name="subject"
          value={formData.subject}
          onChange={handleChange}
          placeholder="What's this about?"
          required
        />
      </label>
      <label className="block space-y-1 text-sm font-medium">
        Message <span className="sr-only">required</span>
        <Textarea
          name="message"
          value={formData.message}
          onChange={handleChange}
          placeholder="Tell me about your project or just say hello!"
          rows={4}
          required
        />
      </label>
      <button
        type="submit"
        disabled={isSubmitting}
        aria-busy={isSubmitting}
        className="pill bg-primary text-primary-foreground focus-visible:ring-ring inline-flex h-11 w-full items-center justify-center gap-2 text-sm font-semibold hover:bg-[var(--primary-hover)] focus-visible:ring-2 focus-visible:outline-none disabled:opacity-60"
      >
        <Send className="size-4" aria-hidden="true" />
        {isSubmitting ? "Sending..." : "Send Message"}
      </button>
      <p
        role="status"
        aria-live="polite"
        className={cn(
          "rounded-xl px-3 py-2 text-sm",
          status === "success" && "bg-surface",
          status === "error" && "text-display",
          !status && "sr-only"
        )}
      >
        {statusMessage}
      </p>
    </form>
  );
}
