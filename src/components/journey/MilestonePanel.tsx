import { ArrowUpRight, CheckCircle2, Clock } from "lucide-react";
import type { TimelineItem } from "@/lib/content-schema";
import { CATEGORY_META, CategoryTag } from "@/components/shared/SectionHeading";
import { EvidenceLinkButton } from "@/components/shared/EvidenceLink";
import { ImageFrame } from "@/components/shared/ImageFrame";

export function MilestonePanel({
  item,
  onSelectLinkedProject,
}: {
  item: TimelineItem;
  onSelectLinkedProject?: (projectId: string) => void;
}) {
  const meta = CATEGORY_META[item.category];

  return (
    <article
      className="relative overflow-hidden rounded-xl border bg-[#0E1613]/95 p-5 shadow-[0_24px_50px_rgba(0,0,0,0.6)] backdrop-blur-md transition-all duration-300"
      style={{
        borderColor: `color-mix(in srgb, ${meta.color} 55%, rgba(255,255,255,0.12))`,
        borderLeftWidth: "4px",
        borderLeftColor: meta.color,
      }}
    >
      {/* Header row: category label + code + date */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <CategoryTag category={item.category} />
          <span className="font-mono text-xs font-semibold text-[var(--color-muted)]">
            {item.code}
          </span>
        </div>
        {item.dateLabel && (
          <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--color-muted)]">
            {item.dateLabel}
          </span>
        )}
      </div>

      {/* Milestone visual frame / placeholder */}
      <div className="mb-4">
        <ImageFrame
          src={item.image}
          alt={item.title}
          placeholderCode={`${item.code} // ${meta.label}`}
          placeholderHint={
            item.placeholderLabel ?? "Milestone visual / evidence slot ready"
          }
          accentColor={meta.color}
          aspectClass="aspect-[16/8.5]"
        />
      </div>

      {/* Title & summary */}
      <div className="space-y-2">
        <h3 className="font-display text-2xl font-bold leading-tight uppercase tracking-wide text-[var(--color-text)] sm:text-3xl">
          {item.title}
        </h3>
        <p className="text-sm leading-relaxed text-[var(--color-text)]/90">
          {item.summary}
        </p>
        {item.detail && (
          <p className="text-xs leading-relaxed text-[var(--color-muted)]">
            {item.detail}
          </p>
        )}
      </div>

      {/* Verification badge */}
      <div className="mt-3 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-[var(--color-muted)]">
        {item.status === "verified" ? (
          <>
            <CheckCircle2
              className="h-3.5 w-3.5 text-[var(--color-lime)]"
              aria-hidden="true"
            />
            <span>Publicly corroborated milestone</span>
          </>
        ) : (
          <>
            <Clock
              className="h-3.5 w-3.5 text-[var(--color-achievement)]"
              aria-hidden="true"
            />
            <span>
              {item.status === "needs-confirmation"
                ? "User-supplied • Evidence pending confirmation"
                : "User-supplied detail"}
            </span>
          </>
        )}
      </div>

      {/* Independent focusable action links */}
      <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-white/10 pt-3">
        {item.evidence.map((link) => (
          <EvidenceLinkButton
            key={`${item.id}-${link.label}`}
            link={link}
            accentColor={meta.color}
            compact
          />
        ))}
        {item.linkedProjectId && onSelectLinkedProject && (
          <button
            type="button"
            onClick={() => onSelectLinkedProject(item.linkedProjectId!)}
            className="inline-flex items-center gap-1 rounded border border-[var(--color-project)]/50 bg-[var(--color-project)]/10 px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--color-project)] transition-colors hover:bg-[var(--color-project)]/20"
          >
            Inspect Project Case Study
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        )}
      </div>
    </article>
  );
}
