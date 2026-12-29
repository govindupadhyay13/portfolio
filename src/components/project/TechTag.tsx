export function TechTag({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center rounded border border-white/12 bg-[#09100D] px-2 py-0.5 font-mono text-[11px] text-[var(--color-muted)]">
      {label}
    </span>
  );
}
