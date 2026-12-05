import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  Building2,
  HeartPulse,
  LockKeyhole,
  Mail,
  MapPin,
  MonitorCheck,
  Package,
  Phone,
  ShieldCheck,
  Stethoscope,
  UserRound,
} from "lucide-react";
import ClaimLedger from "@/components/ClaimLedger";
import JsonLd from "@/components/JsonLd";
import TrustBadges from "@/components/TrustBadges";
import { Faq, HeroBackdrop, SectionHeading } from "@/components/ui";
import { BH_SERVICES, CORE_SERVICES, DME_SERVICES, getService } from "@/lib/services";
import { POSTS } from "@/lib/blog";
import { pageMetadata } from "@/lib/seo";
import { professionalServiceSchema } from "@/lib/schema";
import { SITE, mailto } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Grace Finovation Medical Billing | Offshore Medical Billing Company",
  description:
    "HIPAA compliant offshore medical billing company in India for US providers: DME, mastectomy and compression garment billing, behavioral health and RCM.",
  path: "/",
  absoluteTitle: true,
});

const compliance = [
  { icon: ShieldCheck, title: "HIPAA compliant", text: "Administrative, physical and technical safeguards, and a business associate agreement with every client." },
  { icon: LockKeyhole, title: "Controlled access", text: "Individual logins, role-based access and no patient information sent by ordinary email." },
  { icon: MonitorCheck, title: "Your systems, your data", text: "We work inside your EHR, billing software and payer portals with individual user accounts." },
  { icon: UserRound, title: "A named contact", text: "One person who knows your account, reachable on our US phone line and by email." },
];

const audiences = [
  { icon: Package, title: "DME suppliers and mastectomy boutiques", text: "Durable medical equipment, post-mastectomy products and compression garments billed to Medicare DME MACs, Medicaid and commercial plans.", href: "/services/dme-billing" },
  { icon: HeartPulse, title: "Therapists and behavioral health practices", text: "Solo therapists, group practices and treatment programs billing therapy, evaluations, telehealth and intensive programs.", href: "/services/behavioral-health-billing" },
  { icon: Stethoscope, title: "Medical practices", text: "Physician and specialty practices that want a dedicated billing team for claims, payments and follow-up.", href: "/services/medical-billing" },
  { icon: Building2, title: "Growing groups", text: "Practices adding clinicians or locations that need credentialing and billing handled together.", href: "/services/provider-credentialing" },
];

const rcmSteps = [
  { title: "Patient registration", text: "Demographics and insurance details checked at intake." },
  { title: "Eligibility and benefits", text: "Coverage, deductibles, limits and network status verified." },
  { title: "Prior authorization", text: "Requests submitted and approvals tracked by code, units and dates." },
  { title: "Coding and charge entry", text: "CPT, HCPCS and ICD-10 codes and modifiers matched to the record." },
  { title: "Claim submission", text: "Claims scrubbed and sent; rejections fixed the same cycle." },
  { title: "Payment posting", text: "ERAs and EOBs posted, underpayments flagged." },
  { title: "Denial management", text: "Denials corrected or appealed, and causes fixed at the source." },
  { title: "AR follow-up and reporting", text: "Unpaid claims worked by age and payer; monthly reports." },
];

const onboarding = [
  { title: "Free review", text: "We look at a sample of your denials, aging AR and payer setup." },
  { title: "Agreement and access", text: "We sign a business associate agreement, then you create user accounts for our team." },
  { title: "Go live", text: "We take over daily billing work and start on your oldest unpaid claims." },
  { title: "Monthly review", text: "You get reports on collections, denials and AR, and a call to review them." },
];

