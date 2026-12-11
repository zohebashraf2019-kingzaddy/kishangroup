"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { fullAddress, mapsQuery, site } from "@/lib/site";
import { publishedProperties } from "@/data/properties";
import { Logo } from "./Logo";

export function Footer() {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;
  const year = new Date().getFullYear();

  const company = [
    { label: "About Us", href: "/about" },
    { label: "Leadership", href: "/leadership" },
    { label: "Hospitality", href: "/hospitality" },
    { label: "Real Estate", href: "/real-estate" },
    { label: "Investment & Development", href: "/development" },
    { label: "Careers", href: "/careers" },
    { label: "Partnership Inquiries", href: "/partner" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <footer className="relative overflow-hidden bg-navy text-ivory grain">
      <div className="container-lux pt-24 pb-10">
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo className="h-auto w-44" />
            <p className="mt-8 max-w-sm text-sm leading-relaxed text-ivory/65">
              A family company named for Kishan Gosal — managing and developing premium select-service and lifestyle hotels across the United States.
            </p>
            <address className="mt-8 space-y-1 text-sm not-italic text-ivory/80">
              <p>{site.address.street}</p>
              <p>
                {site.address.city}, {site.address.state} {site.address.zip}
              </p>
              <p>
                <a href={site.phoneHref} className="link-lux">{site.phone}</a>
              </p>
              <p className="pt-2">
                <a href={`https://www.google.com/maps/search/?api=1&query=${mapsQuery}`} target="_blank" rel="noopener noreferrer" className="text-[0.65rem] font-semibold tracking-[0.24em] text-gold uppercase link-lux">
                  Get Directions
                </a>
              </p>
            </address>
          </div>

          <nav aria-label="Company" className="lg:col-span-3">
            <p className="eyebrow">Company</p>
            <ul className="mt-6 space-y-3 text-sm text-ivory/75">
              {company.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="link-lux hover:text-ivory">{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Portfolio" className="lg:col-span-5">
            <p className="eyebrow">Portfolio</p>
            <ul className="mt-6 grid gap-x-8 gap-y-3 text-sm text-ivory/75 sm:grid-cols-2">
              {publishedProperties.map((p) => (
                <li key={p.slug}>
                  <Link href={`/portfolio/${p.slug}`} className="link-lux hover:text-ivory">{p.name}</Link>
                </li>
              ))}
            </ul>
            <Link href="/portfolio" className="mt-8 inline-block text-[0.65rem] font-semibold tracking-[0.24em] text-gold uppercase link-lux">
              View Full Portfolio
            </Link>
          </nav>
        </div>

        <div className="gold-rule mt-20 opacity-40" />

        <div className="mt-8 flex flex-col gap-6 text-xs text-ivory/50 md:flex-row md:items-center md:justify-between">
          <p>© {year} The Kishan Group. All rights reserved.</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li><Link href="/privacy" className="link-lux hover:text-ivory">Privacy Policy</Link></li>
            <li><Link href="/terms" className="link-lux hover:text-ivory">Terms of Use</Link></li>
            <li><Link href="/accessibility" className="link-lux hover:text-ivory">Accessibility</Link></li>
            {site.social.map((s) => (
              <li key={s.href}><a href={s.href} target="_blank" rel="noopener noreferrer" className="link-lux hover:text-ivory">{s.label}</a></li>
            ))}
          </ul>
          {site.devCredit.show && (
            <a href={site.devCredit.href} target="_blank" rel="noopener noreferrer" className="text-ivory/40 transition-colors hover:text-gold">
              {site.devCredit.label}
            </a>
          )}
        </div>
        <p className="sr-only">{fullAddress}</p>
      </div>
    </footer>
  );
}
