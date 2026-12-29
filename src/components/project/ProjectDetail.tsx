"use client";

import { useEffect, useRef } from "react";
import { AlertCircle, CheckCircle2, X } from "lucide-react";
import type { Project } from "@/lib/content-schema";
import { CategoryTag } from "@/components/shared/SectionHeading";
import { EvidenceLinkButton } from "@/components/shared/EvidenceLink";
import { ProjectVisual } from "@/components/project/ProjectVisual";
import { TechTag } from "@/components/project/TechTag";

export function ProjectDetail({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-detail-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[var(--color-project)]/60 bg-[#0D1512] p-6 shadow-2xl sm:p-8">
        <div className="mb-5 flex items-start justify-between gap-4 border-b border-white/10 pb-4">
          <div className="space-y-1.5">
            <CategoryTag category="project" />
            <h3
              id="project-detail-title"
              className="font-display text-3xl font-extrabold uppercase tracking-wide text-[var(--color-text)] sm:text-4xl"
            >
              {project.title}
            </h3>
            <p className="font-mono text-xs text-[var(--color-project)]">
              {project.subtitle}
            </p>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close project case study"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-white/15 bg-black/40 text-[var(--color-text)] hover:border-[var(--color-lime)] hover:text-[var(--color-lime)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-6">
          <ProjectVisual variant={project.visualVariant} />

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="rounded-lg border border-white/10 bg-[#0A100D] p-4">
              <h4 className="mb-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--color-project)]">
                Problem
              </h4>
              <p className="text-sm leading-relaxed text-[var(--color-muted)]">
                {project.problem}
              </p>
            </div>
            <div className="rounded-lg border border-white/10 bg-[#0A100D] p-4">
              <h4 className="mb-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--color-lime)]">
                Solution
              </h4>
              <p className="text-sm leading-relaxed text-[var(--color-muted)]">
                {project.solution}
              </p>
            </div>
          </div>

          <div>
            <h4 className="mb-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--color-text)]">
              System Architecture & Engineering Decisions
            </h4>
            <p className="mb-3 text-sm leading-relaxed text-[var(--color-muted)]">
              {project.architectureSummary}
            </p>
            <ul className="space-y-2">
              {project.engineeringDecisions.map((decision) => (
                <li
                  key={decision}
                  className="flex items-start gap-2 text-sm text-[var(--color-text)]/90"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-project)]"
                    aria-hidden="true"
                  />
                  <span>{decision}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-lg border border-white/10 bg-[#0A100D] p-4">
              <h4 className="mb-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--color-lime)]">
                Verified Outcomes
              </h4>
              <ul className="space-y-1.5 text-xs leading-relaxed text-[var(--color-muted)]">
                {project.outcomes.map((o) => (
                  <li key={o}>• {o}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-lg border border-white/10 bg-[#0A100D] p-4">
              <h4 className="mb-2 flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--color-achievement)]">
                <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                Scope & Attribution Notes
              </h4>
              <p className="mb-2 text-xs leading-relaxed text-[var(--color-muted)]">
                {project.contribution}
              </p>
              {project.limitations.map((lim) => (
                <p
                  key={lim}
                  className="text-xs leading-relaxed text-[var(--color-muted)]"
                >
                  • {lim}
                </p>
              ))}
            </div>
          </div>

          <div>
            <h4 className="mb-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">
              Technology Stack
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <TechTag key={tech} label={tech} />
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 border-t border-white/10 pt-4">
            {project.evidence.map((link) => (
              <EvidenceLinkButton
                key={`${project.id}-${link.label}`}
                link={link}
                accentColor="var(--color-project)"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
