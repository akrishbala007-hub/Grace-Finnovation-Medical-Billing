import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { POSTS, getPost, readingMinutes } from "@/lib/blog";
import { getService } from "@/lib/services";
import { pageMetadata } from "@/lib/seo";
import { articleSchema } from "@/lib/schema";
import { SITE } from "@/lib/site";
import JsonLd from "@/components/JsonLd";
import { RichText } from "@/components/RichText";
import { Breadcrumbs, CtaBand } from "@/components/ui";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return pageMetadata({
    title: post.metaTitle,
    description: post.description,
    path: `/blog/${post.slug}`,
    type: "article",
    publishedTime: post.published,
    modifiedTime: post.updated,
  });
}

const fmt = (d: string) =>
  new Date(`${d}T00:00:00Z`).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const services = post.services.map(getService).filter((s) => s !== undefined);
  const more = POSTS.filter((p) => p.slug !== post.slug && p.category === post.category).slice(0, 2);

  return (
    <>
      <article className="py-12 md:py-16">
        <header className="container-x max-w-[820px]">
          <Breadcrumbs items={[{ name: "Insights", path: "/blog" }, { name: post.title, path: `/blog/${post.slug}` }]} />
          <p className="mt-8 text-sm font-semibold text-gold-ink">{post.category}</p>
          <h1 className="mt-2 text-[2.1rem] font-bold leading-[1.15] md:text-[2.75rem]">{post.title}</h1>
          <p className="mt-4 text-lg leading-relaxed">{post.description}</p>
          <p className="mt-5 border-b border-line pb-6 text-sm text-muted">
            By {SITE.name}. Published <time dateTime={post.published}>{fmt(post.published)}</time>, {readingMinutes(post)} min read.
          </p>
        </header>
        <div className="container-x prose-gf mt-8 max-w-[820px]">
          <RichText blocks={post.body} />
          <p className="!mt-10 text-sm text-muted">
            This article is general information, not legal or payer-specific advice. Payer policies change; check the current policy for your patient&apos;s plan.
          </p>
        </div>

        <aside className="container-x mt-12 max-w-[820px]">
          <div className="rounded-[var(--radius-panel)] bg-mist p-6 md:p-8">
            <h2 className="text-lg font-semibold">Related services</h2>
            <ul className="mt-3 flex flex-wrap gap-3">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="inline-block rounded-full border border-line bg-white px-4 py-2 text-sm font-medium text-harbor hover:border-navy-500">
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
            {more.length > 0 && (
              <>
                <h2 className="mt-8 text-lg font-semibold">Keep reading</h2>
                <ul className="mt-3 space-y-2">
                  {more.map((p) => (
                    <li key={p.slug}>
                      <Link href={`/blog/${p.slug}`} className="link-underline">{p.title}</Link>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </aside>
      </article>
      <CtaBand />
      <JsonLd
        data={articleSchema({
          title: post.title,
          description: post.description,
          path: `/blog/${post.slug}`,
          datePublished: post.published,
          dateModified: post.updated,
          author: SITE.name,
        })}
      />
    </>
  );
}
