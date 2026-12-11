"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import Link from "next/link";
import { SmartImage } from "./SmartImage";
import { SplitHeadline } from "./motion";
import type { Media } from "@/lib/media";

type Crumb = { label: string; href: string };

export function PageHero({
  eyebrow,
  lines,
  intro,
  image,
  crumbs = [],
  short = false,
}: {
  eyebrow: string;
  lines: string[];
  intro?: string;
  image?: Media;
  crumbs?: Crumb[];
  short?: boolean;
}) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);

  return (
    <section ref={ref} className={`relative flex items-end overflow-hidden bg-navy text-ivory ${short ? "min-h-[62svh]" : "min-h-[82svh]"}`}>
      {image && (
        <motion.div className="absolute inset-0" style={{ y }}>
          <SmartImage src={image.src} alt={image.alt} fill priority sizes="100vw" className="object-cover animate-[kenburns_9s_var(--ease-lux)_both]" />
        </motion.div>
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/60 to-navy/40" />
      <div className="container-lux relative pt-40 pb-20 md:pb-28">
        {crumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-10">
            <ol className="flex flex-wrap items-center gap-3 text-[0.62rem] font-semibold tracking-[0.24em] text-ivory/55 uppercase">
              <li><Link href="/" className="hover:text-gold">Home</Link></li>
              {crumbs.map((c) => (
                <li key={c.href} className="flex items-center gap-3">
                  <span aria-hidden className="h-px w-5 bg-gold/60" />
                  <Link href={c.href} className="hover:text-gold">{c.label}</Link>
                </li>
              ))}
            </ol>
          </nav>
        )}
        <motion.p className="eyebrow" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.2 }}>
          {eyebrow}
        </motion.p>
        <SplitHeadline as="h1" immediate lines={lines} delay={0.3} className="display mt-6 max-w-5xl text-[2.9rem] sm:text-6xl md:text-7xl lg:text-[5.6rem]" />
        {intro && (
          <motion.p
            className="mt-8 max-w-2xl text-base leading-relaxed text-ivory/75 md:text-lg"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
          >
            {intro}
          </motion.p>
        )}
      </div>
    </section>
  );
}
