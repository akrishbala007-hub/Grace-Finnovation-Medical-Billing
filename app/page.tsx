import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Building2, HeartPulse, Package, Stethoscope } from "lucide-react";
import ClaimLedger from "@/components/ClaimLedger";
import JsonLd from "@/components/JsonLd";
import { CtaBand, Faq, HeroBackdrop, SectionHeading } from "@/components/ui";
import { CORE_SERVICES, DME_SERVICES } from "@/lib/services";
import { POSTS } from "@/lib/blog";
import { pageMetadata } from "@/lib/seo";
import { professionalServiceSchema } from "@/lib/schema";
import { SITE } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Grace Finovation Medical Billing | Medical Billing & RCM",
  description:
    "Grace Finovation Medical Billing: billing and RCM for US providers, specializing in DME, mastectomy and compression garments and behavioral health.",
  path: "/",
  absoluteTitle: true,
});

const audiences = [
  {
    icon: Package,
    title: "DME suppliers and mastectomy boutiques",
    text: "Suppliers of durable medical equipment, post-mastectomy products and compression garments billing Medicare DME MACs, Medicaid and commercial plans.",
    href: "/services/dme-billing",
  },
  {
    icon: HeartPulse,
    title: "Therapists and behavioral health practices",
    text: "Solo therapists, group practices and treatment programs billing psychotherapy, evaluations, telehealth and intensive programs.",
    href: "/services/behavioral-health-billing",
  },
  {
    icon: Stethoscope,
    title: "Medical practices",
    text: "Physician and specialty practices that want a dedicated billing team for claims, payments and follow-up.",
    href: "/services/medical-billing",
  },
  {
    icon: Building2,
    title: "Growing groups",
    text: "Practices adding clinicians or locations that need credentialing and billing handled together.",
    href: "/services/provider-credentialing",
  },
];

const steps = [
  { title: "Review", text: "We look at your current AR, denials and payer setup, and agree on scope and reporting." },
  { title: "Set up", text: "You create user accounts for us in your billing system, clearinghouse and payer portals. We sign a business associate agreement first." },
  { title: "Verify", text: "Eligibility, benefits and authorizations are checked before visits and deliveries." },
  { title: "Bill", text: "Charges are coded, claims are scrubbed and sent, and rejections are fixed the same cycle." },
  { title: "Post and follow up", text: "Payments are posted, and every denied or unpaid claim is worked until it is resolved." },
  { title: "Report", text: "You get regular reports on collections, denials and AR, and a monthly review with our team." },
];

const reasons = [
  { title: "Specialists in DME and behavioral health", text: "Mastectomy and compression garments, DMEPOS rules and mental health billing are our everyday work, not occasional requests." },
  { title: "We work inside your systems", text: "Your data stays in your billing software and payer portals. We do not ask you to move patient records to us." },
  { title: "Rules we can point to", text: "When we tell you a claim needs a modifier or a document, we can show you the payer policy that says so." },
  { title: "Credentialing and billing in one team", text: "New clinicians and new locations are enrolled by the same team that bills for them, so nothing falls between vendors." },
  { title: "Honest reporting", text: "We measure your starting numbers and report changes from there. We do not quote industry figures we cannot show." },
  { title: "Direct access to leadership", text: "You can reach the people who run the company, not only a ticket queue." },
];

