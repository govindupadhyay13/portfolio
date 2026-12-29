"use client";

import { ArrowRight, CheckCircle2, FileSignature, Scale } from "lucide-react";
import { siteConfig } from "@/content/site";
import { Button } from "@/components/shared/Button";

export function ContractPrologue({
  onEnterTimeline,
}: {
  onEnterTimeline: () => void;
}) {
  const { prologue } = siteConfig;

  return (
    <section
      id="decision"
      aria-labelledby="decision-heading"
      className="relative border-b border-white/10 bg-[#0A110E] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[var(--color-lime)]">
            <FileSignature className="h-4 w-4" aria-hidden="true" />
            <span>{prologue.eyebrow}</span>
          </div>
          <h2
            id="decision-heading"
            className="font-display text-4xl font-extrabold uppercase tracking-tight text-[var(--color-text)] sm:text-5xl"
          >
            {prologue.heading}
          </h2>
          <p className="text-base leading-relaxed text-[var(--color-muted)] sm:text-lg">
            {prologue.narrative}
          </p>
        </div>

        {/* Two competing contract offer paths: A (Combined IIT ISM + IIM Mumbai) vs B (Selected DTU SE) */}
        <div className="grid gap-6 md:grid-cols-2">
          {/* Path A: Combined Integrated Programme Offer */}
          <article className="relative flex flex-col justify-between rounded-xl border border-white/15 bg-[var(--color-surface)]/75 p-6">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded border border-white/15 bg-black/40 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[var(--color-muted)]">
                  <Scale className="h-3 w-3" aria-hidden="true" />
                  {prologue.offerA.badge}
                </span>
                <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--color-muted)]">
                  PATH A
                </span>
              </div>

              <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-[var(--color-text)]">
                {prologue.offerA.title}
              </h3>

              <p className="text-sm font-medium text-[var(--color-text)]/90">
                {prologue.offerA.programme}
              </p>
            </div>

            <p className="mt-5 border-t border-white/10 pt-4 font-mono text-[11px] leading-relaxed text-[var(--color-muted)]">
              {prologue.offerA.note}
            </p>
          </article>

          {/* Path B: Selected DTU Software Engineering Contract */}
          <article className="relative flex flex-col justify-between rounded-xl border-2 border-[var(--color-lime)]/70 bg-gradient-to-br from-[#14221B] to-[#0D1512] p-6 shadow-[0_0_40px_rgba(199,243,107,0.08)]">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded bg-[var(--color-lime)] px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#080D0B]">
                  <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                  {prologue.offerB.badge}
                </span>
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--color-lime)]">
                  PATH B • CHOSEN
                </span>
              </div>

              <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-[var(--color-text)]">
                {prologue.offerB.title}
              </h3>

              <p className="text-sm font-semibold text-[var(--color-lime)]">
                {prologue.offerB.programme}
              </p>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
              <p className="max-w-md text-xs leading-relaxed text-[var(--color-muted)]">
                {prologue.offerB.note}
              </p>
              <Button variant="primary" onClick={onEnterTimeline}>
                Kickoff Journey
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
