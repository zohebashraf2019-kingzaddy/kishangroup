import Link from "next/link";
import { GoldLine, Reveal, SplitHeadline, Counter } from "./motion";
import { SmartImage } from "./SmartImage";
import { brands } from "@/lib/site";
import { portfolioStats, publishedProperties } from "@/data/properties";
import type { Media } from "@/lib/media";

export function SectionHeading({
  eyebrow,
  lines,
  intro,
  dark = false,
  center = false,
  className = "",
}: {
  eyebrow: string;
  lines: string[];
  intro?: string;
  dark?: boolean;
  center?: boolean;
  className?: string;
}) {
  return (
    <div className={`${center ? "mx-auto text-center" : ""} max-w-3xl ${className}`}>
      <Reveal>
        <div className={`flex items-center gap-4 ${center ? "justify-center" : ""}`}>
          <span className="h-px w-10 bg-gold" />
          <p className="eyebrow">{eyebrow}</p>
        </div>
      </Reveal>
      <SplitHeadline lines={lines} className={`display mt-6 text-[2.6rem] md:text-6xl lg:text-[4.4rem] ${dark ? "text-ivory" : "text-navy"}`} />
      {intro && (
        <Reveal delay={0.2}>
          <p className={`mt-8 text-base leading-relaxed md:text-lg ${dark ? "text-ivory/70" : "text-charcoal/75"}`}>{intro}</p>
        </Reveal>
      )}
    </div>
  );
}

export function StatsBand() {
  const stats = [
    { value: portfolioStats.hotels, label: "Hotels in the Portfolio", note: "Including one coming soon" },
    { value: portfolioStats.states, label: "States", note: "Alaska · Montana · Nevada · Texas" },
    { value: 5, label: "Brand Relationships", note: "Marriott · Hilton · Best Western · Radisson · Wyndham" },
    { value: 3, label: "Founding Grandsons", note: "Named for their grandfather, Kishan Gosal" },
  ];
  return (
    <section className="relative overflow-hidden bg-navy py-24 text-ivory grain md:py-32" aria-label="Company at a glance">
      <div className="container-lux">
        <Reveal className="flex items-center gap-4">
          <span className="h-px w-10 bg-gold" />
          <p className="eyebrow">At a Glance</p>
        </Reveal>
        <dl className="mt-14 grid grid-cols-1 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.1} className={`relative px-0 lg:px-8 ${i > 0 ? "lg:border-l lg:border-gold/25" : "lg:pl-0"}`}>
              <dt className="sr-only">{s.label}</dt>
              <dd>
                <span className="display block text-7xl text-gold md:text-8xl">
                  <Counter value={s.value} />
                </span>
                <span className="mt-4 block text-[0.68rem] font-semibold tracking-[0.24em] uppercase">{s.label}</span>
                <span className="mt-2 block text-sm text-ivory/55">{s.note}</span>
              </dd>
            </Reveal>
          ))}
        </dl>
        <GoldLine className="mt-20 opacity-40" />
        <p className="mt-6 text-xs text-ivory/40">Figures reflect the company’s published property directory and About page.</p>
      </div>
    </section>
  );
}

export function BrandStrip() {
  return (
    <section className="bg-ivory py-24 md:py-32" aria-labelledby="brands-heading">
      <div className="container-lux">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <Reveal className="flex items-center gap-4">
              <span className="h-px w-10 bg-gold" />
              <p className="eyebrow">Brand Relationships</p>
            </Reveal>
            <SplitHeadline lines={["Exceptional Brands.", "Shared Standards."]} className="display mt-6 text-[2.6rem] text-navy md:text-6xl" />
          </div>
          <Reveal delay={0.15} className="lg:col-span-5 lg:col-start-8">
            <p className="text-base leading-relaxed text-charcoal/75">
              Working alongside recognized hospitality brands to deliver memorable guest experiences and long-term operational excellence.
            </p>
          </Reveal>
        </div>
        <ul id="brands-heading" className="mt-16 grid grid-cols-2 border-t border-l border-charcoal/15 sm:grid-cols-3 lg:grid-cols-5">
          {brands.map((b, i) => {
            const count = b.portfolioBrand ? publishedProperties.filter((p) => p.brand === b.portfolioBrand).length : 0;
            const inner = (
              <>
                <span className="font-serif text-3xl text-charcoal/70 transition-colors duration-500 group-hover:text-ivory md:text-[2.1rem]">{b.name}</span>
                <span className="mt-2 text-[0.55rem] font-semibold tracking-[0.3em] text-charcoal/40 uppercase transition-colors duration-500 group-hover:text-gold">{b.sub}</span>
                {count > 0 ? (
                  <span className="mt-5 text-[0.6rem] font-semibold tracking-[0.22em] text-gold uppercase opacity-70 transition-opacity duration-500 group-hover:opacity-100">
                    {count} {count === 1 ? "Hotel" : "Hotels"} <span aria-hidden>→</span>
                  </span>
                ) : (
                  <span className="mt-5 text-[0.6rem] font-semibold tracking-[0.22em] text-charcoal/35 uppercase">Brand Partner</span>
                )}
              </>
            );
            const tile = "group flex aspect-[5/3] h-full w-full flex-col items-center justify-center px-4 text-center transition-colors duration-500";
            return (
              <Reveal as="li" key={b.name} delay={i * 0.06} className="border-r border-b border-charcoal/15">
                {count > 0 ? (
                  <Link href={`/portfolio?brand=${encodeURIComponent(b.portfolioBrand!)}#properties`} className={`${tile} hover:bg-navy`} aria-label={`View ${count} ${b.name} ${count === 1 ? "hotel" : "hotels"} in our portfolio`}>
                    {inner}
                  </Link>
                ) : (
                  <div className={tile.replace("group ", "")}>{inner}</div>
                )}
              </Reveal>
            );
          })}
        </ul>
        <p className="mt-6 text-xs text-charcoal/50">
          Brand names are trademarks of their respective owners and are shown to identify franchise and management relationships.
        </p>
      </div>
    </section>
  );
}

