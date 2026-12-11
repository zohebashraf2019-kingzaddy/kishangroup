"use client";

import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
import type { Property } from "@/data/properties";
import { PropertyCard } from "./PropertyCard";
import { PortfolioMap } from "./PortfolioMap";

const ease = [0.22, 1, 0.36, 1] as const;
const uniq = (a: (string | undefined)[]) => [...new Set(a.filter(Boolean) as string[])].sort();

export function PortfolioExplorer({ properties, initialBrand = "All" }: { properties: Property[]; initialBrand?: string }) {
  const [q, setQ] = useState("");
  const [category, setCategory] = useState("All");
  const [state, setState] = useState("All");
  const [city, setCity] = useState("All");
  const [brand, setBrand] = useState(initialBrand);
  const [view, setView] = useState<"grid" | "map">("grid");

  const states = uniq(properties.map((p) => p.stateName));
  const cities = uniq(properties.filter((p) => state === "All" || p.stateName === state).map((p) => p.city));
  const brands = uniq(properties.map((p) => p.brand));

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    return properties.filter(
      (p) =>
        (category === "All" || p.category === category) &&
        (state === "All" || p.stateName === state) &&
        (city === "All" || p.city === city) &&
        (brand === "All" || p.brand === brand || (brand === "Independent" && !p.brand)) &&
        (!term || [p.name, p.city, p.stateName, p.flag, p.brand].join(" ").toLowerCase().includes(term)),
    );
  }, [properties, q, category, state, city, brand]);

  const reset = () => {
    setQ("");
    setCategory("All");
    setState("All");
    setCity("All");
    setBrand("All");
  };

  const select = (label: string, value: string, set: (v: string) => void, options: string[]) => (
    <label className="block min-w-0">
      <span className="field-label">{label}</span>
      <select value={value} onChange={(e) => set(e.target.value)} className="field cursor-pointer pr-6">
        <option value="All">All</option>
        {options.map((o) => (
          <option key={o} value={o}>{o}</option>
        ))}
      </select>
    </label>
  );

  return (
    <div>
      <div role="search" className="grid gap-6 border-y border-charcoal/15 py-8 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr_1fr]">
        <label className="block sm:col-span-2 lg:col-span-1">
          <span className="field-label">Search</span>
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Property, city or brand" className="field" />
        </label>
        {select("Category", category, setCategory, ["Hospitality", "Commercial Real Estate"])}
        {select("State", state, (v) => (setState(v), setCity("All")), states)}
        {select("City", city, setCity, cities)}
        {select("Brand", brand, setBrand, [...brands, "Independent"])}
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-charcoal/65" aria-live="polite">
          Showing <strong className="font-semibold text-navy">{filtered.length}</strong> of {properties.length} properties
          {filtered.length !== properties.length && (
            <button type="button" onClick={reset} className="ml-4 text-[0.62rem] font-semibold tracking-[0.22em] text-gold uppercase link-lux">
              Clear filters
            </button>
          )}
        </p>
        <div className="flex border border-navy" role="group" aria-label="View">
          {(["grid", "map"] as const).map((v) => (
            <button
              key={v}
              type="button"
              aria-pressed={view === v}
              onClick={() => setView(v)}
              className={`px-6 py-3 text-[0.62rem] font-semibold tracking-[0.24em] uppercase transition-colors ${view === v ? "bg-navy text-ivory" : "text-navy hover:bg-ivory-2"}`}
            >
              {v === "grid" ? "Grid View" : "Map View"}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-12">
        <AnimatePresence mode="wait">
          {view === "grid" ? (
            <motion.div key="grid" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }}>
              {filtered.length === 0 ? (
                <div className="py-24 text-center">
                  <p className="font-serif text-3xl text-navy">No properties match these filters.</p>
                  <button type="button" onClick={reset} className="btn btn-outline mt-8">Reset Filters</button>
                </div>
              ) : (
                <motion.ul layout className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
                  <AnimatePresence>
                    {filtered.map((p, i) => (
                      <motion.li
                        key={p.slug}
                        layout
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.96 }}
                        transition={{ duration: 0.7, ease, delay: Math.min(i * 0.05, 0.3) }}
                      >
                        <PropertyCard p={p} priority={i < 3} />
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </motion.ul>
              )}
            </motion.div>
          ) : (
            <motion.div key="map" className="bg-navy p-6 md:p-12" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }}>
              {filtered.length ? <PortfolioMap properties={filtered} /> : <p className="py-20 text-center font-serif text-3xl text-ivory">No properties match these filters.</p>}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
