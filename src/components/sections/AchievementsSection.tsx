import { CheckCircle2, Clock } from "lucide-react";
import { achievements } from "@/content/achievements";
import { CategoryTag, SectionHeading } from "@/components/shared/SectionHeading";
import { ImageFrame } from "@/components/shared/ImageFrame";
import { EvidenceLinkButton } from "@/components/shared/EvidenceLink";

export function AchievementsSection() {
  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="relative border-b border-white/10 bg-[#090F0C] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          headingId="achievements-heading"
          category="achievement"
          eyebrow="04 // HONOURS & SELECTIONS"
          title="Achievements"
          description="Scholarships, hackathon prizes, case competition wins, and national selections—with warm-gold category borders, exact verified award wording, and reserved image placeholders ready for event photos and certificates."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {achievements.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-xl border border-[var(--color-achievement)]/40 border-l-4 border-l-[var(--color-achievement)] bg-[var(--color-surface)]/85 p-5 transition-colors hover:border-[var(--color-achievement)]/75 hover:bg-[var(--color-surface-raised)]"
            >
              <div>
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <CategoryTag category="achievement" />
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--color-muted)]">
                    {item.dateLabel}
                  </span>
                </div>

                {/* Deliberate placeholder image frame per user instructions */}
                <div className="mb-4">
                  <ImageFrame
                    src={item.image}
                    alt={`${item.title} evidence placeholder`}
                    placeholderCode={item.placeholderCode}
                    placeholderHint={item.placeholderHint}
                    accentColor="var(--color-achievement)"
                    aspectClass="aspect-[16/9]"
                  />
                </div>

                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--color-achievement)]">
                  {item.awardWording}
                </p>

                <h3 className="mt-1 font-display text-2xl font-bold uppercase tracking-wide text-[var(--color-text)]">
                  {item.title}
                </h3>

                <p className="mt-0.5 font-mono text-[11px] text-[var(--color-muted)]">
                  {item.organisation}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-[var(--color-text)]/85">
                  {item.summary}
                </p>
              </div>

              <div className="mt-5 space-y-3 border-t border-white/10 pt-3.5">
                <div className="flex items-start gap-1.5 font-mono text-[10px] leading-snug text-[var(--color-muted)]">
                  {item.status === "verified" ? (
                    <CheckCircle2
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--color-lime)]"
                      aria-hidden="true"
                    />
                  ) : (
                    <Clock
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--color-achievement)]"
                      aria-hidden="true"
                    />
                  )}
                  <span>{item.statusNote}</span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {item.evidence.map((link) => (
                    <EvidenceLinkButton
                      key={`${item.id}-${link.label}`}
                      link={link}
                      accentColor="var(--color-achievement)"
                      compact
                    />
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
