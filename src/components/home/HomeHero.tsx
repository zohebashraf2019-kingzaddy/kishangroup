"use client";

import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { SplitHeadline } from "../motion";

const ease = [0.22, 1, 0.36, 1] as const;

/**
 * Cinematic hero — 8-second looping brand film (public/video/kishan-film.mp4).
 * Respects prefers-reduced-motion (shows the poster frame) and offers a pause control (WCAG 2.2.2).
 */
export function HomeHero() {
  const video = useRef<HTMLVideoElement>(null);
  const section = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const [playing, setPlaying] = useState(true);
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (reduce || !playing) v.pause();
    else v.play().catch(() => {});
  }, [reduce, playing]);

  return (
    <section ref={section} className="relative flex min-h-svh items-end overflow-hidden bg-navy text-ivory" aria-label="Introduction">
      <motion.div className="absolute inset-0" style={{ y, scale }}>
        <video
          ref={video}
          className="absolute inset-0 h-full w-full object-cover"
          src="/video/kishan-film.mp4"
          poster="/video/kishan-film-poster.webp"
          autoPlay={!reduce}
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden
          tabIndex={-1}
        />
      </motion.div>

      <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/40 to-navy/50" />
      <div className="absolute inset-0 bg-gradient-to-r from-navy/75 via-navy/20 to-transparent" />

      <div className="container-lux relative pt-40 pb-28 md:pb-36">
        <motion.div className="flex items-center gap-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2, delay: 0.2 }}>
          <span className="h-px w-12 bg-gold" />
          <p className="eyebrow">Hospitality. Real Estate. Legacy.</p>
        </motion.div>

        <SplitHeadline
          as="h1"
          immediate
          delay={0.35}
          lines={["A Legacy of Excellence.", "A Vision for Tomorrow."]}
          className="display mt-8 max-w-5xl text-[2.75rem] sm:text-6xl md:text-7xl lg:text-[6.2rem]"
        />

        <motion.p
          className="mt-8 max-w-xl text-base leading-relaxed text-ivory/85 md:text-lg"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.9, ease }}
        >
          The Kishan Group brings together generations of entrepreneurial vision, hospitality expertise and strategic real estate investment to create exceptional experiences and enduring value across the United States.
        </motion.p>

        <motion.div
          className="mt-12 flex flex-wrap gap-4"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 1.1, ease }}
        >
          <Link href="/portfolio" className="btn btn-gold">
            Explore Our Portfolio <span aria-hidden>→</span>
          </Link>
          <Link href="/about" className="btn btn-ghost">
            Discover Our Story
          </Link>
        </motion.div>
      </div>

      {!reduce && (
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          className="absolute right-6 bottom-10 flex items-center gap-3 text-[0.6rem] font-semibold tracking-[0.24em] text-ivory/70 uppercase transition-colors hover:text-gold md:right-12"
          aria-label={playing ? "Pause background video" : "Play background video"}
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-ivory/30">
            {playing ? (
              <svg width="8" height="10" viewBox="0 0 8 10" aria-hidden><rect width="2" height="10" fill="currentColor" /><rect x="6" width="2" height="10" fill="currentColor" /></svg>
            ) : (
              <svg width="8" height="10" viewBox="0 0 8 10" aria-hidden><path d="M0 0l8 5-8 5z" fill="currentColor" /></svg>
            )}
          </span>
          {playing ? "Pause" : "Play"}
        </button>
      )}

      <div className="absolute bottom-10 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 md:flex" aria-hidden>
        <span className="text-[0.55rem] tracking-[0.4em] text-ivory/50 uppercase">Scroll</span>
        <span className="relative block h-14 w-px overflow-hidden bg-ivory/15">
          <span className="absolute inset-0 bg-gold animate-[scrollcue_2.4s_var(--ease-lux)_infinite]" />
        </span>
      </div>
    </section>
  );
}
