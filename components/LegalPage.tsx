import { PageHero } from "./ui";

export default function LegalPage({ title, path, updated, children }: { title: string; path: string; updated: string; children: React.ReactNode }) {
  return (
    <>
      <PageHero title={title} crumbs={[{ name: title, path }]} />
      <section className="py-14 md:py-16">
        <div className="container-x prose-gf max-w-[760px]">
          <p className="text-sm text-muted">Last updated: {updated}</p>
          {children}
        </div>
      </section>
    </>
  );
}