const faqs = [
  {
    q: "What does Grace Finovation Medical Billing do?",
    a: "We are a medical billing and revenue cycle management company. We handle insurance verification, coding, claim submission, payment posting, AR follow-up, denial management and provider credentialing for US healthcare providers, with a specialty in DME, mastectomy and compression garment billing and behavioral health billing.",
  },
  {
    q: "Is Grace Finovation the same company as Grace Finnovation Medical Billing?",
    a: `Yes. The business was earlier written as Grace Finnovation Medical Billing and used the domain ${SITE.formerDomain}. Its official name is now Grace Finovation Medical Billing, and its website is gracefinovationmedicalbilling.com.`,
  },
  {
    q: "Where is your team located?",
    a: "Our team is in Coimbatore, Tamil Nadu, India. We serve US healthcare providers remotely and have a US phone number for client calls.",
  },
  {
    q: "Do you bill mastectomy bras, breast prostheses and compression garments?",
    a: "Yes. These are core specialties. We bill mastectomy bras, breast forms, camisoles, compression stockings, sleeves, wraps and custom lymphedema garments to Medicare, Medicaid and commercial payers.",
  },
  {
    q: "How do you keep patient information secure?",
    a: "We work inside your systems with individual user accounts, sign a HIPAA business associate agreement before accessing patient information, and do not send PHI by ordinary email.",
  },
  {
    q: "What does the free billing assessment include?",
    a: "We review a sample of your denials and aging AR and tell you what we would fix first and what it would involve. There is no charge and no obligation.",
  },
];

