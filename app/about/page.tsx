import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Linkedin } from "lucide-react";
import { CtaBand, PageHero, SectionHeading } from "@/components/ui";
import TrustBadges from "@/components/TrustBadges";
import { pageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "About Us: Medical Billing Company in India",
  description:
    "Grace Finovation Medical Billing is a HIPAA compliant billing and RCM company in Coimbatore, India, specializing in DME and behavioral health billing.",
  path: "/about",
});

const facts: [string, React.ReactNode][] = [
  ["Company", SITE.name],
  ["Headquarters", `${SITE.address.city}, ${SITE.address.region}, ${SITE.address.countryName}`],
  ["Clients", "US healthcare providers and DME suppliers"],
  ["Specialties", "DME, mastectomy and compression garments, behavioral health"],
  ["Compliance", "HIPAA compliant"],
  ["US phone", <a key="p" href={`tel:${SITE.phone}`} className="link-underline">{SITE.phoneDisplay}</a>],
  ["Email", <a key="e" href={`mailto:${SITE.email}`} className="link-underline break-all">{SITE.email}</a>],
];

const whatWeDo = [
  { title: "DME and garment billing", text: "DMEPOS claims, mastectomy bras and breast prostheses, compression and lymphedema garments.", href: "/services/dme-billing" },
  { title: "Behavioral health billing", text: "Therapy, psychiatry, telehealth and substance use disorder programs.", href: "/services/behavioral-health-billing" },
  { title: "Revenue cycle management", text: "Verification, coding, claims, posting, AR and denials as one process.", href: "/services/revenue-cycle-management" },
  { title: "Credentialing", text: "CAQH, Medicare, Medicaid and commercial payer enrollment and renewals.", href: "/services/provider-credentialing" },
];

const values = [
  { title: "Accuracy", text: "We bill what the documentation supports and the payer policy allows, and nothing else." },
  { title: "Transparency", text: "Clients see the same reports we use to manage their accounts, starting from their own baseline." },
  { title: "Accountability", text: "Every account has a named contact, and every unpaid claim has an owner and a next step." },
  { title: "Privacy", text: "Patient information stays in our clients' systems and is handled under HIPAA safeguards." },
  { title: "Continuous learning", text: "Payer rules change every year. Our team studies policy updates before they reach your claims." },
];

const team = [
  { title: "Billing specialists", text: "Charge entry, claim scrubbing and submission, and payment posting." },
  { title: "Verification and authorization team", text: "Eligibility, benefits and prior authorizations before visits and deliveries." },
  { title: "AR and denial specialists", text: "Payer follow-up, corrections, reopenings and written appeals." },
  { title: "Coding reviewers", text: "CPT, HCPCS and ICD-10-CM codes and modifiers checked against documentation and policy." },
  { title: "Credentialing specialists", text: "Applications, CAQH upkeep, revalidations and recredentialing." },
  { title: "Quality and reporting", text: "Account reviews, denial trend analysis and monthly client reports." },
];

