export default function Loading() {
  return (
    <div className="flex min-h-svh items-center justify-center bg-navy" role="status" aria-label="Loading">
      <span className="block h-px w-24 overflow-hidden bg-ivory/15">
        <span className="block h-full w-full origin-left animate-pulse bg-gold" />
      </span>
    </div>
  );
}
