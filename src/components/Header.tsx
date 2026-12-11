"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { nav, site } from "@/lib/site";
import { HeaderLogo } from "./Logo";

const ease = [0.22, 1, 0.36, 1] as const;

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  if (pathname.startsWith("/admin")) return null;

  /** Clicking a link to the page you're already on: glide to the top instead of re-running navigation. */
  const toTopIfSamePage = (href: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (href !== pathname || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    setOpen(false);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const start = window.scrollY;
    if (reduce || start < 2) {
      window.scrollTo({ top: 0, behavior: "instant" });
    } else {
      // Fixed-duration eased glide (browser smooth-scroll gets slow on long pages).
      const duration = Math.min(800, 350 + start / 25);
      const t0 = performance.now();
      const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
      const step = (now: number) => {
        const t = Math.min(1, (now - t0) / duration);
        window.scrollTo({ top: Math.round(start * (1 - ease(t))), behavior: "instant" });
        if (t < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }
    if (window.location.hash) history.replaceState(null, "", pathname);
  };

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const primary = nav.filter((n) => n.href !== "/");

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-gold focus:px-4 focus:py-2 focus:text-navy">
        Skip to content
      </a>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,padding,border-color] duration-700 ${
          scrolled || open ? "border-b border-gold/15 bg-navy/95 py-3 backdrop-blur-md" : "border-b border-transparent bg-transparent py-6"
        }`}
      >
        <div className="container-lux flex items-center justify-between gap-6">
          <HeaderLogo compact={scrolled} onClick={toTopIfSamePage("/")} />

          <nav aria-label="Primary" className="hidden min-[1380px]:block">
            <ul className="flex items-center gap-5 2xl:gap-7">
              {primary.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={toTopIfSamePage(item.href)}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={`relative py-2 text-[0.64rem] font-medium tracking-[0.16em] whitespace-nowrap uppercase transition-colors duration-300 ${
                      isActive(item.href) ? "text-gold" : "text-ivory/85 hover:text-ivory"
                    } after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:bg-gold after:transition-transform after:duration-500 ${
                      isActive(item.href) ? "after:scale-x-100" : "after:scale-x-0 hover:after:scale-x-100"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-4">
            <Link href="/partner" className="btn btn-gold hidden !px-6 !py-3.5 whitespace-nowrap md:inline-flex">
              Partner With Us
            </Link>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="group relative flex h-11 w-11 items-center justify-center min-[1380px]:hidden"
            >
              <span className={`absolute h-px w-7 bg-ivory transition-transform duration-500 ${open ? "rotate-45" : "-translate-y-1.5"}`} />
              <span className={`absolute h-px bg-gold transition-all duration-500 ${open ? "w-7 -rotate-45" : "w-5 translate-x-1 translate-y-1.5"}`} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="fixed inset-0 z-40 flex flex-col bg-navy pt-28 pb-10 grain"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.8, ease }}
          >
            <nav aria-label="Mobile" className="container-lux flex-1 overflow-y-auto">
              <ul className="space-y-1">
                {nav.map((item, i) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, ease, delay: 0.25 + i * 0.05 }}
                    className="border-b border-ivory/10"
                  >
                    <Link href={item.href} onClick={toTopIfSamePage(item.href)} className="flex items-baseline gap-5 py-3.5">
                      <span className="w-6 text-[0.6rem] tracking-[0.2em] text-gold">{String(i + 1).padStart(2, "0")}</span>
                      <span className={`font-serif text-[2rem] leading-none sm:text-5xl ${isActive(item.href) ? "text-gold" : "text-ivory"}`}>{item.label}</span>
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </nav>
            <motion.div
              className="container-lux mt-8 flex flex-wrap items-center justify-between gap-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              <Link href="/partner" className="btn btn-gold">Partner With Us</Link>
              <a href={site.phoneHref} className="text-sm tracking-[0.18em] text-ivory/70">{site.phone}</a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
