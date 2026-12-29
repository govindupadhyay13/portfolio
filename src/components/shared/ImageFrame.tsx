import { Award, Image as ImageIcon } from "lucide-react";

/**
 * Renders either an approved image asset or an explicit, deliberate
 * Achievement Evidence Placeholder frame per user instructions.
 */
export function ImageFrame({
  src,
  alt,
  placeholderCode,
  placeholderHint,
  accentColor = "var(--color-achievement)",
  aspectClass = "aspect-[16/9]",
}: {
  src?: string;
  alt: string;
  placeholderCode: string;
  placeholderHint: string;
  accentColor?: string;
  aspectClass?: string;
}) {
  if (src) {
    return (
      <div
        className={`relative w-full overflow-hidden rounded-md border border-white/10 bg-[#0A100D] ${aspectClass}`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative flex w-full flex-col justify-between overflow-hidden rounded-md border border-dashed bg-[#0A110E] p-4 ${aspectClass}`}
      style={{ borderColor: `color-mix(in srgb, ${accentColor} 45%, transparent)` }}
      role="img"
      aria-label={`${placeholderCode}: ${placeholderHint}`}
    >
      {/* Subtle tactical pitch grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(243,245,241,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(243,245,241,0.08) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
        aria-hidden="true"
      />
      <div className="relative z-10 flex items-center justify-between gap-2">
        <span
          className="inline-flex items-center gap-1.5 rounded bg-black/50 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider uppercase"
          style={{ color: accentColor }}
        >
          <Award className="h-3 w-3" aria-hidden="true" />
          {placeholderCode}
        </span>
        <span className="rounded border border-white/10 bg-black/40 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[var(--color-muted)]">
          IMAGE PLACEHOLDER
        </span>
      </div>

      <div className="relative z-10 my-auto flex flex-col items-center justify-center gap-2 py-3 text-center">
        <div
          className="flex h-10 w-10 items-center justify-center rounded-full border bg-black/40"
          style={{ borderColor: `color-mix(in srgb, ${accentColor} 50%, transparent)` }}
        >
          <ImageIcon
            className="h-5 w-5"
            style={{ color: accentColor }}
            aria-hidden="true"
          />
        </div>
        <p className="max-w-[26ch] text-xs leading-snug text-[var(--color-muted)]">
          {placeholderHint}
        </p>
      </div>

      <div className="relative z-10 flex items-center justify-between border-t border-white/10 pt-2 font-mono text-[10px] text-[var(--color-muted)]">
        <span>ASSET SLOT READY</span>
        <span>CLICK EVIDENCE BELOW</span>
      </div>
    </div>
  );
}