export default function About() {
  return (
    <>
      <PageHero
        title="About Grace Finovation Medical Billing"
        lead="A HIPAA compliant offshore medical billing and revenue cycle management company in Coimbatore, India, working for US behavioral health practices, DME suppliers and medical practices."
        crumbs={[{ name: "About", path: "/about" }]}
      >
        <div className="mt-7">
          <TrustBadges tone="light" size="md" />
        </div>
      </PageHero>

      <section className="py-16 md:py-20">
        <div className="container-x grid gap-14 lg:grid-cols-[1.5fr_1fr]">
          <div className="prose-gf max-w-[68ch]">
            <h2 className="!mt-0">Who we are</h2>
            <p>
              Grace Finovation Medical Billing is a medical billing and revenue cycle management (RCM) company. We work
              as the billing office for US healthcare providers: we verify insurance, code and submit claims, post
              payments, work denials and unpaid claims, and keep providers credentialed with the payers they bill.
            </p>
            <p>
              We are a specialist team rather than a generalist one. Most of our work is in two areas where payer rules
              are detailed and denials are common: durable medical equipment, including mastectomy and compression
              garments, and behavioral health, including therapy practices and substance use disorder programs.
            </p>
            <p>
              Our team is based in Coimbatore, Tamil Nadu. We serve US clients remotely, inside their own EHR,
              practice management system, clearinghouse and payer portals, and we are available on a US phone line for
              calls and reviews.
            </p>
            <h2>Why we exist</h2>
            <p>
              Small practices and suppliers rarely lose revenue on their hardest cases. They lose it on routine claims:
              a missing modifier, an expired authorization, a benefit managed by a different company, a clinician not
              yet loaded with a payer. These problems are preventable, but only if someone checks for them on every
              claim, every day. That daily discipline is the service we provide.
            </p>
          </div>

          <aside className="self-start rounded-[var(--radius-panel)] border border-line p-7">
            <h2 className="text-lg font-semibold">Company at a glance</h2>
            <dl className="mt-4 divide-y divide-line text-[0.95rem]">
              {facts.map(([k, v]) => (
                <div key={k} className="grid grid-cols-[120px_1fr] gap-3 py-3">
                  <dt className="text-muted">{k}</dt>
                  <dd className="text-ink">{v}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </section>

      <section className="bg-mist py-16 md:py-20" aria-labelledby="what">
        <div className="container-x">
          <SectionHeading id="what" title="What we do" lead="Four areas of work, delivered by one team so nothing falls between vendors." />
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {whatWeDo.map((w) => (
              <li key={w.title}>
                <Link href={w.href} className="group flex h-full flex-col rounded-[var(--radius-panel)] border border-line bg-white p-7 hover:border-navy-500">
                  <span className="flex items-start justify-between gap-3">
                    <h3 className="text-lg font-semibold group-hover:text-harbor">{w.title}</h3>
                    <ArrowUpRight size={18} className="shrink-0 text-gold-ink" aria-hidden="true" />
                  </span>
                  <p className="mt-2 leading-relaxed">{w.text}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-16 md:py-20" aria-labelledby="mission">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <div>
            <h2 id="mission" className="text-[1.85rem] font-bold leading-tight md:text-[2.2rem]">Our mission and vision</h2>
            <div className="mt-8 space-y-6">
              <div className="rounded-[var(--radius-panel)] bg-navy p-7 text-white">
                <h3 className="text-lg font-semibold text-gold-300">Mission</h3>
                <p className="mt-2 text-lg leading-relaxed text-white/90">
                  To help US healthcare providers get paid accurately and on time for the care and equipment they
                  deliver, so they can focus on patients instead of paperwork.
                </p>
              </div>
              <div className="rounded-[var(--radius-panel)] border border-line p-7">
                <h3 className="text-lg font-semibold">Vision</h3>
                <p className="mt-2 text-lg leading-relaxed">
                  To be the most trusted specialist billing partner for behavioral health practices and DME suppliers in
                  the United States.
                </p>
              </div>
            </div>
          </div>
          <div>
            <h2 className="text-[1.85rem] font-bold leading-tight md:text-[2.2rem]">Our values</h2>
            <dl className="mt-8 divide-y divide-line border-y border-line">
              {values.map((v) => (
                <div key={v.title} className="grid gap-1 py-4 sm:grid-cols-[180px_1fr] sm:gap-6">
                  <dt className="font-[family-name:var(--font-display)] font-semibold text-ink">{v.title}</dt>
                  <dd className="leading-relaxed">{v.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="bg-mist py-16 md:py-20" aria-labelledby="leadership">
        <div className="container-x grid items-start gap-12 md:grid-cols-[320px_1fr]">
          <div className="mx-auto w-full max-w-[320px] overflow-hidden rounded-[var(--radius-panel)] border border-line bg-white">
            <Image
              src="/images/bala-gunasekaran-ceo.jpg"
              alt="Balakrishnan Gunasekaran, Chief Executive Officer of Grace Finovation Medical Billing"
              width={900}
              height={900}
              sizes="320px"
              className="h-auto w-full"
            />
          </div>
          <div className="max-w-[64ch]">
            <h2 id="leadership" className="text-[1.85rem] font-bold leading-tight md:text-[2.2rem]">Leadership</h2>
            <p className="mt-5 font-[family-name:var(--font-display)] text-xl font-semibold text-ink">Balakrishnan Gunasekaran</p>
            <p className="text-muted">Chief Executive Officer</p>
            <div className="prose-gf mt-5">
              <p>
                Balakrishnan Gunasekaran is the Chief Executive Officer of Grace Finovation Medical Billing. He sets the
                company&apos;s strategy and is responsible for client partnerships, service quality and compliance across
                every account the company manages.
              </p>
              <p>
                His career is in US healthcare revenue cycle operations, with hands-on experience across insurance
                verification, claims, accounts receivable and provider credentialing. Under his leadership, Grace
                Finovation concentrates on two specialties where payer rules decide whether a claim is paid: behavioral
                health and durable medical equipment, including mastectomy and compression garment billing.
              </p>
              <p>
                Bala works directly with new clients during onboarding and remains their point of escalation after
                go-live. He shares practical guidance on payer policy changes, denial prevention and credentialing with
                healthcare professionals on LinkedIn.
              </p>
            </div>
            <a
              href={SITE.linkedinCeo}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 font-semibold text-harbor hover:underline"
            >
              <Linkedin size={18} aria-hidden="true" /> Connect with Balakrishnan on LinkedIn
            </a>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20" aria-labelledby="team">
        <div className="container-x">
          <SectionHeading id="team" title="Our team" lead="Each client account is supported by specialists in every stage of the revenue cycle, trained on US payer rules and HIPAA." />
          <dl className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
            {team.map((t) => (
              <div key={t.title} className="border-t-2 border-gold pt-4">
                <dt className="font-[family-name:var(--font-display)] text-lg font-semibold text-ink">{t.title}</dt>
                <dd className="mt-2 leading-relaxed">{t.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-mist py-16 md:py-20" aria-labelledby="security">
        <div className="container-x grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-center">
          <div className="max-w-[64ch]">
            <h2 id="security" className="text-[1.85rem] font-bold leading-tight md:text-[2.2rem]">Security and compliance</h2>
            <p className="mt-4 text-lg leading-relaxed">
              Grace Finovation Medical Billing is HIPAA compliant. We sign a business associate agreement with every
              client before accessing patient information, give each team member individual access to client systems,
              and never send patient information by ordinary email.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <Link href="/hipaa-compliance" className="btn-navy">How we protect patient data</Link>
            <Link href="/how-we-work" className="inline-flex items-center justify-center rounded-full border border-navy/25 px-6 py-[0.85rem] font-semibold text-ink hover:border-navy hover:bg-white">How we work with clients</Link>
          </div>
        </div>
      </section>

      <CtaBand title="Talk to us about your billing" />
    </>
  );
}
