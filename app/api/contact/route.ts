import { NextResponse } from "next/server";
import { SITE } from "@/lib/site";

/**
 * Contact form endpoint.
 *
 * Sends the inquiry by email through Resend (https://resend.com) when these
 * environment variables are set in the hosting dashboard (never in the repo):
 *   RESEND_API_KEY      API key from Resend
 *   CONTACT_FROM_EMAIL  a sender on a domain verified in Resend,
 *                       e.g. "Website <website@gracefinovationmedicalbilling.com>"
 *   CONTACT_TO_EMAIL    optional; defaults to the public billing email
 * Without them it answers 503 and the form falls back to opening the
 * visitor's email app with the message filled in.
 *
 * Spam protection: hidden honeypot field, minimum fill time, length limits,
 * and a per-IP rate limit.
 */

const MAX = { name: 120, email: 200, phone: 40, practice: 80, topic: 40, message: 4000 };
const PRACTICE_TYPES = [
  "Behavioral health practice",
  "DME supplier",
  "Mastectomy or post-surgical boutique",
  "Compression or lymphedema supplier",
  "Medical practice",
  "Other",
];

const hits = new Map<string, number[]>();
function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60 * 1000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

const clean = (v: unknown, max: number) => (typeof v === "string" ? v.replace(/[\u0000-\u0008\u000B-\u001F]/g, "").trim().slice(0, max) : "");
const escapeHtml = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "The form could not be read. Please try again." }, { status: 400 });
  }

  // Bots fill hidden fields and submit instantly. Answer as if it worked.
  const started = Number(body.startedAt);
  if (clean(body.hp, 200) || !Number.isFinite(started) || Date.now() - started < 3000) {
    return NextResponse.json({ ok: true });
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) {
    return NextResponse.json({ error: "Too many messages from this connection. Please email us directly." }, { status: 429 });
  }

  const data = {
    name: clean(body.name, MAX.name),
    email: clean(body.email, MAX.email),
    phone: clean(body.phone, MAX.phone),
    practice: clean(body.practice, MAX.practice),
    topic: clean(body.topic, MAX.topic),
    message: clean(body.message, MAX.message),
  };

  if (!data.name || !data.message) {
    return NextResponse.json({ error: "Please add your name and a message." }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email)) {
    return NextResponse.json({ error: "Please enter a valid business email address." }, { status: 400 });
  }
  if (!PRACTICE_TYPES.includes(data.practice)) data.practice = "Other";

  const key = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!key || !from) {
    return NextResponse.json({ error: "not_configured" }, { status: 503 });
  }

  const subject = `Website inquiry (${data.topic || "general"}): ${data.name}, ${data.practice}`;
  const text = [
    `Name: ${data.name}`,
    `Business email: ${data.email}`,
    `Phone: ${data.phone || "not given"}`,
    `Practice type: ${data.practice}`,
    `Topic: ${data.topic || "general"}`,
    "",
    data.message,
  ].join("\n");

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: [process.env.CONTACT_TO_EMAIL || SITE.email],
      reply_to: data.email,
      subject,
      text,
      html: `<pre style="font-family:inherit;white-space:pre-wrap">${escapeHtml(text)}</pre>`,
    }),
  });

  if (!res.ok) {
    return NextResponse.json({ error: "not_sent" }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
