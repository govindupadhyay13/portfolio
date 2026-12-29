"use client";

import { useState } from "react";
import {
  FileText,
  Menu,
  Sparkles,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { siteConfig } from "@/content/site";

export function MobileNav({
  activeSection,
  onNavigateSection,
  reducedMotion,
  onToggleReducedMotion,
  soundEnabled,
  onToggleSound,
}: {
  activeSection: string;
  onNavigateSection: (sectionId: string) => void;
  reducedMotion: boolean;
  onToggleReducedMotion: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
}) {
  const [open, setOpen] = useState(false);

  const handleNav = (id: string) => {
    setOpen(false);
    onNavigateSection(id);
  };

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls="mobile-nav-drawer"
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/15 bg-[var(--color-surface)] text-[var(--color-text)] hover:border-[var(--color-lime)]/60"
      >
        {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
      </button>

      {open && (
        <div
          id="mobile-nav-drawer"
          className="fixed inset-x-0 top-16 z-50 border-b border-white/15 bg-[#080D0B]/95 p-4 backdrop-blur-md"
        >
          <nav aria-label="Mobile sections" className="flex flex-col gap-1.5">
            {siteConfig.navigation.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav(item.id);
                  }}
                  className={`flex items-center justify-between rounded-md px-3 py-2.5 font-mono text-xs uppercase tracking-wider transition-colors ${
                    isActive
                      ? "bg-[var(--color-lime)]/15 text-[var(--color-lime)]"
                      : "text-[var(--color-text)] hover:bg-white/5"
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-lime)]" />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-white/10 pt-3">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleNav("contact");
              }}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-md bg-[var(--color-lime)] px-3 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#080D0B]"
            >
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              Resume & Contact
            </a>

            <button
              type="button"
              onClick={onToggleReducedMotion}
              aria-pressed={reducedMotion}
              className="inline-flex items-center gap-1.5 rounded-md border border-white/15 px-3 py-2 font-mono text-[11px] uppercase tracking-wider text-[var(--color-muted)]"
            >
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              {reducedMotion ? "Low Motion: On" : "Motion: Full"}
            </button>

            <button
              type="button"
              onClick={onToggleSound}
              aria-pressed={soundEnabled}
              aria-label={soundEnabled ? "Mute ambient audio" : "Enable ambient audio"}
              className="inline-flex items-center gap-1.5 rounded-md border border-white/15 px-3 py-2 font-mono text-[11px] uppercase tracking-wider text-[var(--color-muted)]"
            >
              {soundEnabled ? (
                <Volume2 className="h-3.5 w-3.5 text-[var(--color-lime)]" />
              ) : (
                <VolumeX className="h-3.5 w-3.5" />
              )}
              {soundEnabled ? "SFX On" : "Muted"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
