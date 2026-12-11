import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { ClosingCta, NumberedList, SectionHeading, SplitFeature } from "@/components/sections";
import { PropertyCard } from "@/components/portfolio/PropertyCard";
import { Reveal } from "@/components/motion";
import { media } from "@/lib/media";
import { realEstateFocus } from "@/data/content";
import { publishedProperties } from "@/data/properties";

export const metadata: Metadata = {
  title: "Real Estate — Commercial Real Estate in Reno, Nevada",
  description: "Executive office space and commercial real estate from The Kishan Group, including Lakeside Executive Suites in Reno, Nevada.",
  alternates: { canonical: "/real-estate" },
};

export default function RealEstatePage() {
  const commercial = publishedProperties.filter((p) => p.category === "Commercial Real Estate");
  return (
    <>
      <PageHero
        eyebrow="Real Estate"
        lines={["Creating Value.", "Building for Generations."]}
        intro="Alongside its hotels, The Kishan Group holds commercial property in Reno and takes a long-term view of every asset it owns."
        image={media.officeTowers}
        crumbs={[{ label: "Real Estate", href: "/real-estate" }]}
      />

      <section className="bg-ivory py-24 md:py-36">
        <div className="container-lux">
          <SectionHeading eyebrow="Focus Areas" lines={["Property With", "Purpose."]} />
          <div className="mt-16">
            <NumberedList items={realEstateFocus} />
          </div>
        </div>
      </section>

      <section className="bg-ivory-2 py-24 md:py-32">
        <div className="container-lux grid gap-14 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Commercial Holdings"
              lines={["Executive Space", "in Reno."]}
              intro="Lakeside Executive Suites offers office space in southwest Reno. Contact the corporate team for current availability."
            />
            <Reveal delay={0.2}>
              <Link href="/partner" className="btn btn-dark mt-10">Explore Real Estate Opportunities</Link>
            </Reveal>
          </div>
          <ul className="grid gap-8 lg:col-span-6 lg:col-start-7">
            {commercial.map((p) => (
              <Reveal as="li" key={p.slug}><PropertyCard p={p} /></Reveal>
            ))}
          </ul>
        </div>
      </section>

      <SplitFeature
        dark
        image={media.officeInterior}
        eyebrow="Leasing & Acquisitions"
        lines={["Let’s Talk", "Opportunity."]}
        body={<p>Owners, brokers and businesses are welcome to reach out about commercial leasing or properties that may fit The Kishan Group’s long-term approach.</p>}
        cta={{ label: "Start an Inquiry", href: "/partner" }}
      />

      <ClosingCta image={media.architecture} />
    </>
  );
}
