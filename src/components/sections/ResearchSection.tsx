import { BookOpen, FlaskConical, Users } from "lucide-react";
import { researchWorks } from "@/content/research";
import { CategoryTag, SectionHeading } from "@/components/shared/SectionHeading";
import { EvidenceLinkButton } from "@/components/shared/EvidenceLink";

export function ResearchSection() {
  const featured = researchWorks.filter((r) => r.featured);
  const ongoing = researchWorks.filter((r) => !r.featured);

  return (
    <section
      id="research"
      aria-labelledby="research-heading"
      className="relative border-b border-white/10 bg-[#0A100D] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          headingId="research-heading"
          category="research"
          eyebrow="06 // ACADEMIC & EVALUATION WORK"
          title="Research"
          description="Published/conference-milestone research and carefully qualified ongoing explorations—kept distinct from engineering products with explicit publication status."
        />

        {/* Featured Paper: Trust.EO */}
        {featured.map((paper) => (
          <article
            key={paper.id}
            className="mb-8 rounded-xl border border-[var(--color-research)]/55 border-l-4 border-l-[var(--color-research)] bg-[var(--color-surface)]/90 p-6 sm:p-8"
          >
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <CategoryTag category="research" />
                <span className="rounded border border-[var(--color-research)]/40 bg-[var(--color-research)]/15 px-2.5 py-0.5 font-mono text-[11px] font-medium uppercase tracking-wider text-[var(--color-research)]">
                  {paper.statusLabel}
                </span>
              </div>
              {paper.dateLabel && (
                <span className="font-mono text-xs text-[var(--color-muted)]">
                  {paper.dateLabel}
                </span>
              )}
            </div>

            <h3 className="font-display text-2xl font-bold leading-snug uppercase tracking-wide text-[var(--color-text)] sm:text-4xl">
              {paper.title}
            </h3>

            {paper.venue && (
              <p className="mt-2 flex items-center gap-2 font-mono text-xs text-[var(--color-research)]">
                <BookOpen className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{paper.venue}</span>
              </p>
            )}

            {(paper.authors || paper.mentor) && (
              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-[var(--color-muted)]">
                {paper.authors && (
                  <span className="inline-flex items-center gap-1.5">
                    <Users className="h-3.5 w-3.5" aria-hidden="true" />
                    Authors: {paper.authors.join(", ")}
                  </span>
                )}
                {paper.mentor && <span>• Mentor: {paper.mentor}</span>}
              </div>
            )}

            <div className="mt-6 grid gap-6 border-t border-white/10 pt-6 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-7">
                <div>
                  <h4 className="mb-1 font-mono text-[11px] uppercase tracking-wider text-[var(--color-research)]">
                    Research Question & Abstract
                  </h4>
                  <p className="text-sm leading-relaxed text-[var(--color-text)]/90">
                    {paper.abstract}
                  </p>
                </div>

                <div>
                  <h4 className="mb-1 font-mono text-[11px] uppercase tracking-wider text-[var(--color-research)]">
                    Attribution & Verification Status
                  </h4>
                  <p className="text-sm leading-relaxed text-[var(--color-muted)]">
                    {paper.contribution}
                  </p>
                  {paper.evaluation && (
                    <p className="mt-2 text-xs leading-relaxed text-[var(--color-muted)]">
                      {paper.evaluation}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex flex-col justify-between gap-4 rounded-lg border border-white/10 bg-[#0A110E] p-4 lg:col-span-5">
                <div>
                  <h4 className="mb-2.5 font-mono text-[11px] uppercase tracking-wider text-[var(--color-text)]">
                    Evaluation Focus & Methods
                  </h4>
                  <ul className="space-y-2">
                    {paper.methods.map((m) => (
                      <li
                        key={m}
                        className="flex items-center gap-2 font-mono text-xs text-[var(--color-muted)]"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-research)]" />
                        {m}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-white/10 pt-3">
                  <p className="mb-2 font-mono text-[10px] uppercase tracking-wider text-[var(--color-muted)]">
                    DOI / Proceedings Link Pending Official Record
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {paper.evidence.map((link) => (
                      <EvidenceLinkButton
                        key={`${paper.id}-${link.label}`}
                        link={link}
                        accentColor="var(--color-research)"
                        compact
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </article>
        ))}

        {/* Ongoing & Exploratory Research */}
        <div className="grid gap-6 md:grid-cols-2">
          {ongoing.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-xl border border-[var(--color-research)]/35 border-l-4 border-l-[var(--color-research)] bg-[var(--color-surface)]/65 p-5"
            >
              <div>
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <CategoryTag category="research" />
                  <span className="inline-flex items-center gap-1.5 rounded border border-white/15 bg-black/40 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[var(--color-muted)]">
                    <FlaskConical className="h-3 w-3 text-[var(--color-research)]" aria-hidden="true" />
                    {item.statusLabel}
                  </span>
                </div>

                <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-[var(--color-text)]">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">
                  {item.abstract}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[var(--color-muted)]/90">
                  {item.contribution}
                </p>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3">
                <div className="flex flex-wrap gap-1.5">
                  {item.methods.map((m) => (
                    <span
                      key={m}
                      className="rounded border border-white/10 bg-black/30 px-2 py-0.5 font-mono text-[10px] text-[var(--color-muted)]"
                    >
                      {m}
                    </span>
                  ))}
                </div>
                {item.evidence.map((link) => (
                  <EvidenceLinkButton
                    key={`${item.id}-${link.label}`}
                    link={link}
                    accentColor="var(--color-research)"
                    compact
                  />
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