export function SplitFeature({
  image,
  eyebrow,
  lines,
  body,
  cta,
  reverse = false,
  dark = false,
}: {
  image: Media;
  eyebrow: string;
  lines: string[];
  body: React.ReactNode;
  cta?: { label: string; href: string };
  reverse?: boolean;
  dark?: boolean;
}) {
  return (
    <section className={`py-24 md:py-36 ${dark ? "bg-navy text-ivory" : "bg-ivory"}`}>
      <div className="container-lux grid items-center gap-14 lg:grid-cols-12 lg:gap-20">
        <Reveal className={`relative lg:col-span-6 ${reverse ? "lg:order-2" : ""}`} y={50}>
          <div className="relative aspect-[4/5] overflow-hidden">
            <SmartImage src={image.src} alt={image.alt} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
          </div>
          <span aria-hidden className={`absolute -bottom-6 h-32 w-32 border border-gold/60 ${reverse ? "-left-6" : "-right-6"} -z-0 hidden md:block`} />
        </Reveal>
        <div className={`lg:col-span-5 ${reverse ? "lg:order-1 lg:col-start-1" : "lg:col-start-8"}`}>
          <SectionHeading eyebrow={eyebrow} lines={lines} dark={dark} />
          <Reveal delay={0.2}>
            <div className={`mt-8 space-y-5 text-base leading-relaxed ${dark ? "text-ivory/70" : "text-charcoal/75"}`}>{body}</div>
          </Reveal>
          {cta && (
            <Reveal delay={0.3}>
              <Link href={cta.href} className={`btn mt-10 ${dark ? "btn-ghost" : "btn-outline"}`}>
                {cta.label} <span aria-hidden>→</span>
              </Link>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}

export function ClosingCta({ image }: { image: Media }) {
  return (
    <section className="relative flex min-h-[80svh] items-center overflow-hidden bg-navy text-ivory">
      <SmartImage src={image.src} alt={image.alt} fill sizes="100vw" className="object-cover opacity-60" />
      <div className="absolute inset-0 bg-gradient-to-b from-navy/70 via-navy/50 to-navy" />
      <div className="container-lux relative py-32 text-center">
        <Reveal className="flex items-center justify-center gap-4">
          <span className="h-px w-10 bg-gold" />
          <p className="eyebrow">Connect</p>
          <span className="h-px w-10 bg-gold" />
        </Reveal>
        <SplitHeadline lines={["The Next Chapter", "Begins Here."]} className="display mt-8 text-5xl md:text-7xl lg:text-8xl" />
        <Reveal delay={0.2}>
          <p className="mx-auto mt-8 max-w-xl text-base leading-relaxed text-ivory/75 md:text-lg">
            Discover opportunities to connect, collaborate and build lasting value with The Kishan Group.
          </p>
          <div className="mt-12 flex flex-wrap justify-center gap-4">
            <Link href="/partner" className="btn btn-gold">Partner With Us</Link>
            <Link href="/contact" className="btn btn-ghost">Contact Our Team</Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function NumberedList({ items, dark = false }: { items: { title: string; body: string }[]; dark?: boolean }) {
  return (
    <ol className={`grid border-t ${dark ? "border-ivory/15" : "border-charcoal/15"} md:grid-cols-2`}>
      {items.map((it, i) => (
        <Reveal
          as="li"
          key={it.title}
          delay={(i % 2) * 0.08}
          className={`group border-b py-10 md:pr-12 ${dark ? "border-ivory/15" : "border-charcoal/15"} ${i % 2 === 1 ? "md:border-l md:pl-12" : ""}`}
        >
          <div className="flex gap-6">
            <span className="pt-2 text-[0.65rem] font-semibold tracking-[0.2em] text-gold">{String(i + 1).padStart(2, "0")}</span>
            <div>
              <h3 className={`font-serif text-3xl ${dark ? "text-ivory" : "text-navy"}`}>{it.title}</h3>
              <p className={`mt-3 text-[0.95rem] leading-relaxed ${dark ? "text-ivory/65" : "text-charcoal/70"}`}>{it.body}</p>
            </div>
          </div>
        </Reveal>
      ))}
    </ol>
  );
}
