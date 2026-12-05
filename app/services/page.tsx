import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BH_SERVICES, CORE_SERVICES, DME_SERVICES, SERVICES } from "@/lib/services";
import { pageMetadata } from "@/lib/seo";
import { CtaBand, PageHero } from "@/components/ui";
import JsonLd from "@/components/JsonLd";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Medical Billing & RCM Services",
  description:
    "DME, mastectomy and compression garment billing, behavioral health billing, RCM, AR follow-up, denials, VOB and credentialing from Grace Finovation.",
  path: "/services",
});

// Earlier versions of the site linked to anchors on this page (#rcm, #ar ...). Keep them landing on the right card.
const legacyAnchors: Record<string, string> = {
  "revenue-cycle-management": "rcm",
  "insurance-verification": "insurance",
  "ar-follow-up-denial-management": "ar",
  "medical-billing": "coding",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="Medical billing and revenue cycle services"
        lead="Choose the part of the revenue cycle you need help with, or hand us all of it. Each service below has its own page with what is included and how we work."
        crumbs={[{ name: "Services", path: "/services" }]}
      />

      <section className="py-16 md:py-20">
        <div className="container-x">
          <h2 className="max-w-2xl text-[1.8rem] font-bold leading-tight md:text-[2.2rem]">DME, mastectomy and compression garment billing</h2>
          <p className="mt-3 max-w-2xl text-lg leading-relaxed">
            Our specialty for DMEPOS suppliers and post-mastectomy boutiques.
          </p>
          <ul className="mt-8 grid gap-5 md:grid-cols-3">
            {DME_SERVICES.map((s) => (
              <li key={s.slug} id={s.slug === "dme-billing" ? "dme" : undefined}>
                <Link
                  href={`/services/${s.slug}`}
                  className="group flex h-full flex-col rounded-[var(--radius-panel)] bg-navy p-7 text-white hover:bg-navy-700"
                >
                  <span className="flex items-start justify-between gap-4">
                    <span className="font-[family-name:var(--font-display)] text-xl font-semibold">{s.name}</span>
                    <ArrowUpRight size={20} className="shrink-0 text-gold-300" aria-hidden="true" />
                  </span>
                  <span className="mt-3 leading-relaxed text-white/75">{s.cardText}</span>
                </Link>
              </li>
            ))}
          </ul>

          <h2 className="mt-20 max-w-2xl text-[1.8rem] font-bold leading-tight md:text-[2.2rem]">Behavioral health billing</h2>
          <p className="mt-3 max-w-2xl text-lg leading-relaxed">For therapists, group practices and substance use disorder programs.</p>
          <ul className="mt-8 grid gap-5 md:grid-cols-2">
            {BH_SERVICES.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="group flex h-full flex-col rounded-[var(--radius-panel)] border border-line bg-mist p-7 hover:border-navy-500">
                  <span className="flex items-start justify-between gap-4">
                    <span className="font-[family-name:var(--font-display)] text-xl font-semibold text-ink group-hover:text-harbor">{s.name}</span>
                    <ArrowUpRight size={20} className="shrink-0 text-gold-ink" aria-hidden="true" />
                  </span>
                  <span className="mt-3 leading-relaxed">{s.cardText}</span>
                </Link>
              </li>
            ))}
          </ul>

          <h2 className="mt-20 max-w-2xl text-[1.8rem] font-bold leading-tight md:text-[2.2rem]">Billing and revenue cycle services</h2>
          <p className="mt-3 max-w-2xl text-lg leading-relaxed">For behavioral health practices, DME suppliers and medical practices.</p>
          <ul className="mt-8 divide-y divide-line border-y border-line">
            {CORE_SERVICES.map((s) => (
              <li key={s.slug} id={legacyAnchors[s.slug]}>
                <Link href={`/services/${s.slug}`} className="group grid gap-2 py-6 md:grid-cols-[320px_1fr_auto] md:items-center md:gap-8">
                  <span className="font-[family-name:var(--font-display)] text-lg font-semibold text-ink group-hover:text-harbor">{s.name}</span>
                  <span className="leading-relaxed">{s.cardText}</span>
                  <ArrowUpRight size={20} className="hidden text-muted group-hover:text-harbor md:block" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Grace Finovation Medical Billing services",
          itemListElement: SERVICES.map((s, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: s.name,
            url: absoluteUrl(`/services/${s.slug}`),
          })),
        }}
      />
    </>
  );
}
