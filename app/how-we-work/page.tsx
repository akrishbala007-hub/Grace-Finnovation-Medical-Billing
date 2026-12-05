import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import { CtaBand, PageHero, SectionHeading } from "@/components/ui";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "How We Work: Onboarding, Process & Reporting",
  description:
    "How Grace Finovation onboards new clients, runs daily billing inside your systems, communicates with your team and reports on collections, denials and AR.",
  path: "/how-we-work",
});

const onboarding = [
  { title: "Discovery call", text: "We learn about your specialty, payers, claim volume, software and current problems." },
  { title: "Billing assessment", text: "We review a sample of your denials and aging AR and share what we would fix first." },
  { title: "Agreement and BAA", text: "We agree the scope of work and sign a HIPAA business associate agreement before any access to patient data." },
  { title: "System access", text: "You create individual user accounts for our team in your EHR or practice management system, clearinghouse and payer portals." },
  { title: "Setup review", text: "We check payer setups, fee schedules, provider enrollment and claim scrubber rules, and fix what causes repeat errors." },
  { title: "Go live", text: "We take over daily billing work and begin working your open AR, oldest and highest-value claims first." },
];

const daily = [
  "Verify eligibility and benefits for upcoming visits and deliveries",
  "Submit and track prior authorizations",
  "Enter charges and code from documentation",
  "Scrub and submit claims, and fix rejections",
  "Post ERAs, EOBs and patient payments",
  "Work denials and unpaid claims by age and payer",
];

const report = [
  ["Charges and collections", "What was billed and collected in the period, by payer and provider"],
  ["Days in AR", "How long it takes, on average, to collect"],
  ["AR aging", "Unpaid balances by age bucket and payer"],
  ["Denials", "Denial rate and the top reasons, with the fixes made"],
  ["First-pass acceptance", "How many claims were accepted without rework"],
  ["Open items", "Questions and documents we need from your team"],
];

const needs = [
  "User accounts for your EHR or practice management system, clearinghouse and payer portals",
  "Your fee schedule and payer contracts, where available",
  "Provider details: NPIs, licenses and current payer enrollment",
  "A named person on your side for documentation and approvals",
  "Your policies for patient balances, write-offs and refunds",
];

export default function HowWeWork() {
  return (
    <>
      <PageHero
        title="How we work"
        lead="A staged start, a daily routine inside your systems, and regular reporting you can check. Nothing about your billing stops while we take over."
        crumbs={[{ name: "How we work", path: "/how-we-work" }]}
      />

      <section className="py-16 md:py-20" aria-labelledby="onboarding">
        <div className="container-x">
          <SectionHeading id="onboarding" title="Onboarding in six steps" lead="Most of the setup happens while your current billing continues." />
          <ol className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
            {onboarding.map((s, i) => (
              <li key={s.title} className="flex gap-5">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border-2 border-gold font-[family-name:var(--font-display)] font-bold text-ink">{i + 1}</span>
                <div>
                  <h3 className="text-lg font-semibold">{s.title}</h3>
                  <p className="mt-1.5 leading-relaxed">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-mist py-16 md:py-20" aria-labelledby="daily">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading id="daily" title="What we do every working day" />
            <ul className="mt-8 space-y-3">
              {daily.map((d) => (
                <li key={d} className="flex items-start gap-3 rounded-xl border border-line bg-white px-4 py-3.5">
                  <Check size={18} className="mt-0.5 shrink-0 text-gold-ink" aria-hidden="true" />
                  <span className="text-ink">{d}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-[1.85rem] font-bold leading-tight md:text-[2.35rem]">How we communicate</h2>
            <div className="prose-gf mt-6">
              <p>
                You have one named contact who knows your account. We share questions and missing documents as they
                come up, send regular status updates by email, and hold a monthly review call to go through your
                numbers.
              </p>
              <p>
                For urgent matters, you can reach us on our US phone line during agreed hours or by email. Patient
                details are discussed only through your systems or the secure channel agreed during onboarding.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20" aria-labelledby="report">
        <div className="container-x">
          <SectionHeading id="report" title="What your monthly report shows" lead="Measured from your own starting point, so you can see what changed." />
          <div className="mt-10 overflow-x-auto rounded-[var(--radius-panel)] border border-line">
            <table className="w-full min-w-[560px] text-left">
              <thead><tr className="bg-mist"><th scope="col" className="px-5 py-4 text-ink">Measure</th><th scope="col" className="px-5 py-4 text-ink">What it tells you</th></tr></thead>
              <tbody>
                {report.map(([m, d]) => (
                  <tr key={m} className="border-t border-line"><th scope="row" className="px-5 py-4 font-semibold text-ink">{m}</th><td className="px-5 py-4">{d}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="bg-mist py-16 md:py-20" aria-labelledby="needs">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <SectionHeading id="needs" title="What we need from you" lead="A short list, gathered during onboarding." />
          <ul className="space-y-3">
            {needs.map((n) => (
              <li key={n} className="flex items-start gap-3 rounded-xl border border-line bg-white px-4 py-3.5">
                <Check size={18} className="mt-0.5 shrink-0 text-gold-ink" aria-hidden="true" />
                <span className="text-ink">{n}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-12">
        <div className="container-x">
          <p className="max-w-2xl text-lg leading-relaxed">
            Want to know how we protect patient data along the way? Read about our{" "}
            <Link href="/hipaa-compliance" className="link-underline">HIPAA compliance</Link>.
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
