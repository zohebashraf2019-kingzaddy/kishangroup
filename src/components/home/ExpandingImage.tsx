"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { SmartImage } from "../SmartImage";
import type { Media } from "@/lib/media";

/** Signature section: a contained editorial image that opens into full-bleed as the visitor scrolls. */
export function ExpandingImage({ image, eyebrow, lines }: { image: Media; eyebrow: string; lines: string[] }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const inset = useTransform(scrollYProgress, [0, 0.75], [16, 0]);
  const radius = useTransform(scrollYProgress, [0, 0.75], [2, 0]);
  const clipPath = useTransform([inset, radius], ([i, r]) => `inset(${i}% ${i}% ${i}% ${i}% round ${r}px)`);
  const scale = useTransform(scrollYProgress, [0, 1], [1.25, 1]);
  const textOpacity = useTransform(scrollYProgress, [0.55, 0.9], [0, 1]);
  const textY = useTransform(scrollYProgress, [0.55, 0.9], [40, 0]);

  return (
    <section ref={ref} className="relative h-[190vh] bg-ivory" aria-label={lines.join(" ")}>
      <div className="sticky top-0 h-svh overflow-hidden">
        <motion.div className="absolute inset-0" style={{ clipPath }}>
          <motion.div className="absolute inset-0" style={{ scale }}>
            <SmartImage src={image.src} alt={image.alt} fill sizes="100vw" className="object-cover" />
          </motion.div>
          <div className="absolute inset-0 bg-navy/45" />
        </motion.div>
        <motion.div className="relative flex h-full flex-col items-center justify-center px-6 text-center text-ivory" style={{ opacity: textOpacity, y: textY }}>
          <p className="eyebrow">{eyebrow}</p>
          <h2 className="display mt-6 max-w-4xl text-5xl md:text-7xl lg:text-8xl">
            {lines.map((l) => (
              <span key={l} className="block">{l}</span>
            ))}
          </h2>
        </motion.div>
      </div>
    </section>
  );
}
