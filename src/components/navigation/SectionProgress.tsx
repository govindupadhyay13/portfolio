export function SectionProgress({
  progress,
  activeLabel,
}: {
  progress: number;
  activeLabel?: string;
}) {
  const pct = Math.round(Math.min(1, Math.max(0, progress)) * 100);

  return (
    <div
      className="relative h-0.5 w-full bg-white/10"
      role="progressbar"
      aria-label="Career journey progress"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={pct}
      aria-valuetext={activeLabel ? `${pct}% — ${activeLabel}` : `${pct}%`}
    >
      <div
        className="h-full bg-[var(--color-lime)] transition-[width] duration-150 ease-out"
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}
