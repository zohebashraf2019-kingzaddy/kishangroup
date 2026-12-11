import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { ClosingCta, SectionHeading, StatsBand } from "@/components/sections";
import { Reveal, GoldLine } from "@/components/motion";
import { SmartImage } from "@/components/SmartImage";
import { media } from "@/lib/media";
import { timeline, values } from "@/data/content";

export const metadata: Metadata = {
  title: "About Us — A Family Legacy",
  description:
    "Named for Kishan Gosal and founded by three of his grandsons, The Kishan Group is a family-owned hotel management and development company headquartered in Reno, Nevada.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About The Kishan Group"
        lines={["A Family Legacy.", "An Enduring Vision."]}
        intro="Named after their grandfather, Kishan Gosal, three of his grandsons founded The Kishan Group — a hotel management and development company now operating premium select-service and lifestyle hotels from Alaska to Texas."
        image={media.baranof}
        crumbs={[{ label: "About Us", href: "/about" }]}
      />

      <section className="bg-ivory py-24 md:py-36">
        <div className="container-lux grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="The Name" lines={["Inspired by", "Kishan Gosal."]} />
          </div>
          <Reveal className="space-y-6 text-lg leading-relaxed text-charcoal/80 lg:col-span-6 lg:col-start-7" delay={0.15}>
            <p className="font-serif text-3xl leading-snug text-navy md:text-4xl">
              “As a family company, we recognize the paramount importance of what family means.”
            </p>
            <GoldLine className="w-20" />
            <p>
              The Kishan Group carries the name of the founders’ grandfather, Kishan Gosal. Today the company is emerging as a leading hotel management and development company, operating award-winning premium select-service and lifestyle hotels.
            </p>
            <p>
              It manages and develops market-leading hotels under agreements with premium brands licensed by Marriott, Hilton, Radisson and Best Western — and it believes in delivering the very best in customer service to every guest. Its customer-first care concept ensures consistent performance throughout all properties.
            </p>
            <p>
              The company embraces opportunity and creating value for its stakeholders, while remaining humble, respectful and dedicated to all associated with it — and committed to making family the number one priority while building a sustainable, healthy work-life environment.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Timeline */}
      <section className="relative bg-navy py-24 text-ivory grain md:py-36">
        <div className="container-lux">
          <SectionHeading dark eyebrow="Our Journey" lines={["Generations in", "the Making."]} />
          <ol className="relative mt-20">
            <span aria-hidden className="absolute top-0 bottom-0 left-[7px] w-px bg-gold/25 md:left-1/2" />
            {timeline.map((t, i) => (
              <li key={t.title} className={`relative mb-16 pl-12 md:mb-24 md:w-1/2 md:pl-0 ${i % 2 ? "md:ml-auto md:pl-16" : "md:pr-16 md:text-right"}`}>
                <span aria-hidden className={`absolute top-2 left-0 h-[15px] w-[15px] rotate-45 border border-gold bg-navy ${i % 2 ? "md:-left-[7px]" : "md:left-auto md:-right-[8px]"}`} />
                <Reveal>
                  <p className="eyebrow">{t.label}</p>
                  <h3 className="mt-3 font-serif text-3xl md:text-4xl">{t.title}</h3>
                  <p className="mt-3 text-ivory/65">{t.body}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-ivory py-24 md:py-36">
        <div className="container-lux grid items-center gap-16 lg:grid-cols-12">
          <Reveal className="relative aspect-[4/5] overflow-hidden lg:col-span-5" y={50}>
            <SmartImage src={media.suite.src} alt={media.suite.alt} fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" />
          </Reveal>
          <div className="lg:col-span-6 lg:col-start-7">
            <SectionHeading
              eyebrow="What Guides Us"
              lines={["Values That", "Endure."]}
              intro="The principles below draw on how The Kishan Group describes itself — guest first, family first, and dedicated to everyone associated with the company."
            />
            <ul className="mt-12 grid gap-x-10 sm:grid-cols-2">
              {values.map((v, i) => (
                <Reveal as="li" key={v.title} delay={i * 0.05} className="border-t border-charcoal/15 py-6">
                  <h3 className="font-serif text-2xl text-navy">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal/70">{v.body}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <StatsBand />
      <ClosingCta image={media.fourPointsJuneau} />
    </>
  );
}
