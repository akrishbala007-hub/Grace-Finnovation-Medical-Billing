import type { Metadata } from "next";
import Link from "next/link";
import { POSTS, readingMinutes } from "@/lib/blog";
import { pageMetadata } from "@/lib/seo";
import { CtaBand, PageHero } from "@/components/ui";

export const metadata: Metadata = pageMetadata({
  title: "Medical Billing Insights & Guides",
  description:
    "Practical guides on DME, mastectomy and compression garment billing, behavioral health billing, AR follow-up and clean claims.",
  path: "/blog",
});

const fmt = (d: string) =>
  new Date(`${d}T00:00:00Z`).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });

export default function BlogIndex() {
  const [lead, ...rest] = POSTS;
  return (
    <>
      <PageHero
        title="Insights on medical billing"
        lead="Practical guides for DME suppliers, behavioral health practices and practice managers. Every payer rule we mention links to its source."
        crumbs={[{ name: "Insights", path: "/blog" }]}
      />
      <section className="py-16 md:py-20">
        <div className="container-x">
          <Link href={`/blog/${lead.slug}`} className="group grid gap-6 rounded-[var(--radius-panel)] border border-line p-7 hover:border-navy-500 md:grid-cols-[1fr_2fr] md:p-10">
            <div className="text-sm text-muted">
              <p className="font-semibold text-gold-ink">{lead.category}</p>
              <p className="mt-1">{fmt(lead.published)}, {readingMinutes(lead)} min read</p>
            </div>
            <div>
              <h2 className="text-[1.7rem] font-bold leading-tight group-hover:text-harbor md:text-[2rem]">{lead.title}</h2>
              <p className="mt-3 text-lg leading-relaxed">{lead.excerpt}</p>
            </div>
          </Link>

          <ul className="mt-10 grid gap-x-10 gap-y-2 md:grid-cols-2">
            {rest.map((post) => (
              <li key={post.slug} className="border-b border-line">
                <Link href={`/blog/${post.slug}`} className="group block py-7">
                  <p className="text-sm text-muted">
                    <span className="font-semibold text-gold-ink">{post.category}</span>, {readingMinutes(post)} min read
                  </p>
                  <h2 className="mt-2 text-xl font-semibold leading-snug group-hover:text-harbor">{post.title}</h2>
                  <p className="mt-2 leading-relaxed">{post.excerpt}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
