"use client";

import { motion, MotionConfig, useInView, animate, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

export function Reveal({
  children,
  delay = 0,
  y = 28,
  className,
  as = "div",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "li" | "section" | "article";
}) {
  const Comp = motion[as];
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 1.1, ease, delay }}
    >
      {children}
    </Comp>
  );
}

/** Line-by-line masked headline reveal. Pass lines as an array. */
export function SplitHeadline({
  lines,
  className,
  delay = 0,
  as = "h2",
  immediate = false,
}: {
  lines: string[];
  className?: string;
  delay?: number;
  as?: "h1" | "h2" | "h3";
  immediate?: boolean;
}) {
  const Tag = as;
  const ref = useRef<HTMLHeadingElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const show = immediate || inView;
  return (
    <Tag ref={ref} className={className}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.08em]">
          <motion.span
            className="block"
            initial={{ y: "105%" }}
            animate={show ? { y: "0%" } : undefined}
            transition={{ duration: 1.2, ease, delay: delay + i * 0.12 }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

/** Thin gold line that draws itself in when scrolled into view. */
export function GoldLine({ className = "", vertical = false }: { className?: string; vertical?: boolean }) {
  return (
    <motion.span
      aria-hidden
      className={`block bg-gold ${vertical ? "w-px" : "h-px"} ${className}`}
      style={{ transformOrigin: vertical ? "top" : "left" }}
      initial={{ [vertical ? "scaleY" : "scaleX"]: 0 }}
      whileInView={{ [vertical ? "scaleY" : "scaleX"]: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1.4, ease }}
    />
  );
}

export function Counter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView || reduce) return;
    const c = animate(0, value, { duration: 2.2, ease, onUpdate: (v) => setN(Math.round(v)) });
    return () => c.stop();
  }, [inView, value, reduce]);
  return (
    <span ref={ref} aria-label={`${value}${suffix}`}>
      {reduce ? value : n}
      {suffix}
    </span>
  );
}
