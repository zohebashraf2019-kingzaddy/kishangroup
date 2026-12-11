import Link from "next/link";

export default function NotFound() {
  return (
    <section className="relative flex min-h-svh items-center bg-navy text-ivory grain">
      <div className="container-lux py-40 text-center">
        <p className="eyebrow">Error 404</p>
        <h1 className="display mt-6 text-6xl md:text-8xl">This page has checked out.</h1>
        <p className="mx-auto mt-6 max-w-md text-ivory/65">The page you’re looking for may have moved. Let us show you the way back.</p>
        <div className="mt-12 flex flex-wrap justify-center gap-4">
          <Link href="/" className="btn btn-gold">Return Home</Link>
          <Link href="/portfolio" className="btn btn-ghost">View Portfolio</Link>
        </div>
      </div>
    </section>
  );
}
