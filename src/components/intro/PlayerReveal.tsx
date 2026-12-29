"use client";

import { ShieldCheck, Sparkles } from "lucide-react";
import { siteConfig } from "@/content/site";

/**
 * Original Obsidian-Stadium Player Card inspired by football career-mode reveals.
 * Displays strictly verified identity facts (no fabricated 0–99 FIFA ratings).
 */
export function PlayerReveal({
  revealed,
  reducedMotion,
}: {
  revealed: boolean;
  reducedMotion: boolean;
}) {
  return (
    <div
      className={`relative mx-auto w-full max-w-[340px] transition-all duration-700 ease-out ${
        revealed || reducedMotion
          ? "translate-y-0 scale-100 opacity-100"
          : "translate-y-6 scale-95 opacity-0"
      }`}
    >
      {/* Subtle outer stadium rim glow */}
      <div
        className="pointer-events-none absolute -inset-3 rounded-3xl bg-gradient-to-b from-[var(--color-lime)]/25 via-[var(--color-project)]/10 to-transparent blur-2xl"
        aria-hidden="true"
      />

      {/* Shield-shaped original card frame */}
      <div className="relative overflow-hidden rounded-2xl border border-[var(--color-lime)]/45 bg-gradient-to-b from-[#16231D] via-[#0E1612] to-[#080D0B] p-4 shadow-[0_24px_60px_rgba(0,0,0,0.65)]">
        {/* Top broadcast telemetry strip */}
        <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-2.5">
          <div className="flex items-center gap-2">
            <span className="rounded bg-[var(--color-lime)] px-2 py-0.5 font-mono text-[10px] font-bold tracking-widest uppercase text-[#080D0B]">
              {siteConfig.roleBadge}
            </span>
            <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--color-muted)]">
              2025–2029
            </span>
          </div>
          <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold tracking-wider text-[var(--color-text)]">
            <span className="inline-flex h-2 w-2 rounded-full bg-[var(--color-lime)]" />
            {siteConfig.nationCode}
          </div>
        </div>

        {/* Portrait frame */}
        <div className="relative aspect-[4/4.3] w-full overflow-hidden rounded-xl border border-white/10 bg-[#080D0B]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={siteConfig.playerCard.portraitSrc}
            alt={siteConfig.playerCard.portraitAlt}
            className="h-full w-full object-cover object-top"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080D0B] via-transparent to-transparent"
            aria-hidden="true"
          />

          {/* Overlay identity crest */}
          <div className="absolute inset-x-3 bottom-3 flex items-end justify-between gap-2">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--color-lime)]">
                {siteConfig.institutionShort} • {siteConfig.nation}
              </p>
              <h2 className="font-display text-3xl font-extrabold leading-none tracking-tight uppercase text-[var(--color-text)]">
                {siteConfig.owner}
              </h2>
            </div>
            <span
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--color-lime)]/40 bg-[#080D0B]/85 text-[var(--color-lime)]"
              title="Verified Portfolio Identity"
            >
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>
        </div>

        {/* Factual attribute grid (replaces fake FIFA numeric stats) */}
        <div className="mt-3 grid grid-cols-2 gap-2">
          {siteConfig.playerCard.factualAttributes.map((attr) => (
            <div
              key={attr.label}
              className="rounded-lg border border-white/10 bg-[#0A110E] px-2.5 py-2"
            >
              <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-[var(--color-muted)]">
                {attr.label}
              </p>
              <p className="mt-0.5 font-mono text-xs font-semibold text-[var(--color-text)]">
                {attr.value}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-2.5 font-mono text-[10px] uppercase tracking-wider text-[var(--color-muted)]">
          <span className="inline-flex items-center gap-1 text-[var(--color-lime)]">
            <Sparkles className="h-3 w-3" aria-hidden="true" />
            CAREER MODE EDITION
          </span>
          <span>ORIGINAL CARD</span>
        </div>
      </div>
    </div>
  );
}
