import Link from "next/link";
import { ChevronRight } from "lucide-react";
import JsonLd from "./JsonLd";
import { breadcrumbSchema } from "@/lib/schema";

/** Visible breadcrumb trail plus matching BreadcrumbList structured data. */
export function Breadcrumbs({ items, tone = "light" }: { items: { name: string; path: string }[]; tone?: "light" | "dark" }) {
  const all = [{ name: "Home", path: "/" }, ...items];
  const base = tone === "dark" ? "text-white/65" : "text-muted";
  const current = tone === "dark" ? "text-white" : "text-ink";
  return (
    <>
      <nav aria-label="Breadcrumb" className={`text-sm ${base}`}>
        <ol className="flex flex-wrap items-center gap-1.5">
          {all.map((item, i) => {
            const last = i === all.length - 1;
            return (
              <li key={item.path} className="flex items-center gap-1.5">
                {last ? (
                  <span aria-current="page" className={current}>{item.name}</span>
                ) : (
                  <>
                    <Link href={item.path} className="hover:underline">{item.name}</Link>
                    <ChevronRight size={14} aria-hidden="true" />
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
      <JsonLd data={breadcrumbSchema(all)} />
    </>
  );
}

/** Dark page header used by inner pages. */
export function PageHero({
  title,
  lead,
  crumbs,
  children,
}: {
  title: string;
  lead?: string;
  crumbs: { name: string; path: string }[];
  children?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-navy text-white">
      <HeroBackdrop />
      <div className="container-x relative py-14 md:py-20">
        <Breadcrumbs items={crumbs} tone="dark" />
        <h1 className="mt-6 max-w-3xl text-[2.1rem] font-bold leading-[1.12] text-white md:text-[3rem]">{title}</h1>
        {lead && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/80">{lead}</p>}
        {children}
      </div>
    </section>
  );
}

/** Quiet navy backdrop: a faint claim-form grid and one gold glow. No motion. */
export function HeroBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <div className="absolute inset-0 bg-[linear-gradient(180deg,#0f2a4d_0%,#0a1b33_100%)]" />
      <div className="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(rgba(255,255,255,0.9)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.9)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:linear-gradient(90deg,transparent,black_40%,black)]" />
      <div className="absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(212,167,44,0.22),transparent_65%)]" />
    </div>
  );
}

export function SectionHeading({ title, lead, align = "left", id }: { title: string; lead?: string; align?: "left" | "center"; id?: string }) {
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <h2 id={id} className="text-[1.85rem] font-bold leading-tight md:text-[2.35rem]">{title}</h2>
      {lead && <p className="mt-4 text-lg leading-relaxed text-body">{lead}</p>}
    </div>
  );
}

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="faq border-t border-line">
      {items.map((item) => (
        <details key={item.q}>
          <summary>{item.q}</summary>
          <div>{item.a}</div>
        </details>
      ))}
    </div>
  );
}

/** Closing call to action shared by most pages. */
export function CtaBand({
  title = "Find out where your claims are getting stuck",
  lead = "Send us a short note about your practice or supply business. We will review a sample of your denials and aging AR and tell you what we would fix first. There is no charge for the assessment.",
}: {
  title?: string;
  lead?: string;
}) {
  return (
    <section className="bg-white py-20">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-[28px] bg-navy px-6 py-12 text-white md:px-14 md:py-16">
          <HeroBackdrop />
          <div className="relative grid gap-8 md:grid-cols-[1.5fr_1fr] md:items-end">
            <div>
              <h2 className="text-[1.8rem] font-bold leading-tight text-white md:text-[2.3rem]">{title}</h2>
              <p className="mt-4 max-w-xl text-lg leading-relaxed text-white/80">{lead}</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row md:flex-col md:items-stretch">
              <Link href="/contact?topic=assessment" className="btn-gold">Get a billing assessment</Link>
              <Link href="/contact?topic=consultation" className="btn-outline-light">Request a free consultation</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
