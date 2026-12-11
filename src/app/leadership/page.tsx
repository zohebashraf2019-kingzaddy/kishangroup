import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { ClosingCta, SectionHeading } from "@/components/sections";
import { Reveal } from "@/components/motion";
import { media } from "@/lib/media";
import { leaders } from "@/data/leadership";

export const metadata: Metadata = {
  title: "Leadership",
  description: "The Kishan Group is family-owned and family-led, founded by three grandsons of Kishan Gosal.",
  alternates: { canonical: "/leadership" },
};

export default function LeadershipPage() {
  return (
    <>
      <PageHero
        eyebrow="Leadership"
        lines={["Family-Owned.", "Family-Led."]}
        intro="The Kishan Group was founded by three grandsons of Kishan Gosal, who continue to guide the company’s growth."
        image={media.officeInterior}
        crumbs={[{ label: "Leadership", href: "/leadership" }]}
        short
      />

      <section className="bg-ivory py-24 md:py-36">
        <div className="container-lux">
          <SectionHeading eyebrow="Executive Team" lines={["The People Behind", "the Portfolio."]} />

          {leaders.length > 0 ? (
            <ul className="mt-16 grid gap-px bg-charcoal/15 md:grid-cols-3">
              {leaders.map((l, i) => (
                <Reveal as="li" key={l.name} delay={i * 0.1} className="bg-ivory p-10">
                  <p className="eyebrow">{l.title}</p>
                  <h3 className="mt-4 font-serif text-4xl text-navy">{l.name}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-charcoal/70">{l.bio}</p>
                </Reveal>
              ))}
            </ul>
          ) : (
            <ul className="mt-16 grid gap-px bg-charcoal/15 md:grid-cols-3">
              {["Founder", "Founder", "Founder"].map((t, i) => (
                <Reveal as="li" key={i} delay={i * 0.1} className="flex min-h-72 flex-col justify-between bg-ivory p-10">
                  <span className="display text-7xl text-gold/70">{["I", "II", "III"][i]}</span>
                  <div>
                    <p className="eyebrow">{t}</p>
                    <p className="mt-3 font-serif text-3xl text-navy">Grandson of Kishan Gosal</p>
                    <p className="mt-3 text-sm text-charcoal/55">Profile to be published with the family’s approval.</p>
                  </div>
                </Reveal>
              ))}
            </ul>
          )}

          <Reveal className="mt-16 max-w-2xl">
            <p className="text-lg leading-relaxed text-charcoal/75">
              For media or executive inquiries, contact the corporate office.
            </p>
            <Link href="/contact" className="btn btn-outline mt-8">Contact the Corporate Office</Link>
          </Reveal>
        </div>
      </section>

      <ClosingCta image={media.travelodgeJuneau} />
    </>
  );
}
