"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ArrowRight, Compass, FastForward } from "lucide-react";
import type { TimelineItem } from "@/lib/content-schema";
import {
  computeJourneyProgress,
  getActiveMilestoneIndex,
} from "@/lib/scroll-progress";
import { soundEngine } from "@/lib/sound";
import { MilestonePanel } from "@/components/journey/MilestonePanel";
import { SceneFallback } from "@/components/journey/SceneFallback";
import { CATEGORY_META, SectionHeading } from "@/components/shared/SectionHeading";
import { Button } from "@/components/shared/Button";

const StadiumScene = dynamic(
  () => import("@/components/journey/StadiumScene"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center rounded-xl border border-white/10 bg-[#08100C] font-mono text-xs uppercase tracking-widest text-[var(--color-muted)]">
        Initializing Pitch Telemetry...
      </div>
    ),
  }
);

let cachedWebGL: boolean | null = null;

function detectWebGL(): boolean {
  if (typeof window === "undefined") return false;
  if (cachedWebGL !== null) return cachedWebGL;
  try {
    const canvas = document.createElement("canvas");
    cachedWebGL = Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
  } catch {
    cachedWebGL = false;
  }
  return cachedWebGL;
}

const emptySubscribe = () => () => {};

export function JourneyController({
  items,
  reducedMotion,
  onProgressChange,
  onActiveMilestoneChange,
  onJumpToProjects,
  onSelectLinkedProject,
}: {
  items: TimelineItem[];
  reducedMotion: boolean;
  onProgressChange: (p: number) => void;
  onActiveMilestoneChange: (item: TimelineItem) => void;
  onJumpToProjects: () => void;
  onSelectLinkedProject: (projectId: string) => void;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);
  const lastActiveRef = useRef(0);

  const [progress, setProgress] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const webglSupported = useSyncExternalStore(
    emptySubscribe,
    detectWebGL,
    () => false
  );

  // Canonical document-scroll -> progress synchronization (forward & reverse)
  useEffect(() => {
    let rafId = 0;

    const syncFromScroll = () => {
      const el = trackRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const scrollY = window.scrollY;
      const start = scrollY + rect.top - 96;
      const span = Math.max(1, el.offsetHeight - window.innerHeight * 0.85);
      const end = start + span;

      const nextProgress = computeJourneyProgress(scrollY, start, end);
      progressRef.current = nextProgress;
      setProgress(nextProgress);
      onProgressChange(nextProgress);

      const nextIdx = getActiveMilestoneIndex(items, nextProgress);
      if (nextIdx !== -1 && nextIdx !== lastActiveRef.current) {
        lastActiveRef.current = nextIdx;
        setActiveIndex(nextIdx);
        onActiveMilestoneChange(items[nextIdx]);
        soundEngine.playMilestoneTick();
      }
    };

    const handleScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(syncFromScroll);
    };

    syncFromScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [items, onActiveMilestoneChange, onProgressChange]);

  const jumpToMilestone = (index: number) => {
    const target = items[index];
    if (!target) return;

    setActiveIndex(index);
    lastActiveRef.current = index;
    progressRef.current = target.progress;
    setProgress(target.progress);
    onProgressChange(target.progress);
    onActiveMilestoneChange(target);

    const el = trackRef.current;
    if (el && !reducedMotion && window.innerWidth >= 1024) {
      const rect = el.getBoundingClientRect();
      const start = window.scrollY + rect.top - 96;
      const span = Math.max(1, el.offsetHeight - window.innerHeight * 0.85);
      const targetY = start + target.progress * span;
      window.scrollTo({ top: targetY, behavior: "smooth" });
    }
  };

  const activeItem = items[activeIndex] ?? items[0];
  const use3D = webglSupported && !reducedMotion;

  return (
    <section
      id="timeline"
      aria-labelledby="timeline-heading"
      className="relative border-b border-white/10 bg-[#070C0A] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          headingId="timeline-heading"
          eyebrow="03 // MATCH-BY-MATCH TIMELINE"
          title="The Career Pitch"
          description="Scroll naturally to guide the ball downfield through verified milestones, scholarships, hackathons, and research—or select any stop directly."
          rightSlot={
            <Button variant="secondary" onClick={onJumpToProjects}>
              <FastForward className="h-4 w-4" aria-hidden="true" />
              Jump to Projects
            </Button>
          }
        />

        {/* Interactive milestone stepper pills (keyboard & quick jump) */}
        <div
          className="mb-6 flex flex-wrap items-center gap-2"
          role="tablist"
          aria-label="Career timeline stops"
        >
          {items.map((item, idx) => {
            const isActive = idx === activeIndex;
            const color = CATEGORY_META[item.category].color;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => jumpToMilestone(idx)}
                className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-all ${
                  isActive
                    ? "bg-[#14201B] text-[var(--color-text)] shadow-sm"
                    : "border-white/10 bg-black/30 text-[var(--color-muted)] hover:border-white/25 hover:text-[var(--color-text)]"
                }`}
                style={isActive ? { borderColor: color } : undefined}
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: color }}
                  aria-hidden="true"
                />
                <span>{item.code}</span>
                <span className="hidden sm:inline">• {item.shortLabel}</span>
              </button>
            );
          })}
        </div>

        {/* Desktop scroll-linked pitch journey (no scroll-jacking: sticky viewport inside natural height) */}
        <div
          ref={trackRef}
          className={reducedMotion ? "relative" : "relative lg:min-h-[300vh]"}
        >
          <div className="lg:sticky lg:top-20 lg:grid lg:h-[calc(100vh-6.5rem)] lg:grid-cols-12 lg:items-stretch lg:gap-6">
            {/* Pitch Scene (3D WebGL on desktop when allowed, 2D SVG fallback otherwise) */}
            <div className="relative mb-6 h-[240px] overflow-hidden rounded-xl border border-white/10 bg-[#080F0C] sm:h-[300px] lg:col-span-7 lg:mb-0 lg:h-full">
              {use3D ? (
                <div className="hidden h-full w-full lg:block">
                  <StadiumScene
                    items={items}
                    activeIndex={activeIndex}
                    progressRef={progressRef}
                  />
                </div>
              ) : null}

              {/* Always show clean 2D tactical fallback on mobile/tablet OR when WebGL/motion disabled */}
              <div className={use3D ? "h-full w-full lg:hidden" : "h-full w-full"}>
                <SceneFallback
                  items={items}
                  activeIndex={activeIndex}
                  progress={progress}
                />
              </div>

              {/* Subtle match telemetry HUD overlay (does not obscure ball in lower-middle foreground) */}
              <div className="pointer-events-none absolute inset-x-4 top-4 flex items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2 rounded border border-white/15 bg-[#080D0B]/80 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-[var(--color-lime)] backdrop-blur-sm">
                  <Compass className="h-3 w-3" aria-hidden="true" />
                  <span>
                    {use3D ? "LIVE 3D PITCH TRACKING" : "TACTICAL PITCH VIEW"}
                  </span>
                </div>
                <div className="rounded border border-white/15 bg-[#080D0B]/80 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-[var(--color-muted)] backdrop-blur-sm">
                  MATCH PROGRESS {Math.round(progress * 100)}%
                </div>
              </div>
            </div>

            {/* Active milestone evidence panel */}
            <div className="flex flex-col justify-between gap-4 lg:col-span-5">
              {activeItem && (
                <MilestonePanel
                  item={activeItem}
                  onSelectLinkedProject={onSelectLinkedProject}
                />
              )}

              <div className="flex items-center justify-between rounded-lg border border-white/10 bg-[#0B120F] px-4 py-3 font-mono text-xs text-[var(--color-muted)]">
                <span>
                  STOP {activeIndex + 1} / {items.length}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={activeIndex <= 0}
                    onClick={() => jumpToMilestone(Math.max(0, activeIndex - 1))}
                    className="rounded border border-white/15 px-2.5 py-1 text-[11px] uppercase hover:border-white/35 disabled:opacity-40"
                  >
                    Prev
                  </button>
                  <button
                    type="button"
                    disabled={activeIndex >= items.length - 1}
                    onClick={() =>
                      jumpToMilestone(
                        Math.min(items.length - 1, activeIndex + 1)
                      )
                    }
                    className="inline-flex items-center gap-1 rounded border border-[var(--color-lime)]/50 bg-[var(--color-lime)]/10 px-2.5 py-1 text-[11px] uppercase text-[var(--color-lime)] hover:bg-[var(--color-lime)]/20 disabled:opacity-40"
                  >
                    Next
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Semantic accessible chronological index for screen readers & quick inspection */}
        <details className="mt-8 rounded-xl border border-white/10 bg-[#0B120F] p-4">
          <summary className="cursor-pointer font-mono text-xs uppercase tracking-wider text-[var(--color-text)] hover:text-[var(--color-lime)]">
            View Full Chronological Milestone Index ({items.length} Stops)
          </summary>
          <ol className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item, idx) => (
              <li
                key={item.id}
                className="rounded-lg border border-white/10 bg-[var(--color-surface)] p-3.5"
                style={{
                  borderLeftWidth: "3px",
                  borderLeftColor: CATEGORY_META[item.category].color,
                }}
              >
                <div className="mb-1 flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-wider text-[var(--color-muted)]">
                  <span>
                    {item.code} • {CATEGORY_META[item.category].label}
                  </span>
                  <span>{item.dateLabel}</span>
                </div>
                <button
                  type="button"
                  onClick={() => jumpToMilestone(idx)}
                  className="text-left font-display text-lg font-bold uppercase text-[var(--color-text)] hover:text-[var(--color-lime)]"
                >
                  {item.title}
                </button>
                <p className="mt-1 text-xs text-[var(--color-muted)]">
                  {item.summary}
                </p>
              </li>
            ))}
          </ol>
        </details>
      </div>
    </section>
  );
}
