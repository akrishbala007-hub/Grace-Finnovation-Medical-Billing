"use client";

import { useRef, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { SITE } from "@/lib/site";

const TOPICS = [
  { value: "consultation", label: "Book a free consultation" },
  { value: "quote", label: "Get a pricing quote" },
  { value: "assessment", label: "Get a billing assessment" },
  { value: "general", label: "General question" },
];

const PRACTICE_TYPES = [
  "Behavioral health practice",
  "DME supplier",
  "Mastectomy or post-surgical boutique",
  "Compression or lymphedema supplier",
  "Medical practice",
  "Other",
];

type Status = { kind: "idle" | "sending" | "sent" | "error" | "fallback"; message?: string };

const field =
  "mt-1.5 w-full rounded-xl border border-line bg-white px-4 py-3 text-ink placeholder:text-muted/70 outline-none transition focus:border-navy-500 focus:ring-4 focus:ring-navy-500/10";

export default function ContactForm() {
  const params = useSearchParams();
  const initialTopic = TOPICS.some((t) => t.value === params.get("topic")) ? params.get("topic")! : "consultation";
  const service = params.get("service");
  const startedAt = useRef(0);
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  const markStart = () => {
    if (!startedAt.current) startedAt.current = Date.now();
  };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    setStatus({ kind: "sending" });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, startedAt: startedAt.current || Date.now() - 60_000 }),
      });
      if (res.ok) {
        // Lets GA4 count form leads (mark "generate_lead" as a key event in GA4).
        (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag?.("event", "generate_lead", { form: "contact", practice_type: data.practice });
        form.reset();
        setStatus({ kind: "sent" });
        return;
      }
      const json = await res.json().catch(() => ({}));
      if (res.status === 503 || res.status === 502) {
        // Email sending is not set up yet: open the visitor's email app with the message filled in.
        const subject = `Website inquiry: ${data.name} (${data.practice})`;
        const body = `Name: ${data.name}\nBusiness email: ${data.email}\nPhone: ${data.phone || ""}\nPractice type: ${data.practice}\nTopic: ${data.topic}\n\n${data.message}`;
        window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        setStatus({ kind: "fallback" });
        return;
      }
      setStatus({ kind: "error", message: json.error || "Your message was not sent. Please email us directly." });
    } catch {
      setStatus({ kind: "error", message: "Your message was not sent because the connection failed. Please try again or email us directly." });
    }
  }

  if (status.kind === "sent") {
    return (
      <div role="status" className="rounded-[var(--radius-panel)] border border-line bg-white p-8">
        <h2 className="text-2xl font-bold">Message sent</h2>
        <p className="mt-3 leading-relaxed">
          Thank you. Your message is with our team at {SITE.email}, and a billing specialist will reply to the email
          address you gave us.
        </p>
        <button type="button" onClick={() => setStatus({ kind: "idle" })} className="btn-navy mt-6">
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} onFocus={markStart} className="relative rounded-[var(--radius-panel)] border border-line bg-white p-6 shadow-[0_30px_60px_-40px_rgba(10,27,51,0.35)] md:p-8">
      <h2 className="text-2xl font-bold">Send us a message</h2>
      <p className="mt-2 text-sm text-muted">All fields are required except phone.</p>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <label className="block text-sm font-medium text-ink">
          Your name
          <input name="name" required maxLength={120} autoComplete="name" className={field} />
        </label>
        <label className="block text-sm font-medium text-ink">
          Business email
          <input name="email" type="email" required maxLength={200} autoComplete="email" className={field} />
        </label>
        <label className="block text-sm font-medium text-ink">
          Phone <span className="font-normal text-muted">(optional)</span>
          <input name="phone" type="tel" maxLength={40} autoComplete="tel" className={field} />
        </label>
        <label className="block text-sm font-medium text-ink">
          Practice type
          <select name="practice" required defaultValue="" className={field}>
            <option value="" disabled>Choose one</option>
            {PRACTICE_TYPES.map((p) => (
              <option key={p}>{p}</option>
            ))}
          </select>
        </label>
        <label className="block text-sm font-medium text-ink sm:col-span-2">
          What do you need?
          <select name="topic" defaultValue={initialTopic} className={field}>
            {TOPICS.map((t) => (
              <option key={t.value} value={t.value}>{t.label}</option>
            ))}
          </select>
        </label>
        <label className="block text-sm font-medium text-ink sm:col-span-2">
          Message
          <textarea
            name="message"
            required
            rows={5}
            maxLength={4000}
            defaultValue={service ? `I'm interested in: ${service.replace(/-/g, " ")}.\n\n` : ""}
            placeholder="Your payers, monthly claim volume and what is not working today."
            className={field}
          />
        </label>
        {/* Honeypot: hidden from people, filled in by many bots. */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label>
            Leave this empty
            <input name="hp" tabIndex={-1} autoComplete="off" />
          </label>
        </div>
      </div>

      <p className="mt-5 rounded-xl bg-gold-soft px-4 py-3 text-sm text-ink">
        Please do not include patient names, dates of birth, member IDs or other patient health information in this form.
      </p>

      {status.kind === "error" && (
        <p role="alert" className="mt-4 text-sm font-medium text-rose-700">
          {status.message} <a href={`mailto:${SITE.email}`} className="underline">{SITE.email}</a>
        </p>
      )}
      {status.kind === "fallback" && (
        <p role="status" className="mt-4 text-sm text-ink">
          Your email app should open with your message filled in. If it did not, write to{" "}
          <a href={`mailto:${SITE.email}`} className="link-underline">{SITE.email}</a>.
        </p>
      )}

      <button type="submit" disabled={status.kind === "sending"} className="btn-gold mt-6 w-full disabled:opacity-60">
        {status.kind === "sending" ? "Sending your message" : "Send message"}
      </button>
      <p className="mt-3 text-center text-xs text-muted">
        We use your details only to reply. See our <a href="/privacy" className="underline">privacy policy</a>.
      </p>
    </form>
  );
}
