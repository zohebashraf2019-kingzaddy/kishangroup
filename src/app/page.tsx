import Link from "next/link";
import { HomeHero } from "@/components/home/HomeHero";
import { ExpandingImage } from "@/components/home/ExpandingImage";
import { BrandStrip, ClosingCta, SectionHeading, SplitFeature, StatsBand } from "@/components/sections";
import { PropertyCard } from "@/components/portfolio/PropertyCard";
import { PortfolioMap } from "@/components/portfolio/PortfolioMap";
import { Reveal, GoldLine } from "@/components/motion";
import { media } from "@/lib/media";
import { publishedProperties } from "@/data/properties";
import { values } from "@/data/content";

export default function Home() {
  const featured = ["aiden-by-best-western-south-reno", "baranof-hotel-bw-signature-collection", "four-points-by-sheraton-anchorage-downtown"]
    .map((s) => publishedProperties.find((p) => p.slug === s))
    .filter((p) => p !== undefined);

  return (
    <>
      <HomeHero />

      {/* 2 — Corporate introduction */}
      <SplitFeature
        image={media.baranof}
        eyebrow="Who We Are"
        lines={["Rooted in Family.", "Built on Excellence."]}
        body={
          <>
            <p>
              Headquartered in Reno, Nevada, The Kishan Group is a family company that manages and develops hotels — from premium select-service properties to lifestyle hotels — from Alaska to the Gulf Coast.
            </p>
            <p>
              The company is named after Kishan Gosal. Three of his grandsons founded it, and family remains its first priority: in how the company is run, and in the work-life environment it builds for its team members.
            </p>
            <p>
              Through agreements with premium brands licensed by Marriott, Hilton, Radisson and Best Western, The Kishan Group puts the guest first at every property it operates.
            </p>
          </>
        }
        cta={{ label: "Discover Our Heritage", href: "/about" }}
      />

      {/* 3 — Statistics */}
      <StatsBand />

      {/* 4 — Brands */}
      <BrandStrip />

      {/* 5 — Featured portfolio */}
      <section className="bg-ivory-2 py-24 md:py-36">
        <div className="container-lux">
          <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
            <SectionHeading eyebrow="Featured Portfolio" lines={["Distinguished", "Destinations."]} />
            <Reveal>
              <Link href="/portfolio" className="btn btn-outline">View All Properties <span aria-hidden>→</span></Link>
            </Reveal>
          </div>
          <ul className="mt-16 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((p, i) => (
              <Reveal as="li" key={p.slug} delay={i * 0.12}>
                <PropertyCard p={p} />
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* 6 — National map */}
      <section className="relative overflow-hidden bg-navy py-24 text-ivory grain md:py-36">
        <div className="container-lux">
          <SectionHeading
            dark
            eyebrow="National Footprint"
            lines={["From Alaska", "to the Gulf Coast."]}
            intro="Hotels and commercial property across four states — explore where The Kishan Group operates."
          />
          <div className="mt-16">
            <PortfolioMap properties={publishedProperties} />
          </div>
        </div>
      </section>

      {/* 7 — Hospitality */}
      <SplitFeature
        image={media.fpJuneauLobby}
        eyebrow="Hospitality Management"
        lines={["Hospitality Beyond", "Expectations."]}
        body={
          <p>
            The Kishan Group manages and develops market-leading hotels under premium brand agreements. Its customer-first care concept is built to deliver consistent performance and genuine service across every property in the portfolio.
          </p>
        }
        cta={{ label: "Our Hospitality Approach", href: "/hospitality" }}
        reverse
      />

      {/* 8 — Real estate */}
      <SplitFeature
        dark
        image={media.bayfront}
        eyebrow="Real Estate & Development"
        lines={["Creating Value.", "Building for Generations."]}
        body={
          <p>
            Beyond hotel operations, the company develops new hospitality projects — including Hotel Bayfront in Corpus Christi — and holds commercial property in Reno, including Lakeside Executive Suites.
          </p>
        }
        cta={{ label: "Explore Real Estate Opportunities", href: "/real-estate" }}
      />

      {/* 9 — Signature expanding image */}
      <ExpandingImage image={media.fourPointsJuneau} eyebrow="Built to Endure" lines={["Places worth", "returning to."]} />

      {/* 10 — Legacy & values */}
      <section className="bg-ivory py-24 md:py-36">
        <div className="container-lux grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Family Legacy"
              lines={["A Family Legacy.", "An Enduring Vision."]}
              intro="As a family company, The Kishan Group recognizes the paramount importance of what family means — and carries that into how it treats guests, team members and partners."
            />
            <Reveal delay={0.3}>
              <Link href="/about" className="btn btn-outline mt-10">Read Our Story</Link>
            </Reveal>
          </div>
          <ul className="grid gap-px self-end bg-charcoal/15 sm:grid-cols-2 lg:col-span-6 lg:col-start-7">
            {values.map((v, i) => (
              <Reveal as="li" key={v.title} delay={i * 0.06} className="bg-ivory p-8">
                <span className="text-[0.6rem] font-semibold tracking-[0.24em] text-gold">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 font-serif text-3xl text-navy">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal/70">{v.body}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* 11 — Leadership preview */}
      <section className="bg-ivory-2 py-24 md:py-32">
        <div className="container-lux grid items-end gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="Leadership"
              lines={["Led by the Next", "Generation."]}
              intro="Founded by three grandsons of Kishan Gosal, The Kishan Group remains family-owned and family-led."
            />
          </div>
          <Reveal className="lg:col-span-4 lg:col-start-9">
            <GoldLine className="mb-8 w-20" />
            <Link href="/leadership" className="btn btn-dark">Meet Our Leadership</Link>
          </Reveal>
        </div>
      </section>

      {/* 12 — Partnership */}
      <section className="relative overflow-hidden bg-navy py-24 text-ivory md:py-32">
        <div className="container-lux grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <SectionHeading
              dark
              eyebrow="Partnerships"
              lines={["Building the Future,", "Together."]}
              intro="The Kishan Group welcomes conversations about hospitality partnerships, property acquisitions, development, commercial leasing and vendor relationships."
            />
          </div>
          <Reveal className="lg:col-span-4 lg:col-start-9" delay={0.2}>
            <ul className="space-y-4 border-l border-gold/40 pl-8 text-sm tracking-[0.12em] text-ivory/75 uppercase">
              <li>Hospitality Partnerships</li>
              <li>Property Acquisition</li>
              <li>Real Estate Development</li>
              <li>Commercial Leasing</li>
              <li>Vendor Partnerships</li>
            </ul>
            <Link href="/partner" className="btn btn-gold mt-10">Partner With Us</Link>
          </Reveal>
        </div>
      </section>

      {/* 14 — Careers */}
      <SplitFeature
        image={media.fpJuneauFrontDesk}
        eyebrow="Careers"
        lines={["Build Your Future", "With Us."]}
        body={
          <p>
            The Kishan Group is hiring across multiple departments. It offers a growth platform where team members can pursue fulfilling careers — in a culture built on teamwork, innovation and a relentless pursuit of excellence.
          </p>
        }
        cta={{ label: "Apply Online", href: "/careers" }}
      />

      {/* 15 — Closing CTA */}
      <ClosingCta image={media.westonInn} />
    </>
  );
}
