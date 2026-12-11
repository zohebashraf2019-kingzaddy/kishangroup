import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { InquiryForm } from "@/components/forms/InquiryForm";
import { Reveal } from "@/components/motion";
import { media } from "@/lib/media";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Partner With Us — Business Opportunities",
  description: "Hospitality partnerships, property acquisitions, development, commercial leasing and vendor relationships with The Kishan Group.",
  alternates: { canonical: "/partner" },
};

const areas = [
  "Hospitality partnerships",
  "Property acquisition opportunities",
  "Real estate development",
  "Commercial leasing",
  "Strategic business relationships",
  "Vendor partnerships",
  "General corporate inquiries",
];

export default function PartnerPage() {
  return (
    <>
      <PageHero
        eyebrow="Partnerships"
        lines={["Building the Future,", "Together."]}
        intro="Owners, brokers, brands, developers and vendors — tell us about your opportunity and the right member of our team will respond."
        image={media.officeTowers}
        crumbs={[{ label: "Partner With Us", href: "/partner" }]}
        short
      />
      <section className="bg-ivory py-20 md:py-28">
        <div className="container-lux grid gap-16 lg:grid-cols-12">
          <aside className="lg:col-span-4">
            <Reveal>
              <p className="eyebrow">Areas of Interest</p>
              <ul className="mt-8 space-y-4 border-l border-gold/50 pl-6">
                {areas.map((a) => (
                  <li key={a} className="font-serif text-2xl text-navy">{a}</li>
                ))}
              </ul>
              <div className="mt-12 bg-navy p-8 text-ivory">
                <p className="eyebrow">Prefer to call?</p>
                <a href={site.phoneHref} className="mt-4 block font-serif text-3xl hover:text-gold">{site.phone}</a>
                <p className="mt-2 text-sm text-ivory/60">Corporate office · Reno, Nevada</p>
              </div>
            </Reveal>
          </aside>
          <div className="lg:col-span-7 lg:col-start-6">
            <InquiryForm />
          </div>
        </div>
      </section>
    </>
  );
}
