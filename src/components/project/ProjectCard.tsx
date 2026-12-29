"use client";

import { ArrowUpRight, Globe } from "lucide-react";
import type { Project } from "@/lib/content-schema";
import { CategoryTag } from "@/components/shared/SectionHeading";
import { ProjectVisual } from "@/components/project/ProjectVisual";
import { TechTag } from "@/components/project/TechTag";
import { GitHubIcon } from "@/components/shared/BrandIcons";

export function ProjectCard({
  project,
  index,
  onOpenDetail,
}: {
  project: Project;
  index: number;
  onOpenDetail: (project: Project, triggerEl: HTMLElement | null) => void;
}) {
  return (
    <article className="flex flex-col justify-between rounded-xl border border-[var(--color-project)]/45 border-l-4 border-l-[var(--color-project)] bg-[var(--color-surface)]/85 p-5 transition-colors hover:border-[var(--color-project)]/85 hover:bg-[var(--color-surface-raised)]">
      <div>
        <div className="mb-3 flex items-center justify-between gap-2">
          <CategoryTag category="project" />
          <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--color-muted)]">
            MATCH 0{index + 1}
          </span>
        </div>

        <ProjectVisual variant={project.visualVariant} />

        <div className="mt-4 space-y-1.5">
          <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-[var(--color-text)]">
            {project.title}
          </h3>
          <p className="font-mono text-xs text-[var(--color-project)]">
            {project.subtitle}
          </p>
          <p className="pt-1 text-sm leading-relaxed text-[var(--color-muted)]">
            {project.tagline}
          </p>
        </div>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.stack.slice(0, 5).map((tech) => (
            <TechTag key={tech} label={tech} />
          ))}
        </div>
      </div>

      {/* Independent focusable actions — never wrap card in clickable div */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-4">
        <button
          type="button"
          onClick={(e) => onOpenDetail(project, e.currentTarget)}
          className="inline-flex items-center gap-1.5 rounded bg-[var(--color-project)]/15 px-3 py-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--color-project)] transition-colors hover:bg-[var(--color-project)]/25"
        >
          Case Study
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>

        <div className="flex items-center gap-2">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.title} GitHub repository`}
            className="inline-flex items-center gap-1.5 rounded border border-white/15 bg-black/30 px-2.5 py-1.5 font-mono text-xs text-[var(--color-text)] transition-colors hover:border-white/35"
          >
            <GitHubIcon className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Repo</span>
          </a>

          {project.liveDemo && (
            <a
              href={project.liveDemo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} live site`}
              className="inline-flex items-center gap-1.5 rounded border border-[var(--color-lime)]/40 bg-[var(--color-lime)]/10 px-2.5 py-1.5 font-mono text-xs text-[var(--color-lime)] transition-colors hover:bg-[var(--color-lime)]/20"
            >
              <Globe className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Live</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