export default function Home() {
  const latest = POSTS.slice(0, 3);
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy text-white">
        <HeroBackdrop />
        <div className="container-x relative grid items-center gap-12 py-16 md:py-24 lg:grid-cols-[1.08fr_1fr] lg:gap-16">
          <div>
            <h1 className="text-white">
              <span className="block font-[family-name:var(--font-display)] text-lg font-semibold text-gold-300 md:text-xl">
                Grace Finovation Medical Billing
              </span>
              <span className="mt-4 block text-[2.4rem] font-bold leading-[1.08] tracking-[-0.025em] md:text-[3.5rem]">
                Your trusted partner in medical billing and revenue cycle management
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80">
              We bill for US behavioral health practices, DME suppliers and medical practices, with a specialty in
              mastectomy and compression garment claims. Our team verifies, codes, submits and follows up until each
              claim is resolved.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="/contact?topic=consultation" className="btn-gold">Request a free consultation</Link>
              <Link href="/contact?topic=assessment" className="btn-outline-light">Get a billing assessment</Link>
            </div>
            <ul className="mt-10 grid gap-x-8 gap-y-3 text-sm text-white/70 sm:grid-cols-3">
              <li className="border-l border-gold/60 pl-3">Offshore team in Coimbatore, India</li>
              <li className="border-l border-gold/60 pl-3">US phone line {SITE.phoneDisplay}</li>
              <li className="border-l border-gold/60 pl-3">Work done inside your systems</li>
            </ul>
          </div>
          <ClaimLedger />
        </div>
      </section>

      {/* Who we serve */}
      <section className="py-20 md:py-24" aria-labelledby="serve">
        <div className="container-x">
          <div>
              <SectionHeading id="serve"
              title="Who we serve"
              lead="We do our best work for providers whose billing has specialty rules that general billing companies often miss."
            />
          </div>
          <ul className="mt-12 grid gap-px overflow-hidden rounded-[var(--radius-panel)] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {audiences.map((a) => (
              <li key={a.title} className="bg-white">
                <Link href={a.href} className="group flex h-full flex-col p-7 hover:bg-mist">
                  <a.icon size={26} className="text-navy-500" aria-hidden="true" />
                  <h3 className="mt-5 text-lg font-semibold leading-snug group-hover:text-harbor">{a.title}</h3>
                  <p className="mt-2 text-[0.97rem] leading-relaxed">{a.text}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Specialties */}
      <section className="relative overflow-hidden bg-navy py-20 text-white md:py-24" aria-labelledby="specialties">
        <HeroBackdrop />
        <div className="container-x relative">
          <div className="max-w-2xl">
            <h2 id="specialties" className="text-[1.85rem] font-bold leading-tight text-white md:text-[2.35rem]">
              Our specialties: DME, mastectomy and compression garment billing
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-white/80">
              Post-mastectomy and compression products have their own HCPCS codes, side modifiers, replacement limits
              and, since 2024, a dedicated Medicare lymphedema benefit. We bill them every day.
            </p>
          </div>
          <ul className="mt-12 grid gap-5 lg:grid-cols-3">
            {DME_SERVICES.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="glass-dark group flex h-full flex-col rounded-[var(--radius-panel)] p-7 hover:bg-white/10">
                  <span className="flex items-start justify-between gap-4">
                    <h3 className="text-xl font-semibold text-white">{s.name}</h3>
                    <ArrowUpRight size={20} className="shrink-0 text-gold-300" aria-hidden="true" />
                  </span>
                  <p className="mt-3 leading-relaxed text-white/75">{s.cardText}</p>
                  <ul className="mt-6 space-y-2 border-t border-white/10 pt-5 text-sm text-white/70">
                    {s.includes.slice(0, 4).map((i) => (
                      <li key={i.title}>{i.title}</li>
                    ))}
                  </ul>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 md:py-24" aria-labelledby="services">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <SectionHeading id="services" title="Our services" lead="Use one service or hand us the whole revenue cycle." />
            </div>
            <Link href="/services" className="link-underline shrink-0 font-semibold">See all services</Link>
          </div>
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CORE_SERVICES.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="group flex h-full flex-col rounded-[var(--radius-card)] border border-line p-7 hover:border-navy-500">
                  <h3 className="text-lg font-semibold group-hover:text-harbor">{s.name}</h3>
                  <p className="mt-2 flex-1 leading-relaxed">{s.cardText}</p>
                  <span className="mt-5 text-sm font-semibold text-harbor">Learn more<span className="sr-only"> about {s.name}</span></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Process */}
      <section className="bg-mist py-20 md:py-24" aria-labelledby="process">
        <div className="container-x">
          <div>
              <SectionHeading id="process" title="Our billing process" lead="The same six steps for every client, from the first review to monthly reporting." />
          </div>
          <ol className="mt-12 grid gap-x-10 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.title} className="flex gap-5">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border-2 border-gold font-[family-name:var(--font-display)] font-bold text-ink">
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-lg font-semibold">{s.title}</h3>
                  <p className="mt-1.5 leading-relaxed">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Why us */}
      <section className="py-20 md:py-24" aria-labelledby="why">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <div>
              <SectionHeading id="why"
              title="Why choose Grace Finovation"
              lead="We are a focused team, and we would rather be specific than impressive. This is what working with us is like."
            />
            <Link href="/about" className="link-underline mt-6 inline-block font-semibold">About our company</Link>
          </div>
          <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {reasons.map((r) => (
              <div key={r.title} className="border-t-2 border-gold pt-4">
                <dt className="font-[family-name:var(--font-display)] text-lg font-semibold text-ink">{r.title}</dt>
                <dd className="mt-2 leading-relaxed">{r.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-mist py-20 md:py-24" aria-labelledby="faq">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.6fr]">
          <div>
              <SectionHeading id="faq" title="Frequently asked questions" />
            <p className="mt-4 leading-relaxed">
              Have a question we did not answer? <Link href="/contact" className="link-underline">Contact our team</Link>.
            </p>
          </div>
          <Faq items={faqs} />
        </div>
      </section>

      {/* Insights */}
      <section className="py-20 md:py-24" aria-labelledby="insights">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <SectionHeading id="insights" title="Insights" lead="Guides on DME, garment and behavioral health billing." />
            </div>
            <Link href="/blog" className="link-underline shrink-0 font-semibold">All articles</Link>
          </div>
          <ul className="mt-10 grid gap-5 md:grid-cols-3">
            {latest.map((p) => (
              <li key={p.slug}>
                <Link href={`/blog/${p.slug}`} className="group block h-full rounded-[var(--radius-card)] border border-line p-6 hover:border-navy-500">
                  <p className="text-sm font-semibold text-gold-ink">{p.category}</p>
                  <h3 className="mt-2 text-lg font-semibold leading-snug group-hover:text-harbor">{p.title}</h3>
                  <p className="mt-2 text-[0.97rem] leading-relaxed">{p.excerpt}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
      <JsonLd data={professionalServiceSchema()} />
    </>
  );
}
