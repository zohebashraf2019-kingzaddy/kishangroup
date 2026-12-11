import { PageHero } from "@/components/PageHero";

export function LegalPage({ title, updated, children }: { title: string; updated: string; children: React.ReactNode }) {
  return (
    <>
      <PageHero eyebrow="Legal" lines={[title]} crumbs={[]} short />
      <section className="bg-ivory py-20 md:py-28">
        <div className="container-lux max-w-3xl">
          <p className="field-label">Last updated {updated}</p>
          <div className="mt-10 space-y-6 text-[1.02rem] leading-relaxed text-charcoal/80 [&_h2]:mt-12 [&_h2]:font-serif [&_h2]:text-3xl [&_h2]:text-navy [&_a]:underline">
            {children}
          </div>
          <p className="mt-16 border-t border-charcoal/15 pt-6 text-xs text-charcoal/50">
            Template text prepared for review — have counsel approve before launch.
          </p>
        </div>
      </section>
    </>
  );
}
