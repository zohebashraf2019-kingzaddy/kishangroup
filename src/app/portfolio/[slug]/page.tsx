import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { Reveal, GoldLine } from "@/components/motion";
import { PropertyCard } from "@/components/portfolio/PropertyCard";
import { PortfolioMap } from "@/components/portfolio/PortfolioMap";
import { InquiryForm } from "@/components/forms/InquiryForm";
import { getProperty, publishedProperties } from "@/data/properties";
import { SmartImage } from "@/components/SmartImage";
import { media } from "@/lib/media";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return publishedProperties.map((p) => ({ slug: p.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProperty(slug);
  if (!p) return {};
  return {
    title: `${p.name} — ${p.city}, ${p.state}`,
    description: `${p.summary} ${p.street}, ${p.city}, ${p.state} ${p.zip}.`,
    alternates: { canonical: `/portfolio/${p.slug}` },
    openGraph: p.image ? { images: [{ url: p.image }] } : undefined,
  };
}

export default async function PropertyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProperty(slug);
  if (!p) notFound();

  const address = `${p.street}, ${p.city}, ${p.state} ${p.zip}`;
  const q = encodeURIComponent(`${p.name}, ${address}`);
  const isHotel = p.category === "Hospitality";
  const related = publishedProperties.filter((x) => x.slug !== p.slug && (x.state === p.state || x.brand === p.brand)).slice(0, 3);

  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": isHotel ? "Hotel" : "Place",
        name: p.name,
        address: { "@type": "PostalAddress", streetAddress: p.street, addressLocality: p.city, addressRegion: p.state, postalCode: p.zip, addressCountry: "US" },
        geo: { "@type": "GeoCoordinates", latitude: p.lat, longitude: p.lng },
        ...(p.officialUrl ? { url: p.officialUrl } : {}),
        ...(p.image ? { image: `${site.url}${p.image}` } : {}),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: site.url },
          { "@type": "ListItem", position: 2, name: "Portfolio", item: `${site.url}/portfolio` },
          { "@type": "ListItem", position: 3, name: p.name, item: `${site.url}/portfolio/${p.slug}` },
        ],
      },
    ],
  };

  const heroImage = p.image ? { src: p.image, alt: `${p.name} exterior`, authentic: true } : isHotel ? media.fpJuneauLobby : media.officeInterior;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <PageHero
        eyebrow={`${p.city}, ${p.stateName}`}
        lines={[p.name]}
        intro={p.summary}
        image={heroImage}
        crumbs={[
          { label: "Portfolio", href: "/portfolio" },
          { label: p.name, href: `/portfolio/${p.slug}` },
        ]}
      />

      {/* Key facts bar */}
      <section className="border-b border-charcoal/10 bg-ivory">
        <dl className="container-lux grid grid-cols-2 gap-y-8 py-10 md:grid-cols-4">
          {[
            ["Classification", isHotel ? "Hotel" : "Commercial Real Estate"],
            ["Brand", p.flag ?? (isHotel ? "To be announced" : "—")],
            ["Status", p.status],
            ["Location", `${p.city}, ${p.state}`],
          ].map(([k, v]) => (
            <div key={k} className="border-l border-gold/40 pl-5">
              <dt className="field-label">{k}</dt>
              <dd className="mt-2 font-serif text-2xl text-navy">{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="bg-ivory py-20 md:py-28">
        <div className="container-lux grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal className="flex items-center gap-4">
              <span className="h-px w-10 bg-gold" />
              <p className="eyebrow">Overview</p>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="display mt-6 text-4xl text-navy md:text-5xl">{p.name}</h2>
              <div className="mt-8 space-y-5 text-lg leading-relaxed text-charcoal/80">
                <p>{p.summary}</p>
                {p.destination && <p>{p.destination}</p>}
                {isHotel && p.officialUrl && (
                  <p>
                    Room types, amenities, current rates and reservations are managed by the hotel’s brand. Book directly through the official {p.brand} website for the best available rate and loyalty benefits.
                  </p>
                )}
                {p.status === "Coming Soon" && (
                  <p>This property is listed by The Kishan Group as coming soon. Opening details will be shared here as the project progresses.</p>
                )}
                {!isHotel && <p>For availability and leasing terms, send an inquiry below and the corporate team will respond.</p>}
              </div>
            </Reveal>
          </div>

          <aside className="lg:col-span-4 lg:col-start-9">
            <Reveal className="bg-navy p-8 text-ivory md:p-10" delay={0.15}>
              <p className="eyebrow">Address</p>
              <address className="mt-4 font-serif text-2xl leading-snug not-italic">
                {p.street}
                <br />
                {p.city}, {p.state} {p.zip}
              </address>
              <GoldLine className="my-8 w-16" />
              <div className="flex flex-col gap-3">
                {isHotel && p.officialUrl && (
                  <a href={p.officialUrl} target="_blank" rel="noopener noreferrer" className="btn btn-gold justify-center">
                    Reserve on Official Site <span aria-hidden>↗</span>
                  </a>
                )}
                {p.officialUrl && (
                  <a href={p.officialUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost justify-center">
                    Official Property Website
                  </a>
                )}
                <a href={`https://www.google.com/maps/dir/?api=1&destination=${q}`} target="_blank" rel="noopener noreferrer" className="btn btn-ghost justify-center">
                  Get Directions
                </a>
              </div>
              <p className="mt-6 text-xs leading-relaxed text-ivory/50">
                {isHotel ? "Reservations are completed on the brand’s official platform." : `Corporate office: ${site.phone}`}
              </p>
            </Reveal>
          </aside>
        </div>
      </section>

      {p.image && (
        <section className="bg-ivory pb-20 md:pb-28" aria-label="Photo gallery">
          <div className={`container-lux grid gap-4 ${p.gallery?.length ? "md:grid-cols-2" : "max-w-5xl"}`}>
            {[{ src: p.image, alt: `${p.name} exterior` }, ...(p.gallery ?? [])].map((g, i) => (
              <Reveal key={g.src} delay={i * 0.1} className="group relative aspect-[16/10] overflow-hidden bg-navy">
                <SmartImage src={g.src} alt={g.alt} fill sizes={p.gallery?.length ? "(min-width:768px) 50vw, 100vw" : "100vw"} className="object-cover transition-transform duration-[1.6s] ease-[var(--ease-lux)] group-hover:scale-[1.04]" />
              </Reveal>
            ))}
          </div>
        </section>
      )}

      <section className="bg-ivory pb-20 md:pb-28" aria-label="Location map">
        <div className="container-lux">
          <div className="relative aspect-[16/9] w-full overflow-hidden bg-ivory-2 md:aspect-[21/9]">
            <iframe
              title={`Map showing ${p.name}`}
              src={`https://www.google.com/maps?q=${q}&output=embed`}
              className="absolute inset-0 h-full w-full grayscale-[60%] contrast-[1.05]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      {!isHotel && (
        <section className="bg-ivory-2 py-20 md:py-28">
          <div className="container-lux grid gap-14 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="eyebrow">Leasing Inquiry</p>
              <h2 className="display mt-6 text-4xl text-navy md:text-5xl">Inquire About {p.name}</h2>
            </div>
            <div className="lg:col-span-7 lg:col-start-6">
              <InquiryForm defaultCategory="Commercial leasing" defaultLocation={`${p.name}, ${p.city}, ${p.state}`} />
            </div>
          </div>
        </section>
      )}

      <section className="relative overflow-hidden bg-navy py-20 text-ivory md:py-28">
        <div className="container-lux">
          <p className="eyebrow">Across the Portfolio</p>
          <div className="mt-10">
            <PortfolioMap properties={publishedProperties} />
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-ivory py-20 md:py-28">
          <div className="container-lux">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <h2 className="display text-4xl text-navy md:text-5xl">More From the Portfolio</h2>
              <Link href="/portfolio" className="btn btn-outline">All Properties</Link>
            </div>
            <ul className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r) => (
                <li key={r.slug}><PropertyCard p={r} /></li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}
