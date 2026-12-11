"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";

/**
 * next/image with a branded fallback: if a photo is missing or fails to load,
 * a navy plate with the Kishan mark is shown instead of a broken image.
 */
export function SmartImage({ label, className = "", ...props }: ImageProps & { label?: string }) {
  const [failed, setFailed] = useState(!props.src);
  if (failed) return <Plate label={label} className={className} />;
  return <Image {...props} className={className} onError={() => setFailed(true)} alt={props.alt} />;
}

export function Plate({ label, sub, className = "" }: { label?: string; sub?: string; className?: string }) {
  return (
    <div className={`absolute inset-0 flex flex-col items-center justify-center overflow-hidden bg-navy-2 ${className}`}>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,rgba(197,165,114,0.16),transparent_60%),radial-gradient(ellipse_at_80%_90%,rgba(24,38,58,0.9),transparent_60%)]" />
      <svg aria-hidden viewBox="0 0 400 300" className="absolute inset-0 h-full w-full opacity-[0.12]" preserveAspectRatio="xMidYMid slice">
        {Array.from({ length: 14 }).map((_, i) => (
          <line key={i} x1={i * 30} y1="300" x2={i * 30 + 120} y2="0" stroke="#C5A572" strokeWidth="0.5" />
        ))}
      </svg>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/brand/kishan-mark-gold.png" alt="" className="relative w-16 opacity-60" />
      {label && <p className="relative mt-6 px-6 text-center font-serif text-2xl text-ivory/90">{label}</p>}
      {sub && <p className="relative mt-2 text-[0.6rem] font-semibold tracking-[0.28em] text-gold/80 uppercase">{sub}</p>}
    </div>
  );
}