const faqs = [
  { q: "What does Grace Finovation Medical Billing do?", a: "We are an offshore medical billing and revenue cycle management company in India. We handle insurance verification, coding, claim submission, payment posting, AR follow-up, denial management and credentialing for US healthcare providers, with a specialty in DME, mastectomy and compression garment billing and behavioral health billing." },
  { q: "Is outsourcing medical billing to India safe?", a: "Yes, when the billing company follows HIPAA and controls access to patient data. We are HIPAA compliant, sign a business associate agreement with every client, and work inside your systems with individual user accounts." },
  { q: "Do you bill mastectomy bras, breast prostheses and compression garments?", a: "Yes. These are core specialties. We bill mastectomy bras, breast forms, camisoles, compression stockings, sleeves, wraps and custom lymphedema garments to Medicare, Medicaid and commercial payers." },
  { q: "Which EHR and billing software do you work with?", a: "We work in the EHR, practice management system and clearinghouse you already use. Tell us which ones during the consultation and we will confirm." },
  { q: "How long does it take to get started?", a: "Onboarding starts with a free review of your AR and payer setup while system access is arranged. We give you a timeline during the consultation." },
];

const comparison = getService("medical-billing-outsourcing")?.note?.table;

export default function Home() {
  const latest = POSTS.slice(0, 3);
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-[linear-gradient(180deg,#eef4fb_0%,#f7fafd_60%,#ffffff_100%)]">
        <div aria-hidden="true" className="absolute inset-0 opacity-60 [background-image:radial-gradient(rgba(31,79,143,0.12)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:linear-gradient(180deg,black,transparent_85%)]" />
        <div className="container-x relative grid items-center gap-14 py-14 md:py-20 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <p className="font-[family-name:var(--font-display)] text-lg font-semibold text-gold-ink">Grace Finovation Medical Billing</p>
            <h1 className="mt-3 text-[2.4rem] font-bold leading-[1.08] tracking-[-0.025em] md:text-[3.4rem]">
              Your trusted partner in medical billing and revenue cycle management
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed">
              An offshore billing team in India for US behavioral health practices, DME suppliers and medical
              practices. We work inside your EHR, follow US payer rules, and keep every claim moving until it is paid.
            </p>
            <div className="mt-6">
              <TrustBadges size="md" />
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/contact?topic=consultation" className="btn-gold">Book a free consultation</Link>
              <Link href="/contact?topic=assessment" className="inline-flex items-center justify-center gap-2 rounded-full border border-navy/25 px-6 py-[0.85rem] font-semibold text-ink hover:border-navy hover:bg-white">
                Get a billing assessment
              </Link>
            </div>
            <p className="mt-6 text-sm text-muted">
              Call us in the US on <a href={`tel:${SITE.phone}`} className="link-underline">{SITE.phoneDisplay}</a>
            </p>
          </div>
          <div className="relative overflow-hidden rounded-[32px] bg-navy p-4 shadow-[0_40px_80px_-40px_rgba(10,27,51,0.6)] md:p-6">
            <HeroBackdrop />
            <div className="relative">
              <ClaimLedger />
            </div>
          </div>
        </div>
      </section>

      {/* Compliance */}
      <section className="border-y border-line bg-white py-14" aria-labelledby="trust">
        <div className="container-x">
          <h2 id="trust" className="text-center text-xl font-semibold md:text-2xl">How we protect your data and your revenue</h2>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {compliance.map((c) => (
              <li key={c.title} className="text-center">
                <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-navy text-gold-300">
                  <c.icon size={26} aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-lg font-semibold">{c.title}</h3>
                <p className="mx-auto mt-2 max-w-[28ch] text-[0.97rem] leading-relaxed">{c.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Payers */}
      <section className="bg-mist py-10" aria-labelledby="payers">
        <div className="container-x flex flex-col gap-5 lg:flex-row lg:items-center lg:gap-10">
          <h2 id="payers" className="shrink-0 text-lg font-semibold">Payers we bill every day</h2>
          <ul className="flex flex-wrap gap-2.5">
            {["Medicare Part B", "Medicare DME MACs", "Medicare Advantage", "Medicaid and Medicaid managed care", "Commercial health plans", "Behavioral health carve-outs"].map((p) => (
              <li key={p} className="rounded-full border border-line bg-white px-4 py-2 text-sm font-medium text-ink">{p}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Who we serve */}
      <section className="py-20 md:py-24" aria-labelledby="serve">
        <div className="container-x">
          <SectionHeading id="serve" title="Who we serve" lead="We do our best work for providers whose billing has specialty rules that general billing companies often miss." />
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {audiences.map((a) => (
              <li key={a.title}>
                <Link href={a.href} className="group flex h-full flex-col rounded-[var(--radius-panel)] border border-line bg-white p-7 hover:border-navy-500 hover:shadow-[0_24px_48px_-32px_rgba(10,27,51,0.4)]">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-mist text-navy-500"><a.icon size={22} aria-hidden="true" /></span>
                  <h3 className="mt-5 text-lg font-semibold leading-snug group-hover:text-harbor">{a.title}</h3>
                  <p className="mt-2 flex-1 text-[0.97rem] leading-relaxed">{a.text}</p>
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

      {/* Behavioral health */}
      <section className="py-20 md:py-24" aria-labelledby="bh">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.5fr]">
          <div>
            <SectionHeading id="bh" title="Behavioral health billing" lead="Therapy, psychiatry, telehealth and substance use disorder programs, billed by a team that knows carve-outs, time-based codes and authorization limits." />
            <Link href="/services/behavioral-health-billing" className="link-underline mt-6 inline-block font-semibold">Behavioral health billing services</Link>
          </div>
          <ul className="grid gap-5 sm:grid-cols-2">
            {BH_SERVICES.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="group flex h-full flex-col rounded-[var(--radius-panel)] border border-line bg-white p-6 hover:border-navy-500">
                  <span className="flex items-start justify-between gap-3">
                    <h3 className="text-lg font-semibold group-hover:text-harbor">{s.name}</h3>
                    <ArrowUpRight size={18} className="shrink-0 text-gold-ink" aria-hidden="true" />
                  </span>
                  <p className="mt-2 text-[0.97rem] leading-relaxed">{s.cardText}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Services */}
      <section className="bg-mist py-20 md:py-24" aria-labelledby="services">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading id="services" title="Medical billing services for US providers" lead="Use one service or hand us the whole revenue cycle." />
            <Link href="/services" className="link-underline shrink-0 font-semibold">See all services</Link>
          </div>
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CORE_SERVICES.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="group flex h-full flex-col rounded-[var(--radius-card)] border border-line bg-white p-7 hover:border-navy-500">
                  <h3 className="text-lg font-semibold group-hover:text-harbor">{s.name}</h3>
                  <p className="mt-2 flex-1 leading-relaxed">{s.cardText}</p>
                  <span className="mt-5 text-sm font-semibold text-harbor">Learn more<span className="sr-only"> about {s.name}</span></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* RCM process */}
      <section className="py-20 md:py-24" aria-labelledby="process">
        <div className="container-x">
          <SectionHeading id="process" title="Our revenue cycle process" lead="Eight steps, run every working day, from the first check on a patient's coverage to the final payment." />
          <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {rcmSteps.map((s, i) => (
              <li key={s.title} className="rounded-[var(--radius-card)] border border-line bg-mist p-6">
                <span className="grid h-10 w-10 place-items-center rounded-full border-2 border-gold font-[family-name:var(--font-display)] font-bold text-ink">{i + 1}</span>
                <h3 className="mt-4 text-[1.05rem] font-semibold">{s.title}</h3>
                <p className="mt-1.5 text-[0.95rem] leading-relaxed">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Comparison */}
      {comparison && (
        <section className="bg-mist py-20 md:py-24" aria-labelledby="compare">
          <div className="container-x">
            <SectionHeading id="compare" title="In-house, offshore or a US billing company?" lead="Each option can work. This is how they usually compare for a small or mid-sized practice." />
            <div className="mt-10 overflow-x-auto rounded-[var(--radius-panel)] border border-line bg-white">
              <table className="w-full min-w-[720px] text-left text-[0.97rem]">
                <thead>
                  <tr className="bg-mist">
                    {comparison.head.map((h, i) => (
                      <th key={i} scope="col" className={`px-5 py-4 font-semibold text-ink ${i === 2 ? "bg-navy text-white" : ""}`}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {comparison.rows.map((row) => (
                    <tr key={row[0]} className="border-t border-line">
                      {row.map((cell, i) =>
                        i === 0 ? (
                          <th key={i} scope="row" className="px-5 py-4 font-semibold text-ink">{cell}</th>
                        ) : (
                          <td key={i} className={`px-5 py-4 ${i === 2 ? "bg-gold-soft/60 font-medium text-ink" : ""}`}>{cell}</td>
                        ),
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <Link href="/services/medical-billing-outsourcing" className="link-underline mt-6 inline-block font-semibold">How medical billing outsourcing works</Link>
          </div>
        </section>
      )}

      {/* Onboarding */}
      <section className="py-20 md:py-24" aria-labelledby="onboarding">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <SectionHeading id="onboarding" title="How we get started" lead="A short, staged start, so nothing in your billing stops while we take over." />
            <Link href="/how-we-work" className="link-underline mt-6 inline-block font-semibold">See how we work</Link>
          </div>
          <ol className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {onboarding.map((s, i) => (
              <li key={s.title} className="flex gap-5">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-navy font-[family-name:var(--font-display)] font-bold text-gold-300">{i + 1}</span>
                <div>
                  <h3 className="text-lg font-semibold">{s.title}</h3>
                  <p className="mt-1.5 leading-relaxed">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-mist py-20 md:py-24" aria-labelledby="faq">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <SectionHeading id="faq" title="Frequently asked questions" />
            <p className="mt-4 leading-relaxed">
              More answers on our <Link href="/faq" className="link-underline">FAQ page</Link>, or <Link href="/contact" className="link-underline">contact our team</Link>.
            </p>
          </div>
          <Faq items={faqs} />
        </div>
      </section>

      {/* Insights */}
      <section className="py-20 md:py-24" aria-labelledby="insights">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading id="insights" title="Insights" lead="Guides on DME, garment and behavioral health billing." />
            <Link href="/blog" className="link-underline shrink-0 font-semibold">All articles</Link>
          </div>
          <ul className="mt-10 grid gap-5 md:grid-cols-3">
            {latest.map((p) => (
              <li key={p.slug}>
                <Link href={`/blog/${p.slug}`} className="group block h-full rounded-[var(--radius-card)] border border-line bg-mist p-6 hover:border-navy-500">
                  <p className="text-sm font-semibold text-gold-ink">{p.category}</p>
                  <h3 className="mt-2 text-lg font-semibold leading-snug group-hover:text-harbor">{p.title}</h3>
                  <p className="mt-2 text-[0.97rem] leading-relaxed">{p.excerpt}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Contact */}
      <section className="py-20" aria-labelledby="contact">
        <div className="container-x">
          <div className="relative overflow-hidden rounded-[28px] bg-navy px-6 py-12 text-white md:px-14 md:py-16">
            <HeroBackdrop />
            <div className="relative grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:items-center">
              <div>
                <h2 id="contact" className="text-[1.8rem] font-bold leading-tight text-white md:text-[2.3rem]">Find out where your claims are getting stuck</h2>
                <p className="mt-4 max-w-xl text-lg leading-relaxed text-white/80">
                  Book a free consultation. We will review a sample of your denials and aging AR and tell you what we
                  would fix first.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Link href="/contact?topic=consultation" className="btn-gold">Book a free consultation</Link>
                  <Link href="/contact?topic=quote" className="btn-outline-light">Get a quote</Link>
                </div>
              </div>
              <ul className="glass-dark space-y-5 rounded-[var(--radius-panel)] p-7 text-white/85">
                <li className="flex gap-3">
                  <Phone size={20} className="mt-0.5 shrink-0 text-gold-300" aria-hidden="true" />
                  <span><span className="block text-sm text-white/60">US phone</span><a href={`tel:${SITE.phone}`} className="font-semibold text-white hover:underline">{SITE.phoneDisplay}</a></span>
                </li>
                <li className="flex gap-3">
                  <Mail size={20} className="mt-0.5 shrink-0 text-gold-300" aria-hidden="true" />
                  <span className="min-w-0"><span className="block text-sm text-white/60">Email</span><a href={mailto()} className="break-all font-semibold text-white hover:underline">{SITE.email}</a></span>
                </li>
                <li className="flex gap-3">
                  <MapPin size={20} className="mt-0.5 shrink-0 text-gold-300" aria-hidden="true" />
                  <span><span className="block text-sm text-white/60">Office</span>{SITE.address.city}, {SITE.address.region}, {SITE.address.countryName}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <JsonLd data={professionalServiceSchema()} />
    </>
  );
}
