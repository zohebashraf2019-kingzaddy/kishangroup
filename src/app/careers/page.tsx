import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { SectionHeading, SplitFeature } from "@/components/sections";
import { Reveal } from "@/components/motion";
import { media } from "@/lib/media";
import { jobs } from "@/data/jobs";
import { publishedProperties } from "@/data/properties";

export const metadata: Metadata = {
  title: "Careers — Hotel Jobs in Reno, Alaska & Montana",
  description:
    "Build your career with The Kishan Group. Apply online for corporate, hotel management and property-level positions across our hotels.",
  alternates: { canonical: "/careers" },
};

const paths = [
  { title: "Corporate", body: "Roles at the Reno corporate office supporting operations, finance, development and administration across the portfolio." },
  { title: "Hotel Management", body: "Leadership roles at the property level — general managers, assistant managers and department heads." },
  { title: "Property Teams", body: "Front desk, housekeeping, maintenance, sales and guest-service positions at hotels across the portfolio." },
];

export default function CareersPage() {
  const cities = [...new Set(publishedProperties.filter((p) => p.category === "Hospitality").map((p) => `${p.city}, ${p.state}`))];
  return (
    <>
      <PageHero
        eyebrow="Careers"
        lines={["Build Your Future", "With Us."]}
        intro="We’re hiring for multiple positions across various departments — and looking for people who are passionate about their work and committed to delivering exceptional results."
        image={media.fpJuneauFrontDesk}
        crumbs={[{ label: "Careers", href: "/careers" }]}
      />

      <section className="bg-ivory py-24 md:py-36">
        <div className="container-lux grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Why The Kishan Group"
              lines={["A Culture of", "Excellence."]}
              intro="Our company culture is built on teamwork, innovation and a relentless pursuit of excellence. If you’re looking for an opportunity to grow your career and make a meaningful impact, we encourage you to apply today."
            />
            <Reveal delay={0.3}>
              <Link href="/careers/apply" className="btn btn-gold mt-10">Apply Online <span aria-hidden>→</span></Link>
            </Reveal>
          </div>
          <ul className="lg:col-span-6 lg:col-start-7">
            {paths.map((p, i) => (
              <Reveal as="li" key={p.title} delay={i * 0.1} className="border-t border-charcoal/15 py-8">
                <div className="flex gap-6">
                  <span className="pt-2 text-[0.65rem] font-semibold tracking-[0.2em] text-gold">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="font-serif text-3xl text-navy">{p.title}</h3>
                    <p className="mt-2 text-charcoal/70">{p.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Open positions */}
      <section className="bg-ivory-2 py-24 md:py-32" id="positions">
        <div className="container-lux">
          <SectionHeading eyebrow="Opportunities" lines={["Open Positions."]} />
          {jobs.length > 0 ? (
            <ul className="mt-14 divide-y divide-charcoal/15 border-y border-charcoal/15">
              {jobs.map((j) => (
                <li key={j.slug}>
                  <Link href={`/careers/apply?position=${encodeURIComponent(j.title)}`} className="group flex flex-wrap items-center justify-between gap-4 py-8">
                    <div>
                      <h3 className="font-serif text-3xl text-navy group-hover:text-gold">{j.title}</h3>
                      <p className="mt-1 text-xs tracking-[0.16em] text-charcoal/55 uppercase">{j.location} · {j.department} · {j.type}</p>
                    </div>
                    <span className="text-[0.62rem] font-semibold tracking-[0.24em] text-navy uppercase">Apply →</span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <Reveal className="mt-14 grid gap-10 border border-charcoal/15 bg-ivory p-10 md:grid-cols-12 md:items-center md:p-14">
              <div className="md:col-span-8">
                <p className="font-serif text-3xl leading-snug text-navy md:text-4xl">
                  We’re hiring across multiple departments. Submit one application and our team will match you with current openings.
                </p>
                <p className="mt-5 text-sm text-charcoal/60">Hotel locations: {cities.join(" · ")} · Corporate office: Reno, NV</p>
              </div>
              <div className="md:col-span-3 md:col-start-10">
                <Link href="/careers/apply" className="btn btn-dark">Start Application</Link>
              </div>
            </Reveal>
          )}
        </div>
      </section>

      <SplitFeature
        dark
        image={media.fpJuneauLounge}
        eyebrow="Our Approach"
        lines={["Your Goals,", "Our Priority."]}
        body={<p>We believe the key to success is a collaborative approach. Our team works closely with you every step of the way to make sure our business needs align with your goals and objectives.</p>}
        cta={{ label: "Apply Today", href: "/careers/apply" }}
      />
    </>
  );
}
