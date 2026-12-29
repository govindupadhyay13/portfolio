import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#080D0B] px-4 text-center text-[var(--color-text)]">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--color-lime)]">
        OUT OF BOUNDS // 404
      </p>
      <h1 className="mt-2 font-display text-6xl font-extrabold uppercase tracking-tight">
        Pitch Route Not Found
      </h1>
      <p className="mt-3 max-w-md text-sm text-[var(--color-muted)]">
        The requested route is outside the stadium boundary. Return to the main
        career journey.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex items-center rounded-md bg-[var(--color-lime)] px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-[#080D0B]"
      >
        Back to Kickoff
      </Link>
    </main>
  );
}
