import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand, PageHero, SectionHeading } from "@/components/ui";
import { getService } from "@/lib/services";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Why Choose Grace Finovation Medical Billing",
  description:
    "Why practices and DME suppliers choose Grace Finovation: specialist DME and behavioral health billing, HIPAA compliance and honest reporting.",
  path: "/why-choose-us",
});

const reasons = [
  {
    title: "Specialists, not generalists",
    text: "Our work centers on two specialties with detailed payer rules: durable medical equipment, including mastectomy and compression garments, and behavioral health, including therapy practices and substance use disorder programs. We know the codes, modifiers, frequency limits and carve-outs because we work with them every day.",
    link: { label: "Our specialties", href: "/services" },
  },
  {
    title: "HIPAA compliant from the first day",
    text: "We sign a business associate agreement before we access patient information, give each team member individual access to your systems, and never send patient information by ordinary email.",
    link: { label: "How we protect patient data", href: "/hipaa-compliance" },
  },
  {
    title: "Your systems stay yours",
    text: "We work inside your EHR, practice management system, clearinghouse and payer portals. You keep full ownership and visibility of your data, and you can see every action we take.",
    link: { label: "How we work", href: "/how-we-work" },
  },
  {
    title: "Rules we can point to",
    text: "When we say a claim needs a modifier, a document or an authorization, we can show you the payer policy that says so. Our service pages and articles link to their CMS and payer sources for the same reason.",
    link: { label: "Read our insights", href: "/blog" },
  },
  {
    title: "Credentialing and billing in one team",
    text: "New clinicians, new locations and new payers are enrolled by the same team that bills for them, so effective dates, rosters and claims stay in step.",
    link: { label: "Provider credentialing", href: "/services/provider-credentialing" },
  },
  {
    title: "Honest reporting",
    text: "We measure your starting numbers, such as days in AR, denial rate and first-pass acceptance, and report changes from that baseline. We do not quote industry figures we cannot show you.",
    link: { label: "Revenue cycle management", href: "/services/revenue-cycle-management" },
  },
  {
    title: "A named contact and direct access to leadership",
    text: "Every account has one person who knows it well, reachable by email and on our US phone line. Our leadership stays involved after go-live, so escalations reach decision-makers quickly.",
    link: { label: "About our company", href: "/about" },
  },
  {
    title: "Capacity without hiring",
    text: "Add services, providers or locations without recruiting and training new billing staff. Our team covers absences and peaks so your billing does not stop when one person is away.",
    link: { label: "Medical billing outsourcing", href: "/services/medical-billing-outsourcing" },
  },
];

export default function WhyChooseUs() {
  const comparison = getService("medical-billing-outsourcing")?.note?.table;
  return (
    <>
      <PageHero
        title="Why practices and suppliers choose Grace Finovation"
        lead="A focused billing partner for US behavioral health practices and DME suppliers. Here is what that means in practice."
        crumbs={[{ name: "Why choose us", path: "/why-choose-us" }]}
      />

      <section className="py-16 md:py-20">
        <div className="container-x">
          <ol className="grid gap-6 md:grid-cols-2">
            {reasons.map((r, i) => (
              <li key={r.title} className="flex gap-5 rounded-[var(--radius-panel)] border border-line p-7">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-navy font-[family-name:var(--font-display)] font-bold text-gold-300">{i + 1}</span>
                <div>
                  <h2 className="text-xl font-semibold leading-snug">{r.title}</h2>
                  <p className="mt-2 leading-relaxed">{r.text}</p>
                  <Link href={r.link.href} className="link-underline mt-3 inline-block text-sm font-semibold">{r.link.label}</Link>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {comparison && (
        <section className="bg-mist py-16 md:py-20" aria-labelledby="compare">
          <div className="container-x">
            <SectionHeading id="compare" title="How we compare" lead="In-house billing, an offshore specialist team and a US billing company can all work. These are the usual differences." />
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
          </div>
        </section>
      )}

      <CtaBand />
    </>
  );
}
