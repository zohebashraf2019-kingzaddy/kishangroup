import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { ClosingCta, SectionHeading, SplitFeature } from "@/components/sections";
import { Reveal } from "@/components/motion";
import { media } from "@/lib/media";

export const metadata: Metadata = {
  title: "Investment & Development — Hotel Development",
  description: "The Kishan Group develops hotels in partnership with premium brands, including Hotel Bayfront in Corpus Christi, Texas.",
  alternates: { canonical: "/development" },
};

const steps = [
  { t: "Identify", b: "Markets and sites where a well-run hotel can serve guests and its community for decades." },
  { t: "Partner", b: "Brand agreements with premium hospitality brands that fit the location and the guest." },
  { t: "Develop", b: "Delivery of the project from planning through opening, with operations in mind from day one." },
  { t: "Operate", b: "Long-term management under the company’s customer-first standard." },
];

export default function DevelopmentPage() {
  return (
    <>
      <PageHero
        eyebrow="Investment & Development"
        lines={["Developing the", "Next Generation of Hotels."]}
        intro="The Kishan Group is both operator and developer — creating new hotels and growing a portfolio built for the long term."
        image={media.architecture}
        crumbs={[{ label: "Investment & Development", href: "/development" }]}
      />

      <section className="bg-ivory py-24 md:py-36">
        <div className="container-lux">
          <SectionHeading eyebrow="Our Approach" lines={["From First Look", "to Front Desk."]} />
          <ol className="mt-16 grid gap-px bg-charcoal/15 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <Reveal as="li" key={s.t} delay={i * 0.1} className="bg-ivory p-8 lg:p-10">
                <span className="display text-6xl text-gold">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-6 font-serif text-3xl text-navy">{s.t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-charcoal/70">{s.b}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <SplitFeature
        dark
        image={media.heroTower}
        eyebrow="In Development"
        lines={["Hotel Bayfront,", "Corpus Christi."]}
        body={<p>Located at 601 N Water St in downtown Corpus Christi, Texas, Hotel Bayfront is listed by The Kishan Group as coming soon — extending the portfolio to the Gulf Coast.</p>}
        cta={{ label: "View Project", href: "/portfolio/hotel-bayfront-corpus-christi" }}
      />

      <section className="bg-ivory-2 py-20">
        <div className="container-lux grid gap-8 md:grid-cols-12 md:items-center">
          <Reveal className="md:col-span-8">
            <p className="font-serif text-3xl leading-snug text-navy md:text-4xl">
              Have a site, a hotel or a development opportunity to discuss? The development team reviews every serious inquiry.
            </p>
          </Reveal>
          <Reveal className="md:col-span-3 md:col-start-10" delay={0.1}>
            <Link href="/partner" className="btn btn-dark">Submit an Opportunity</Link>
          </Reveal>
        </div>
        <p className="container-lux mt-10 text-xs text-charcoal/50">
          The Kishan Group is a privately held company. Nothing on this website is an offer to sell, or a solicitation of an offer to buy, any security or investment product.
        </p>
      </section>

      <ClosingCta image={media.hotelExterior} />
    </>
  );
}
