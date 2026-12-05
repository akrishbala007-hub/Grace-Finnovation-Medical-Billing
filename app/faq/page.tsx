import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand, Faq, PageHero } from "@/components/ui";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Medical Billing FAQ",
  description:
    "Answers about outsourcing medical billing to India, HIPAA compliance, DME and garment billing, behavioral health billing, credentialing and getting started.",
  path: "/faq",
});

const groups: { title: string; id: string; items: { q: string; a: string }[] }[] = [
  {
    title: "About Grace Finovation",
    id: "company",
    items: [
      { q: "What does Grace Finovation Medical Billing do?", a: "We are a medical billing and revenue cycle management company. We handle insurance verification, prior authorizations, coding, claim submission, payment posting, AR follow-up, denial management and provider credentialing for US healthcare providers." },
      { q: "Where is your team located?", a: "Our team is in Coimbatore, Tamil Nadu, India. We serve US providers remotely and have a US phone number for client calls." },
      { q: "Which providers do you work with?", a: "Mainly DME suppliers, post-mastectomy and compression garment providers, therapists, behavioral health group practices, substance use disorder programs and medical practices." },
      { q: "Do you work with small practices?", a: "Yes. We work with solo therapists and small boutiques as well as group practices and larger suppliers." },
    ],
  },
  {
    title: "Outsourcing and security",
    id: "security",
    items: [
      { q: "Is it safe to outsource medical billing to India?", a: "Yes, when the billing company follows HIPAA and controls access to patient data. We are HIPAA compliant, sign a business associate agreement with every client, and work inside your systems with individual user accounts." },
      { q: "Will you move our data to your systems?", a: "No. We work inside your EHR, practice management system, clearinghouse and payer portals, so your data stays under your control." },
      { q: "How do we share documents with you?", a: "Through your systems or a secure channel agreed during onboarding. We never ask for patient information by ordinary email." },
      { q: "Can we remove your access at any time?", a: "Yes. Because we use accounts in your systems, you control access and can remove it whenever you choose." },
    ],
  },
  {
    title: "DME, mastectomy and compression billing",
    id: "dme",
    items: [
      { q: "Do you bill Medicare DME MACs?", a: "Yes, as well as Medicaid programs, Medicare Advantage plans and commercial insurers." },
      { q: "Do you bill mastectomy bras and breast prostheses?", a: "Yes. We bill mastectomy bras, breast forms, camisoles and related supplies with the HCPCS codes, side modifiers and documentation payers require." },
      { q: "Do you bill lymphedema compression garments?", a: "Yes, including claims under the Medicare lymphedema compression treatment items benefit that started on January 1, 2024, and commercial and Medicaid garment policies." },
      { q: "Can you help with DME prior authorizations?", a: "Yes. We check whether an item needs authorization, submit the request and add the approval or tracking number to the claim." },
    ],
  },
  {
    title: "Behavioral health billing",
    id: "behavioral-health",
    items: [
      { q: "Do you bill for therapists and counselors?", a: "Yes. We bill for LPCs, LMHCs, LMFTs, LCSWs, psychologists and psychiatric practices." },
      { q: "Do you bill telehealth sessions?", a: "Yes. We apply each payer's place of service and modifier rules to video and audio-only sessions." },
      { q: "Do you bill IOP and PHP programs?", a: "Yes. We manage authorizations, concurrent review dates and per diem claims for intensive outpatient and partial hospitalization programs." },
      { q: "Can counselors and MFTs bill Medicare?", a: "Yes. Since January 1, 2024, licensed mental health counselors and marriage and family therapists can enroll in Medicare and bill for covered services. We can handle the enrollment." },
    ],
  },
  {
    title: "Credentialing",
    id: "credentialing",
    items: [
      { q: "How long does insurance credentialing take?", a: "Commonly 60 to 180 days per commercial payer, depending on the payer and state. Applications run in parallel, so the slowest payer usually sets the start date." },
      { q: "Do you maintain CAQH profiles?", a: "Yes. CAQH requires re-attestation at least every 120 days, and we keep profiles and documents current." },
      { q: "Can you add new clinicians to our group contracts?", a: "Yes. Adding a clinician to an existing group contract is usually faster than a new contract. Start 90 to 120 days before the first day if you can." },
    ],
  },
  {
    title: "Getting started",
    id: "getting-started",
    items: [
      { q: "How do we get started?", a: "Book a free consultation. We learn about your practice, review a sample of your denials and aging AR, and then agree the scope of work and a business associate agreement." },
      { q: "Which software do you work with?", a: "We work in the EHR, practice management system and clearinghouse you already use. Tell us which ones and we will confirm." },
      { q: "Can we start with one service?", a: "Yes. Many clients start with AR follow-up, credentialing or verification and add other services later." },
      { q: "Will you work our old unpaid claims?", a: "Yes. We review old AR to separate claims that can still be collected from those past their limits, and work the collectable ones first." },
    ],
  },
];

export default function FaqPage() {
  return (
    <>
      <PageHero
        title="Frequently asked questions"
        lead="Answers to the questions practices and suppliers ask us most often. If yours is not here, contact our team."
        crumbs={[{ name: "FAQ", path: "/faq" }]}
      />
      <section className="py-16 md:py-20">
        <div className="container-x grid gap-12 lg:grid-cols-[260px_1fr]">
          <nav aria-label="FAQ topics" className="lg:sticky lg:top-28 lg:self-start">
            <ul className="space-y-2 text-[0.97rem]">
              {groups.map((g) => (
                <li key={g.id}><a href={`#${g.id}`} className="text-harbor hover:underline">{g.title}</a></li>
              ))}
            </ul>
          </nav>
          <div className="space-y-14">
            {groups.map((g) => (
              <section key={g.id} id={g.id} aria-labelledby={`${g.id}-h`} className="scroll-mt-28">
                <h2 id={`${g.id}-h`} className="mb-3 text-[1.6rem] font-bold leading-tight">{g.title}</h2>
                <Faq items={g.items} />
              </section>
            ))}
            <p className="text-lg">
              Still have a question? <Link href="/contact" className="link-underline">Contact our team</Link>.
            </p>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
