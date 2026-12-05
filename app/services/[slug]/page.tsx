import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, Mail, Phone } from "lucide-react";
import { SERVICES, getService } from "@/lib/services";
import { getPost } from "@/lib/blog";
import { pageMetadata } from "@/lib/seo";
import { serviceSchema } from "@/lib/schema";
import { SITE, mailto } from "@/lib/site";
import JsonLd from "@/components/JsonLd";
import TrustBadges from "@/components/TrustBadges";
import { CtaBand, Faq, PageHero } from "@/components/ui";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return pageMetadata({ title: service.metaTitle, description: service.metaDescription, path: `/services/${service.slug}` });
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const related = service.related.map(getService).filter((s) => s !== undefined);
  const articles = service.articles.map(getPost).filter((p) => p !== undefined);

  return (
    <>
      <PageHero
        title={service.h1}
        lead={service.lead}
        crumbs={[
          { name: "Services", path: "/services" },
          { name: service.name, path: `/services/${service.slug}` },
        ]}
      >
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href={`/contact?topic=assessment&service=${service.slug}`} className="btn-gold">Get a billing assessment</Link>
          <Link href="/contact?topic=consultation" className="btn-outline-light">Talk to our team</Link>
        </div>
        <div className="mt-6">
          <TrustBadges tone="light" />
        </div>
      </PageHero>

      <div className="container-x grid gap-14 py-16 lg:grid-cols-[minmax(0,1fr)_320px] lg:py-20">
        <article className="min-w-0">
          <div className="prose-gf max-w-[68ch]">
            {service.intro.map((p) => (
              <p key={p.slice(0, 32)}>{p}</p>
            ))}
          </div>

          <section className="mt-14" aria-labelledby="includes">
            <h2 id="includes" className="text-[1.7rem] font-bold leading-tight">{service.includesTitle}</h2>
            <ul className="mt-6 grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line sm:grid-cols-2">
              {service.includes.map((item) => (
                <li key={item.title} className="bg-white p-6 sm:[&:last-child:nth-child(odd)]:col-span-2">
                  <h3 className="flex items-start gap-2.5 text-[1.05rem] font-semibold">
                    <Check size={18} className="mt-1 shrink-0 text-gold-ink" aria-hidden="true" />
                    {item.title}
                  </h3>
                  <p className="mt-2 pl-7 text-[0.97rem] leading-relaxed">{item.text}</p>
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-16 grid gap-10 md:grid-cols-2" aria-label="Challenges and solutions">
            <div>
              <h2 className="text-[1.5rem] font-bold leading-tight">Common billing challenges</h2>
              <dl className="mt-6 space-y-5">
                {service.challenges.map((c) => (
                  <div key={c.title} className="border-l-2 border-line pl-4">
                    <dt className="font-semibold text-ink">{c.title}</dt>
                    <dd className="mt-1 leading-relaxed">{c.text}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div>
              <h2 className="text-[1.5rem] font-bold leading-tight">How we solve them</h2>
              <dl className="mt-6 space-y-5">
                {service.approach.map((c) => (
                  <div key={c.title} className="border-l-2 border-gold pl-4">
                    <dt className="font-semibold text-ink">{c.title}</dt>
                    <dd className="mt-1 leading-relaxed">{c.text}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>

          {service.note && (
            <section className="mt-16 rounded-[var(--radius-panel)] bg-mist p-6 md:p-9" aria-labelledby="note">
              <h2 id="note" className="text-[1.5rem] font-bold leading-tight">{service.note.title}</h2>
              <div className="prose-gf mt-4">
                {service.note.paragraphs.map((p) => (
                  <p key={p.slice(0, 32)}>{p}</p>
                ))}
                {service.note.table && (
                  <div className="overflow-x-auto rounded-xl border border-line bg-white">
                    <table>
                      <thead>
                        <tr>{service.note.table.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr>
                      </thead>
                      <tbody>
                        {service.note.table.rows.map((row) => (
                          <tr key={row[0]}>
                            {row.map((cell, i) => (i === 0 ? <th key={i} scope="row" className="!bg-white whitespace-nowrap">{cell}</th> : <td key={i}>{cell}</td>))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
              {service.note.source && (
                <p className="mt-5 text-sm text-muted">
                  Sources:{" "}
                  {service.note.source.map((s, i) => (
                    <span key={s.href}>
                      {i > 0 && "; "}
                      <a href={s.href} target="_blank" rel="noopener noreferrer" className="link-underline">{s.label}</a>
                    </span>
                  ))}
                </p>
              )}
            </section>
          )}

          <section className="mt-16" aria-labelledby="benefits">
            <h2 id="benefits" className="text-[1.5rem] font-bold leading-tight">What you gain</h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {service.benefits.map((b) => (
                <li key={b} className="flex items-start gap-3 rounded-xl border border-line px-4 py-3.5">
                  <span className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-gold-soft text-gold-ink">
                    <Check size={13} strokeWidth={3} aria-hidden="true" />
                  </span>
                  <span className="text-ink">{b}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-16" aria-labelledby="faq">
            <h2 id="faq" className="mb-4 text-[1.5rem] font-bold leading-tight">Frequently asked questions</h2>
            <Faq items={service.faqs} />
          </section>

          {articles.length > 0 && (
            <section className="mt-16" aria-labelledby="reading">
              <h2 id="reading" className="text-[1.5rem] font-bold leading-tight">Further reading</h2>
              <ul className="mt-5 grid gap-4 sm:grid-cols-2">
                {articles.map((post) => (
                  <li key={post.slug}>
                    <Link href={`/blog/${post.slug}`} className="block h-full rounded-[var(--radius-card)] border border-line p-5 hover:border-navy-500">
                      <span className="block font-semibold text-ink">{post.title}</span>
                      <span className="mt-2 block text-sm leading-relaxed text-muted">{post.excerpt}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </article>

        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-[var(--radius-panel)] bg-navy p-6 text-white">
            <h2 className="text-lg font-semibold text-white">Talk to a billing specialist</h2>
            <p className="mt-2 text-sm leading-relaxed text-white/75">
              Tell us about your {service.group === "dme" ? "supply business" : "practice"} and what is holding up your claims. A billing specialist will reply.
            </p>
            <Link href={`/contact?topic=consultation&service=${service.slug}`} className="btn-gold mt-5 w-full">Request a free consultation</Link>
            <ul className="mt-5 space-y-2 text-sm">
              <li>
                <a href={`tel:${SITE.phone}`} className="flex items-center gap-2 text-white/85 hover:text-white">
                  <Phone size={15} aria-hidden="true" /> {SITE.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={mailto(`Inquiry: ${service.name}`)} className="flex items-center gap-2 break-all text-white/85 hover:text-white">
                  <Mail size={15} className="shrink-0" aria-hidden="true" /> Email our team
                </a>
              </li>
            </ul>
          </div>
          <nav aria-label="Related services" className="rounded-[var(--radius-panel)] border border-line p-6">
            <h2 className="text-base font-semibold">Related services</h2>
            <ul className="mt-3 divide-y divide-line">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link href={`/services/${r.slug}`} className="block py-3 text-[0.97rem] font-medium text-harbor hover:underline">
                    {r.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/services" className="block py-3 text-[0.97rem] text-muted hover:underline">All services</Link>
              </li>
            </ul>
          </nav>
        </aside>
      </div>

      <CtaBand />
      <JsonLd
        data={serviceSchema({
          name: service.h1,
          description: service.metaDescription,
          path: `/services/${service.slug}`,
          serviceType: service.serviceType,
        })}
      />
    </>
  );
}
