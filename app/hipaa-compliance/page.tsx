import type { Metadata } from "next";
import { FileSignature, GraduationCap, KeyRound, MailX, MonitorCheck, Siren } from "lucide-react";
import { CtaBand, PageHero, SectionHeading } from "@/components/ui";
import TrustBadges from "@/components/TrustBadges";
import { pageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "HIPAA Compliant Medical Billing Company",
  description:
    "How Grace Finovation Medical Billing protects patient information: business associate agreements, access controls, workforce training and secure channels.",
  path: "/hipaa-compliance",
});

const safeguards = [
  { icon: FileSignature, title: "Business associate agreement", text: "We sign a HIPAA business associate agreement with every client before we access any patient information." },
  { icon: KeyRound, title: "Individual, role-based access", text: "Each team member uses their own login to your systems, with access limited to what their role requires. Access is removed when it is no longer needed." },
  { icon: MonitorCheck, title: "Data stays in your systems", text: "We work inside your EHR, practice management system and payer portals instead of copying patient records to ours." },
  { icon: MailX, title: "No PHI by ordinary email", text: "Patient information is shared only through your systems or a secure channel agreed during onboarding." },
  { icon: GraduationCap, title: "Workforce training", text: "Our team is trained on HIPAA privacy and security requirements and on how to handle patient information in daily work." },
  { icon: Siren, title: "Incident reporting", text: "Any suspected security incident involving client data is reported to the client as required by HIPAA and the business associate agreement." },
];

export default function HipaaCompliance() {
  return (
    <>
      <PageHero
        title="HIPAA compliance at Grace Finovation"
        lead="As your billing company, we are a HIPAA business associate. This is how we protect the patient information you trust us with."
        crumbs={[{ name: "HIPAA compliance", path: "/hipaa-compliance" }]}
      >
        <div className="mt-7"><TrustBadges tone="light" size="md" /></div>
      </PageHero>

      <section className="py-16 md:py-20">
        <div className="container-x grid gap-14 lg:grid-cols-[1.4fr_1fr]">
          <div className="prose-gf max-w-[68ch]">
            <h2 className="!mt-0">What HIPAA means for a billing company</h2>
            <p>
              Under HIPAA, a medical billing company that handles protected health information (PHI) for a provider is a
              business associate. A business associate must protect PHI with administrative, physical and technical
              safeguards, use it only for the work it was hired to do, and report security incidents to the provider.
            </p>
            <p>
              {SITE.name} is HIPAA compliant. Our safeguards are built into the way we work every day, from the first
              system login to the last claim follow-up.
            </p>
            <h2>Your responsibilities and ours</h2>
            <p>
              You remain the covered entity and the owner of your patient records. We work under your instructions and
              the business associate agreement, inside the systems you control. If you remove a team member&apos;s
              access, it takes effect immediately in your own systems.
            </p>
          </div>
          <aside className="self-start rounded-[var(--radius-panel)] bg-navy p-7 text-white">
            <h2 className="text-lg font-semibold text-white">Please do not send PHI through this website</h2>
            <p className="mt-3 leading-relaxed text-white/80">
              Our contact form and public email address are for business inquiries only. Do not include patient names,
              dates of birth, member IDs or clinical details. Once you are a client, we agree a secure channel with you.
            </p>
          </aside>
        </div>
      </section>

      <section className="bg-mist py-16 md:py-20" aria-labelledby="safeguards">
        <div className="container-x">
          <SectionHeading id="safeguards" title="Our safeguards" lead="The controls that apply to every client account." />
          <ul className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {safeguards.map((s) => (
              <li key={s.title} className="rounded-[var(--radius-panel)] border border-line bg-white p-7">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-navy text-gold-300"><s.icon size={22} aria-hidden="true" /></span>
                <h3 className="mt-5 text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 leading-relaxed">{s.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand title="Questions about how we handle patient data?" lead="Ask us before you start. We will walk you through our business associate agreement and how access to your systems works." />
    </>
  );
}
