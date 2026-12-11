"use client";

import Link from "next/link";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <section className="flex min-h-svh items-center bg-navy text-ivory">
      <div className="container-lux py-40 text-center">
        <p className="eyebrow">Something went wrong</p>
        <h1 className="display mt-6 text-5xl md:text-7xl">We’ll be right with you.</h1>
        <div className="mt-12 flex flex-wrap justify-center gap-4">
          <button type="button" onClick={reset} className="btn btn-gold">Try Again</button>
          <Link href="/" className="btn btn-ghost">Return Home</Link>
        </div>
      </div>
    </section>
  );
}
