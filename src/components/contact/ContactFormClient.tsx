"use client";

import { useState } from "react";
import { Send, CheckCircle2 } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { MetallicButton } from "@/components/ui/button-metallic";
import { GlowCard } from "@/components/ui/spotlight-card";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
  website: string; // honeypot
}

export function ContactFormClient() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    subject: "",
    message: "",
    website: "",
  });
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    // Honeypot bot guard
    if (form.website.trim().length > 0) {
      setSubmitted(true);
      return;
    }

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError("Please fill in your name, email address, and message.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(form.email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    const subject = encodeURIComponent(
      form.subject.trim() || `Portfolio Inquiry from ${form.name.trim()}`
    );
    const body = encodeURIComponent(
      `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`
    );

    setSubmitted(true);
    window.location.href = `mailto:${SITE_CONFIG.email}?subject=${subject}&body=${body}`;
  };

  return (
    <GlowCard customSize className="chromium-panel p-6 sm:p-8">
      <form
        onSubmit={handleSubmit}
        noValidate
        className="space-y-5"
        aria-label="Contact inquiry form"
      >
      <div className="border-b border-gunmetal/60 pb-4">
        <p className="font-mono text-[11px] tracking-[0.22em] text-titanium uppercase">
          Direct Dispatch
        </p>
        <h2 className="mt-1 font-display text-2xl font-semibold text-platinum">
          Send a Message
        </h2>
      </div>

      {/* Honeypot field hidden from assistive tech & visual layout */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) => setForm((f) => ({ ...f, website: e.target.value }))}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block font-mono text-[11px] tracking-[0.18em] text-silver uppercase"
          >
            Your Name *
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            maxLength={120}
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            placeholder="Alex Morgan"
            className="mt-2 w-full border border-gunmetal bg-obsidian px-3.5 py-2.5 text-sm text-platinum placeholder:text-titanium/60 focus:border-silver focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block font-mono text-[11px] tracking-[0.18em] text-silver uppercase"
          >
            Email Address *
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            maxLength={160}
            value={form.email}
            onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
            placeholder="alex@company.com"
            className="mt-2 w-full border border-gunmetal bg-obsidian px-3.5 py-2.5 text-sm text-platinum placeholder:text-titanium/60 focus:border-silver focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-subject"
          className="block font-mono text-[11px] tracking-[0.18em] text-silver uppercase"
        >
          Subject
        </label>
        <input
          id="contact-subject"
          name="subject"
          type="text"
          maxLength={180}
          value={form.subject}
          onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))}
          placeholder="AI Engineering Role / Freelance System / Collaboration"
          className="mt-2 w-full border border-gunmetal bg-obsidian px-3.5 py-2.5 text-sm text-platinum placeholder:text-titanium/60 focus:border-silver focus:outline-none"
        />
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block font-mono text-[11px] tracking-[0.18em] text-silver uppercase"
        >
          Message *
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          required
          maxLength={2500}
          value={form.message}
          onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
          placeholder="Share context about the role, project, or collaboration..."
          className="mt-2 w-full border border-gunmetal bg-obsidian px-3.5 py-2.5 text-sm text-platinum placeholder:text-titanium/60 focus:border-silver focus:outline-none"
        />
      </div>

      {error && (
        <p role="alert" className="border border-silver/40 bg-graphite px-3.5 py-2 text-xs text-platinum">
          {error}
        </p>
      )}

      {submitted && (
        <div
          role="status"
          className="flex items-start gap-2.5 border border-silver/40 bg-graphite/70 px-3.5 py-3 text-xs text-silver"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-platinum" aria-hidden="true" />
          <span>
            Your default mail client has been prepared to send to{" "}
            <strong className="text-platinum">{SITE_CONFIG.email}</strong>. If it
            did not open, copy the email address directly from the channels panel.
          </span>
        </div>
      )}

      <MetallicButton
        type="submit"
        size="lg"
        className="font-mono text-xs tracking-[0.2em] uppercase"
      >
        Compose Email Dispatch
        <Send className="h-3.5 w-3.5" aria-hidden="true" />
      </MetallicButton>
      </form>
    </GlowCard>
  );
}
