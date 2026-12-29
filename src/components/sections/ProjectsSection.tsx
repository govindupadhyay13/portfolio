"use client";

import { ArrowUpRight, FastForward, Layers } from "lucide-react";
import type { Project } from "@/lib/content-schema";
import { projects } from "@/content/projects";
import { CategoryTag, SectionHeading } from "@/components/shared/SectionHeading";
import { ProjectCard } from "@/components/project/ProjectCard";
import { Button } from "@/components/shared/Button";
import { EvidenceLinkButton } from "@/components/shared/EvidenceLink";
import { TechTag } from "@/components/project/TechTag";

export function ProjectsSection({
  onOpenDetail,
  onJumpToEnd,
}: {
  onOpenDetail: (project: Project, triggerEl: HTMLElement | null) => void;
  onJumpToEnd: () => void;
}) {
  const featured = projects.filter((p) => p.featured);
  const additional = projects.filter((p) => !p.featured);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative border-b border-white/10 bg-[#080D0B] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          headingId="projects-heading"
          category="project"
          eyebrow="05 // THE ATTACKING THIRD"
          title="Flagship Projects"
          description="Six selected systems spanning multi-agent research, voice-native desktop tooling, camera pose/vital sensing, hands-free accessibility, aquaculture intelligence, and offline CPU ranking."
          rightSlot={
            <Button variant="primary" onClick={onJumpToEnd}>
              <FastForward className="h-4 w-4" aria-hidden="true" />
              Jump to End
            </Button>
          }
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={idx}
              onOpenDetail={onOpenDetail}
            />
          ))}
        </div>

        {/* Alternate / Additional Work Strip (Digital Twin) */}
        {additional.length > 0 && (
          <div className="mt-12 rounded-xl border border-[var(--color-project)]/30 bg-[#0D1612] p-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[var(--color-project)]">
                <Layers className="h-4 w-4" aria-hidden="true" />
                <span>Additional / Alternate Systems Work</span>
              </div>
              <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--color-muted)]">
                Bench Selection
              </span>
            </div>

            {additional.map((project) => (
              <div
                key={project.id}
                className="flex flex-col justify-between gap-4 border-t border-white/10 pt-4 lg:flex-row lg:items-center"
              >
                <div className="max-w-3xl space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <CategoryTag category="project" />
                    <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-[var(--color-text)]">
                      {project.title}
                    </h3>
                  </div>
                  <p className="text-sm leading-relaxed text-[var(--color-muted)]">
                    {project.tagline}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.stack.map((tech) => (
                      <TechTag key={tech} label={tech} />
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={(e) => onOpenDetail(project, e.currentTarget)}
                    className="inline-flex items-center gap-1.5 rounded bg-[var(--color-project)]/15 px-3 py-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--color-project)] hover:bg-[var(--color-project)]/25"
                  >
                    Case Study
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  {project.evidence.map((link) => (
                    <EvidenceLinkButton
                      key={`${project.id}-${link.label}`}
                      link={link}
                      accentColor="var(--color-project)"
                      compact
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
