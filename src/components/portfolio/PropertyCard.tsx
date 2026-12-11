import Link from "next/link";
import { SmartImage, Plate } from "../SmartImage";
import type { Property } from "@/data/properties";

export function PropertyCard({ p, priority = false }: { p: Property; priority?: boolean }) {
  return (
    <article className="group relative">
      <Link href={`/portfolio/${p.slug}`} className="block" aria-label={`${p.name}, ${p.city}, ${p.state}`}>
        <div className="relative aspect-[4/5] overflow-hidden bg-navy">
          {p.image ? (
            <SmartImage
              src={p.image}
              alt={`${p.name} exterior`}
              label={p.city}
              fill
              priority={priority}
              sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
              className="object-cover transition-transform duration-[1.6s] ease-[var(--ease-lux)] group-hover:scale-[1.06]"
            />
          ) : (
            <div className="absolute inset-0 transition-transform duration-[1.6s] ease-[var(--ease-lux)] group-hover:scale-[1.06]">
              <Plate label={p.city} sub={p.stateName} />
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/10 to-transparent" />
          <div className="absolute top-5 left-5 flex flex-wrap gap-2">
            <span className="bg-navy/70 px-3 py-1.5 text-[0.58rem] font-semibold tracking-[0.22em] text-ivory uppercase backdrop-blur">{p.category === "Hospitality" ? "Hotel" : "Commercial"}</span>
            {p.status !== "Operating" && <span className="bg-gold px-3 py-1.5 text-[0.58rem] font-semibold tracking-[0.22em] text-navy uppercase">{p.status}</span>}
          </div>
          <div className="absolute inset-x-0 bottom-0 p-6 text-ivory">
            <p className="text-[0.62rem] font-semibold tracking-[0.24em] text-gold uppercase">
              {p.city}, {p.state}
            </p>
            <h3 className="mt-2 font-serif text-[1.7rem] leading-[1.08]">{p.name}</h3>
          </div>
        </div>
        <div className="flex items-start justify-between gap-6 border-b border-charcoal/15 py-5">
          <div>
            <p className="text-xs tracking-[0.14em] text-charcoal/55 uppercase">{p.flag ?? "Independent"}</p>
            <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-charcoal/75">{p.summary}</p>
          </div>
          <span className="shrink-0 pt-0.5 text-[0.62rem] font-semibold tracking-[0.22em] text-navy uppercase transition-colors group-hover:text-gold">
            View Property <span aria-hidden>→</span>
          </span>
        </div>
      </Link>
    </article>
  );
}
