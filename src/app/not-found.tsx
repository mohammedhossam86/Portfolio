import Link from "next/link";

export default function NotFound() {
  return (
    <main
      id="main-content"
      className="min-h-screen flex items-center justify-center px-4 py-16 bg-[var(--color-bg-primary)] text-[var(--color-text-primary)]"
    >
      <div className="max-w-md w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-8 text-center">
        <p className="font-mono text-xs uppercase tracking-widest text-[var(--color-accent)] font-semibold mb-3">
          404 — Not Found
        </p>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--color-text-primary)] mb-3">
          Page not found
        </h1>
        <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed mb-6">
          The route you requested does not exist or has been moved.
        </p>
        <Link
          href="/"
          className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-[var(--color-accent-solid)] hover:bg-[#9a3412] text-white font-mono text-xs font-semibold transition-colors"
        >
          Back to Home
        </Link>
      </div>
    </main>
  );
}

