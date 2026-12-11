import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { InquiryForm } from "@/components/forms/InquiryForm";
import { Reveal, GoldLine } from "@/components/motion";
import { media } from "@/lib/media";
import { fullAddress, mapsQuery, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact — Corporate Office, Reno, Nevada",
  description: `Contact The Kishan Group corporate office at ${fullAddress}. Call ${site.phone}.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        lines={["Let’s Start", "a Conversation."]}
        image={media.fourPointsAnchorage}
        crumbs={[{ label: "Contact", href: "/contact" }]}
        short
      />

      <section className="bg-ivory py-20 md:py-28">
        <div className="container-lux grid gap-16 lg:grid-cols-12">
          <aside className="lg:col-span-4">
            <Reveal>
              <p className="eyebrow">Corporate Office</p>
              <h2 className="display mt-5 text-4xl text-navy">The Kishan Group</h2>
              <address className="mt-6 text-lg leading-relaxed not-italic text-charcoal/80">
                {site.address.street}
                <br />
                {site.address.city}, {site.address.state} {site.address.zip}
                <br />
                {site.address.country}
              </address>
              <GoldLine className="my-8 w-16" />
              <a href={site.phoneHref} className="font-serif text-3xl text-navy hover:text-gold">{site.phone}</a>
              {site.hours && <p className="mt-4 text-sm text-charcoal/60">{site.hours}</p>}
              <div className="mt-10 flex flex-col gap-3 sm:flex-row lg:flex-col">
                <a href={site.phoneHref} className="btn btn-dark justify-center">Call the Office</a>
                <a href={`https://www.google.com/maps/dir/?api=1&destination=${mapsQuery}`} target="_blank" rel="noopener noreferrer" className="btn btn-outline justify-center">
                  Get Directions
                </a>
              </div>
              <ul className="mt-12 space-y-3 text-sm">
                <li><Link href="/partner" className="link-lux text-navy">Partnership inquiries →</Link></li>
                <li><Link href="/careers/apply" className="link-lux text-navy">Career applications →</Link></li>
                <li><Link href="/portfolio" className="link-lux text-navy">Property-specific questions →</Link></li>
              </ul>
            </Reveal>
          </aside>
          <div className="lg:col-span-7 lg:col-start-6">
            <p className="eyebrow">Send a Message</p>
            <div className="mt-8">
              <InquiryForm defaultCategory="General corporate inquiry" />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-ivory pb-20" aria-label="Map">
        <div className="container-lux">
          <div className="relative aspect-[16/9] overflow-hidden md:aspect-[21/8]">
            <iframe
              title="Map of The Kishan Group corporate office"
              src={`https://www.google.com/maps?q=${mapsQuery}&output=embed`}
              className="absolute inset-0 h-full w-full grayscale-[60%]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  );
}
