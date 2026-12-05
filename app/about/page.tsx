import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Linkedin } from "lucide-react";
import { CtaBand, PageHero } from "@/components/ui";
import { pageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "About Grace Finovation Medical Billing",
  description:
    "About Grace Finovation Medical Billing (formerly Grace Finnovation): an offshore billing and RCM company in Coimbatore, India, for US providers.",
  path: "/about",
});

const facts: [string, React.ReactNode][] = [
  ["Official name", SITE.name],
  ["Earlier spelling", "Grace Finnovation Medical Billing"],
  ["Website", <Link key="w" href="/" className="link-underline">gracefinovationmedicalbilling.com</Link>],
  ["Earlier website", SITE.formerDomain],
  ["Registration", "MSME enterprise, India, registered as Grace Finovation Medical Billing"],
  ["Location", `${SITE.address.city}, ${SITE.address.region}, ${SITE.address.countryName}`],
  ["Clients", "US healthcare providers and DME suppliers, served remotely"],
  ["Contact", <a key="e" href={`mailto:${SITE.email}`} className="link-underline break-all">{SITE.email}</a>],
];

const principles = [
  { title: "Specialty first", text: "We concentrate on behavioral health, DME, mastectomy and compression garment billing, where specialty rules decide whether a claim is paid." },
  { title: "Your systems, your data", text: "We work inside your billing software, clearinghouse and payer portals with individual user accounts, under a HIPAA business associate agreement." },
  { title: "Sources over slogans", text: "Our advice on codes, modifiers and documentation points back to the payer policy it comes from." },
  { title: "Numbers you can check", text: "Reports start from your own baseline, so you can see what changed after we started." },
];

export default function About() {
  return (
    <>
      <PageHero
        title="About Grace Finovation Medical Billing"
        lead="We are a medical billing and revenue cycle management company in Coimbatore, India, working for US behavioral health practices, DME suppliers and medical practices."
        crumbs={[{ name: "About", path: "/about" }]}
      />

      <section className="py-16 md:py-20">
        <div className="container-x grid gap-14 lg:grid-cols-[1.5fr_1fr]">
          <div className="prose-gf max-w-[68ch]">
            <h2 className="!mt-0">Who we are</h2>
            <p>
              Grace Finovation Medical Billing handles the billing work that keeps a practice or supply business paid:
              insurance verification, coding, claim submission, payment posting, AR follow-up, denial management and
              provider credentialing.
            </p>
            <p>
              Our specialization is billing with detailed payer rules. For DME suppliers and post-mastectomy boutiques,
              that means mastectomy bras, breast prostheses, compression garments and the Medicare lymphedema benefit.
              For therapists and behavioral health practices, it means carve-out payers, time-based psychotherapy codes,
              authorizations and credentialing.
            </p>
            <p>
              Our team works from Coimbatore, Tamil Nadu. We serve clients in the United States remotely, working inside
              their systems, and we have a US phone line for client calls.
            </p>
            <h2>Our name</h2>
            <p>
              The company was earlier written as <strong>Grace Finnovation Medical Billing</strong>, with two n&apos;s,
              and used the domain {SITE.formerDomain}. Its official name is now <strong>Grace Finovation Medical
              Billing</strong>, the name under which it is registered as an MSME in India, and its website is
              gracefinovationmedicalbilling.com. Both spellings refer to this medical billing company.
            </p>
            <p>
              Other businesses use similar names. This website covers only Grace Finovation Medical Billing and its
              medical billing and revenue cycle services.
            </p>
          </div>

          <aside className="self-start rounded-[var(--radius-panel)] border border-line p-7">
            <h2 className="text-lg font-semibold">Company details</h2>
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

      <section className="bg-mist py-16 md:py-20" aria-labelledby="leadership">
        <div className="container-x grid items-center gap-12 md:grid-cols-[300px_1fr]">
          <div className="relative mx-auto w-full max-w-[300px] overflow-hidden rounded-[var(--radius-panel)] border border-line bg-white">
            <Image
              src="/images/balakrishnan-gunasekaran.jpg"
              alt="Balakrishnan Gunasekaran, CEO of Grace Finovation Medical Billing"
              width={640}
              height={800}
              sizes="300px"
              className="h-auto w-full"
            />
          </div>
          <div className="max-w-[62ch]">
            <h2 id="leadership" className="text-[1.85rem] font-bold leading-tight md:text-[2.2rem]">Leadership</h2>
            <p className="mt-5 font-[family-name:var(--font-display)] text-xl font-semibold text-ink">Balakrishnan Gunasekaran</p>
            <p className="text-muted">Chief Executive Officer</p>
            <p className="mt-4 text-lg leading-relaxed">
              Balakrishnan (Bala) leads Grace Finovation&apos;s client work. His focus is behavioral health billing and
              DME garment billing, the areas where small practices and suppliers most often lose revenue to specialty
              payer rules. He writes regularly about behavioral health revenue cycle work on LinkedIn.
            </p>
            <a
              href={SITE.linkedinCeo}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 font-semibold text-harbor hover:underline"
            >
              <Linkedin size={18} aria-hidden="true" /> Bala on LinkedIn
            </a>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20" aria-labelledby="how">
        <div className="container-x">
          <h2 id="how" className="text-[1.85rem] font-bold leading-tight md:text-[2.2rem]">How we work</h2>
          <dl className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-2">
            {principles.map((p) => (
              <div key={p.title} className="border-t-2 border-gold pt-4">
                <dt className="font-[family-name:var(--font-display)] text-lg font-semibold text-ink">{p.title}</dt>
                <dd className="mt-2 max-w-[56ch] leading-relaxed">{p.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <CtaBand title="Talk to us about your billing" />
    </>
  );
}
