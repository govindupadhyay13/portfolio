"use client";

import { useEffect, useState } from "react";
import { ArrowDown, ArrowRight, FastForward, FileText } from "lucide-react";
import { siteConfig } from "@/content/site";
import { PlayerReveal } from "@/components/intro/PlayerReveal";
import { Button } from "@/components/shared/Button";

export function IntroSection({
  reducedMotion,
  onSkipIntro,
  onJumpToProjects,
  onKickoff,
}: {
  reducedMotion: boolean;
  onSkipIntro: () => void;
  onJumpToProjects: () => void;
  onKickoff: () => void;
}) {
  // Sequence 01 (oversized masked name) -> Sequence 02 (player pull)
  const [stage, setStage] = useState<"name" | "revealed">("name");
  const isRevealed = reducedMotion || stage === "revealed";

  useEffect(() => {
    if (reducedMotion || stage === "revealed") return;

    const timer = window.setTimeout(() => {
      setStage("revealed");
    }, 950);

    return () => window.clearTimeout(timer);
  }, [reducedMotion, stage]);

  const handleSkip = () => {
    setStage("revealed");
    onSkipIntro();
  };

  return (
    <section
      id="top"
      aria-label="Identity reveal and player card"
      className="relative overflow-hidden border-b border-white/10 bg-[#080D0B]"
    >
      {/* Floodlit stadium ambient backdrop */}
      <div
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage: `url(${siteConfig.playerCard.stadiumTextureSrc})`,
          backgroundSize: "cover",
          backgroundPosition: "center 35%",
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#080D0B]/70 via-[#080D0B]/85 to-[#080D0B]"
        aria-hidden="true"
      />
      <div className="pointer-events-none absolute inset-0 stadium-grain opacity-40" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6 sm:pb-24 sm:pt-14 lg:px-8">
        {/* Top utility row with immediate Skip Intro */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/50 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--color-lime)] backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-[var(--color-lime)]" />
            SEASON 2025–2029 • {siteConfig.institutionShort}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleSkip}
              className="inline-flex items-center gap-1.5 rounded-md border border-white/20 bg-black/60 px-3 py-1.5 font-mono text-xs uppercase tracking-wider text-[var(--color-text)] backdrop-blur-sm transition-colors hover:border-[var(--color-lime)] hover:text-[var(--color-lime)]"
            >
              <FastForward className="h-3.5 w-3.5" aria-hidden="true" />
              Skip Intro
            </button>
          </div>
        </div>

        {/* Sequence 01: Dembele-inspired oversized textured name typography */}
        <div className="mb-10 select-none">
          <p className="mb-2 font-mono text-xs uppercase tracking-[0.25em] text-[var(--color-muted)]">
            01 // THE CAREER MODE
          </p>
          <h1
            className={`font-display text-[clamp(3.3rem,11.5vw,9.75rem)] font-extrabold leading-[0.86] tracking-[-0.03em] uppercase transition-all duration-700 ${
              isRevealed
                ? "scale-100 opacity-100"
                : "scale-[1.03] opacity-90"
            }`}
          >
            <span className="name-texture-mask block">GOVIND</span>
            <span className="name-texture-mask block">UPADHYAY</span>
          </h1>
        </div>

        {/* Sequence 02: Editorial positioning + Player Pull Card */}
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-6 lg:col-span-7">
            <div className="space-y-3">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--color-lime)]">
                02 // PLAYER PROFILE & PREMISE
              </p>
              <p className="font-display text-2xl font-bold tracking-wide uppercase text-[var(--color-text)] sm:text-4xl">
                “{siteConfig.tagline}”
              </p>
              <p className="max-w-2xl text-base leading-relaxed text-[var(--color-muted)] sm:text-lg">
                Software Engineering undergraduate at{" "}
                <span className="text-[var(--color-text)] font-medium">
                  {siteConfig.institutionFull}
                </span>{" "}
                focused on AI/ML systems, agentic retrieval, applied computer
                vision, and research. Follow the ball through verified
                career milestones—or jump straight to projects, research, and
                contact.
              </p>
            </div>

            {/* Recruiter quick-bypass action bar */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Button variant="primary" onClick={onKickoff}>
                Start Career Kickoff
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </Button>

              <Button variant="secondary" onClick={onJumpToProjects}>
                Jump to Flagship Projects
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>

              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  const el = document.getElementById("contact");
                  el?.scrollIntoView({
                    behavior: reducedMotion ? "auto" : "smooth",
                  });
                }}
                className="inline-flex items-center gap-2 rounded-md border border-white/15 px-4 py-2.5 text-sm font-medium text-[var(--color-muted)] transition-colors hover:border-white/30 hover:text-[var(--color-text)]"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                Resume & Contact
              </a>
            </div>

            {/* Category legend preview */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/10 pt-5 font-mono text-[11px] uppercase tracking-wider text-[var(--color-muted)]">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[var(--color-achievement)]" />
                Achievements
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[var(--color-project)]" />
                Projects
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[var(--color-research)]" />
                Research
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[var(--color-leadership)]" />
                Leadership
              </span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <PlayerReveal
              revealed={isRevealed}
              reducedMotion={reducedMotion}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
