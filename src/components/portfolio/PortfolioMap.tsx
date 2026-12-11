"use client";

import { geoAlbersUsa } from "d3-geo";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { US_BORDERS, US_NATION, US_STATES, US_VIEWBOX } from "@/data/us-map";
import type { Property } from "@/data/properties";

const projection = geoAlbersUsa().scale(1300).translate([487.5, 305]);
const ease = [0.22, 1, 0.36, 1] as const;

type Cluster = { key: string; city: string; state: string; x: number; y: number; items: Property[] };

export function PortfolioMap({ properties, dark = true }: { properties: Property[]; dark?: boolean }) {
  const clusters = useMemo(() => {
    const map = new Map<string, Cluster>();
    for (const p of properties) {
      const key = `${p.city}-${p.state}`;
      const pt = projection([p.lng, p.lat]);
      if (!pt) continue;
      const c = map.get(key);
      if (c) c.items.push(p);
      else map.set(key, { key, city: p.city, state: p.state, x: pt[0], y: pt[1], items: [p] });
    }
    return [...map.values()];
  }, [properties]);

  const activeStates = new Set(properties.map((p) => p.stateName));
  const [active, setActive] = useState<string | null>(clusters[0]?.key ?? null);
  const current = clusters.find((c) => c.key === active) ?? clusters[0];

  return (
    <div className={`grid gap-10 lg:grid-cols-12 lg:items-center ${dark ? "text-ivory" : "text-charcoal"}`}>
      <div className="relative lg:col-span-8">
        <svg viewBox={US_VIEWBOX} className="h-auto w-full" role="img" aria-label="Map of the United States showing Kishan Group property locations">
          <path d={US_NATION} fill={dark ? "#111D2D" : "#EDE7DC"} stroke={dark ? "#2a3a52" : "#d9cfbd"} strokeWidth={0.8} />
          {US_STATES.filter((s) => activeStates.has(s.name)).map((s) => (
            <path key={s.name} d={s.d} fill={dark ? "#18263A" : "#e4d8c2"} stroke="none" />
          ))}
          <path d={US_BORDERS} fill="none" stroke={dark ? "#2a3a52" : "#d9cfbd"} strokeWidth={0.5} />
          {clusters.map((c, idx) => {
            const isActive = c.key === current?.key;
            return (
              <g
                key={c.key}
                transform={`translate(${c.x} ${c.y})`}
                className="cursor-pointer outline-none"
                role="button"
                tabIndex={0}
                aria-label={`${c.city}, ${c.state}: ${c.items.length} ${c.items.length > 1 ? "properties" : "property"}`}
                aria-pressed={isActive}
                onClick={() => setActive(c.key)}
                onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), setActive(c.key))}
              >
                <motion.circle
                  r={18}
                  fill="#C5A572"
                  initial={{ opacity: 0.35, scale: 0.4 }}
                  animate={{ opacity: [0.35, 0], scale: [0.4, 1.4] }}
                  transition={{ duration: 2.6, repeat: Infinity, delay: idx * 0.3, ease: "easeOut" }}
                />
                <motion.circle
                  r={isActive ? 9 : 6}
                  fill={isActive ? "#C5A572" : dark ? "#0B1420" : "#F6F3ED"}
                  stroke="#C5A572"
                  strokeWidth={1.5}
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, ease, delay: 0.2 + idx * 0.08 }}
                />
                {c.items.length > 1 && (
                  <text y={-16} textAnchor="middle" fontSize={11} fontWeight={600} fill="#C5A572" letterSpacing="0.1em">
                    {c.items.length}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
        <p className={`mt-4 text-[0.6rem] tracking-[0.24em] uppercase ${dark ? "text-ivory/40" : "text-charcoal/50"}`}>Alaska shown inset · Select a marker</p>
      </div>

      <div className="lg:col-span-4" aria-live="polite">
        <AnimatePresence mode="wait">
          {current && (
            <motion.div
              key={current.key}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.6, ease }}
            >
              <p className="eyebrow">{current.items[0].stateName}</p>
              <h3 className="display mt-4 text-4xl md:text-5xl">{current.city}</h3>
              <span className="mt-6 block h-px w-16 bg-gold" />
              <ul className="mt-6 space-y-5">
                {current.items.map((p) => (
                  <li key={p.slug}>
                    <Link href={`/portfolio/${p.slug}`} className="group block">
                      <span className="flex items-start justify-between gap-4">
                        <span className="font-serif text-2xl leading-tight group-hover:text-gold transition-colors">{p.name}</span>
                        <span aria-hidden className="mt-1 text-gold transition-transform group-hover:translate-x-1">→</span>
                      </span>
                      <span className={`mt-1 block text-xs tracking-[0.16em] uppercase ${dark ? "text-ivory/50" : "text-charcoal/55"}`}>
                        {p.flag ?? p.category}
                        {p.status !== "Operating" && ` · ${p.status}`}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
