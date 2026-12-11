import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { BrandStrip, ClosingCta, NumberedList, SectionHeading, SplitFeature } from "@/components/sections";
import { PropertyCard } from "@/components/portfolio/PropertyCard";
import { Reveal } from "@/components/motion";
import { media } from "@/lib/media";
import { hospitalityCapabilities } from "@/data/content";
import { publishedProperties } from "@/data/properties";

export const metadata: Metadata = {
  title: "Hospitality Management — Hotel Management Company in Reno, Nevada",
  description:
    "The Kishan Group manages and develops premium select-service and lifestyle hotels under brands licensed by Marriott, Hilton, Radisson and Best Western.",
  alternates: { canonical: "/hospitality" },
};

export default function HospitalityPage() {
  const hotels = publishedProperties.filter((p) => p.category === "Hospitality" && p.status === "Operating");
  return (
    <>
      <PageHero
        eyebrow="Hospitality Management"
        lines={["Hospitality Beyond", "Expectations."]}
        intro="Premium select-service and lifestyle hotels, managed with one customer-first standard from Alaska to Nevada."
        image={media.fpJuneauLobby}
        crumbs={[{ label: "Hospitality", href: "/hospitality" }]}
      />

      <section className="bg-ivory py-24 md:py-36">
        <div className="container-lux">
          <SectionHeading
            eyebrow="What We Do"
            lines={["Management Built", "Around the Guest."]}
            intro="The Kishan Group manages and develops market-leading hotels — and believes in delivering the very best in customer service to its guests."
          />
          <div className="mt-16">
            <NumberedList items={hospitalityCapabilities} />
          </div>
        </div>
      </section>

      <SplitFeature
        dark
        image={media.fpJuneauKing}
        eyebrow="Customer-First Care"
        lines={["One Standard,", "Every Property."]}
        body={
          <>
            <p>The company’s customer-first care concept is designed to ensure consistent performance throughout every property it operates — whether a lifestyle hotel in Reno or a downtown hotel in Juneau.</p>
            <p>That consistency is matched by investment in people: a growth platform where team members can pursue fulfilling careers.</p>
          </>
        }
        cta={{ label: "Careers in Hospitality", href: "/careers" }}
      />

      <BrandStrip />

      <section className="bg-ivory-2 py-24 md:py-32">
        <div className="container-lux">
          <SectionHeading eyebrow="Our Hotels" lines={["Operating Hotels."]} />
          <ul className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {hotels.map((p, i) => (
              <Reveal as="li" key={p.slug} delay={(i % 3) * 0.1}>
                <PropertyCard p={p} />
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <ClosingCta image={media.aidenPool} />
    </>
  );
}
