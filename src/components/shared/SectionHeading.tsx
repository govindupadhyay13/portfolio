import type { ReactNode } from "react";
import type { Category, TimelineCategory } from "@/lib/content-schema";

export const CATEGORY_META: Record<
  TimelineCategory,
  { label: string; color: string; borderClass: string; badgeClass: string }
> = {
  prologue: {
    label: "PROLOGUE",
    color: "var(--color-prologue)",
    borderClass: "border-[#D5DDD8]/40",
    badgeClass: "text-[#D5DDD8] border-[#D5DDD8]/40 bg-[#D5DDD8]/10",
  },
  foundation: {
    label: "FOUNDATION",
    color: "var(--color-lime)",
    borderClass: "border-[var(--color-lime)]/50",
    badgeClass:
      "text-[var(--color-lime)] border-[var(--color-lime)]/50 bg-[var(--color-lime)]/10",
  },
  achievement: {
    label: "ACHIEVEMENT",
    color: "var(--color-achievement)",
    borderClass: "border-[var(--color-achievement)]",
    badgeClass:
      "text-[var(--color-achievement)] border-[var(--color-achievement)]/60 bg-[var(--color-achievement)]/10",
  },
  project: {
    label: "PROJECT",
    color: "var(--color-project)",
    borderClass: "border-[var(--color-project)]",
    badgeClass:
      "text-[var(--color-project)] border-[var(--color-project)]/60 bg-[var(--color-project)]/10",
  },
  research: {
    label: "RESEARCH",
    color: "var(--color-research)",
    borderClass: "border-[var(--color-research)]",
    badgeClass:
      "text-[var(--color-research)] border-[var(--color-research)]/60 bg-[var(--color-research)]/10",
  },
  leadership: {
    label: "LEADERSHIP",
    color: "var(--color-leadership)",
    borderClass: "border-[var(--color-leadership)]",
    badgeClass:
      "text-[var(--color-leadership)] border-[var(--color-leadership)]/60 bg-[var(--color-leadership)]/10",
  },
};

export function CategoryTag({
  category,
  className = "",
}: {
  category: TimelineCategory | Category;
  className?: string;
}) {
  const meta = CATEGORY_META[category];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-sm border px-2 py-0.5 font-mono text-[11px] font-semibold tracking-[0.12em] uppercase ${meta.badgeClass} ${className}`}
    >
      <span
        className="h-1.5 w-1.5 rounded-full"
        style={{ backgroundColor: meta.color }}
        aria-hidden="true"
      />
      {meta.label}
    </span>
  );
}

export function SectionHeading({
  headingId,
  eyebrow,
  title,
  description,
  category,
  rightSlot,
}: {
  headingId?: string;
  eyebrow: string;
  title: string;
  description?: string;
  category?: TimelineCategory;
  rightSlot?: ReactNode;
}) {
  const accentColor = category
    ? CATEGORY_META[category].color
    : "var(--color-lime)";

  return (
    <div className="mb-10 flex flex-col gap-5 border-b border-white/10 pb-6 md:flex-row md:items-end md:justify-between">
      <div className="max-w-3xl space-y-2.5">
        <div className="flex flex-wrap items-center gap-3">
          {category && <CategoryTag category={category} />}
          <span
            className="font-mono text-xs uppercase tracking-[0.18em]"
            style={{ color: accentColor }}
          >
            {eyebrow}
          </span>
        </div>
        <h2
          id={headingId}
          className="font-display text-4xl font-extrabold uppercase tracking-tight text-[var(--color-text)] sm:text-5xl md:text-6xl"
        >
          {title}
        </h2>
        {description && (
          <p className="max-w-2xl text-sm leading-relaxed text-[var(--color-muted)] sm:text-base">
            {description}
          </p>
        )}
      </div>
      {rightSlot && <div className="shrink-0">{rightSlot}</div>}
    </div>
  );
}
