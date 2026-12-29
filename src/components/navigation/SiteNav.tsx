"use client";

import { FileText, Sparkles, Volume2, VolumeX } from "lucide-react";
import { siteConfig } from "@/content/site";
import { MobileNav } from "@/components/navigation/MobileNav";
import { SectionProgress } from "@/components/navigation/SectionProgress";

export function SiteNav({
  activeSection,
  journeyProgress,
  activeMilestoneLabel,
  onNavigateSection,
  reducedMotion,
  onToggleReducedMotion,
  soundEnabled,
  onToggleSound,
}: {
  activeSection: string;
  journeyProgress: number;
  activeMilestoneLabel?: string;
  onNavigateSection: (sectionId: string) => void;
  reducedMotion: boolean;
  onToggleReducedMotion: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
}) {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#080D0B]/90 backdrop-blur-md">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-[var(--color-lime)] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-bold focus:text-[#080D0B]"
      >
        Skip to content
      </a>

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onNavigateSection("top");
          }}
          className="flex items-center gap-2.5 text-left"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded border border-[var(--color-lime)]/40 bg-[var(--color-lime)]/15 font-display text-lg font-extrabold tracking-wide text-[var(--color-lime)]">
            {siteConfig.shortMark}
          </span>
          <div className="hidden sm:block">
            <p className="font-display text-lg font-bold leading-none tracking-wider uppercase text-[var(--color-text)]">
              {siteConfig.owner}
            </p>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--color-muted)]">
              Career Mode • DTU SE
            </p>
          </div>
        </a>

        <nav
          aria-label="Primary sections"
          className="hidden items-center gap-1 lg:flex"
        >
          {siteConfig.navigation.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateSection(item.id);
                }}
                aria-current={isActive ? "true" : undefined}
                className={`rounded px-3 py-1.5 font-mono text-xs uppercase tracking-wider transition-colors ${
                  isActive
                    ? "bg-[var(--color-lime)]/15 text-[var(--color-lime)]"
                    : "text-[var(--color-muted)] hover:bg-white/5 hover:text-[var(--color-text)]"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleReducedMotion}
            aria-pressed={reducedMotion}
            title={
              reducedMotion
                ? "Low-motion mode active (click to enable full animation)"
                : "Enable low-motion mode"
            }
            className={`hidden items-center gap-1.5 rounded border px-2.5 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors md:inline-flex ${
              reducedMotion
                ? "border-[var(--color-lime)]/60 bg-[var(--color-lime)]/15 text-[var(--color-lime)]"
                : "border-white/15 text-[var(--color-muted)] hover:border-white/30 hover:text-[var(--color-text)]"
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{reducedMotion ? "Low Motion" : "Full Motion"}</span>
          </button>

          <button
            type="button"
            onClick={onToggleSound}
            aria-pressed={soundEnabled}
            aria-label={soundEnabled ? "Mute stadium SFX" : "Enable stadium SFX"}
            title={soundEnabled ? "Mute stadium audio cues" : "Opt-in stadium audio cues"}
            className={`hidden h-8 w-8 items-center justify-center rounded border transition-colors sm:inline-flex ${
              soundEnabled
                ? "border-[var(--color-lime)]/60 bg-[var(--color-lime)]/15 text-[var(--color-lime)]"
                : "border-white/15 text-[var(--color-muted)] hover:border-white/30 hover:text-[var(--color-text)]"
            }`}
          >
            {soundEnabled ? (
              <Volume2 className="h-4 w-4" aria-hidden="true" />
            ) : (
              <VolumeX className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              onNavigateSection("contact");
            }}
            className="hidden items-center gap-1.5 rounded bg-[var(--color-lime)] px-3 py-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#080D0B] transition-colors hover:bg-[#d8fa8b] sm:inline-flex"
          >
            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
            Resume
          </a>

          <MobileNav
            activeSection={activeSection}
            onNavigateSection={onNavigateSection}
            reducedMotion={reducedMotion}
            onToggleReducedMotion={onToggleReducedMotion}
            soundEnabled={soundEnabled}
            onToggleSound={onToggleSound}
          />
        </div>
      </div>

      <SectionProgress
        progress={journeyProgress}
        activeLabel={activeMilestoneLabel}
      />
    </header>
  );
}
