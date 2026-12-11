import Image from "next/image";
import Link from "next/link";

/** Official Kishan Group logo (extracted from the existing site artwork — unaltered). */
export function Logo({ variant = "full", tone = "white", className = "" }: { variant?: "full" | "mark"; tone?: "white" | "gold"; className?: string }) {
  const src = `/brand/kishan-${variant === "full" ? "logo" : "mark"}-${tone}.png`;
  const [w, h] = variant === "full" ? [456, 292] : [289, 193];
  return <Image src={src} alt="The Kishan Group — A Lodging Company" width={w} height={h} className={className} priority />;
}

export function HeaderLogo({ compact, onClick }: { compact: boolean; onClick?: React.MouseEventHandler<HTMLAnchorElement> }) {
  return (
    <Link href="/" onClick={onClick} aria-label="The Kishan Group home" className="flex items-center gap-3">
      <Logo variant="mark" className={`h-auto transition-all duration-500 ${compact ? "w-10" : "w-12"}`} />
      <span className="flex flex-col leading-none">
        <span className="font-serif text-[1.35rem] tracking-[0.12em] text-ivory uppercase">Kishan Group</span>
        <span className="mt-1 text-[0.55rem] font-semibold tracking-[0.42em] text-gold uppercase">A Lodging Company</span>
      </span>
    </Link>
  );
}
