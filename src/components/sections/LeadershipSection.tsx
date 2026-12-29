import { Building2, CheckCircle2, Info } from "lucide-react";
import { leadershipRoles } from "@/content/leadership";
import { CategoryTag, SectionHeading } from "@/components/shared/SectionHeading";
import { EvidenceLinkButton } from "@/components/shared/EvidenceLink";

const TIER_LABEL = {
  lead: "EXECUTIVE / TEAM LEAD",
  coordinator: "COORDINATOR",
  member: "COMMUNITY MEMBER",
} as const;

export function LeadershipSection() {
  return (
    <section
      id="leadership"
      aria-labelledby="leadership-heading"
      className="relative border-b border-white/10 bg-[#080D0B] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          headingId="leadership-heading"
          category="leadership"
          eyebrow="07 // LEADERSHIP & COMMUNITY"
          title="Leadership Finale"
          description="Current active roles only—clearly distinguishing team coordination, society outreach, and community membership while separating organisation-wide metrics from personal responsibilities."
        />

        <div className="grid gap-6 lg:grid-cols-3">
          {leadershipRoles.map((role) => (
            <article
              key={role.id}
              className="flex flex-col justify-between rounded-xl border border-[var(--color-leadership)]/45 border-l-4 border-l-[var(--color-leadership)] bg-[var(--color-surface)]/85 p-6"
            >
              <div>
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <CategoryTag category="leadership" />
                  <span className="rounded border border-[var(--color-leadership)]/40 bg-[var(--color-leadership)]/10 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--color-leadership)]">
                    {TIER_LABEL[role.roleTier]}
                  </span>
                </div>

                <div className="flex items-center gap-2 font-mono text-xs text-[var(--color-muted)]">
                  <Building2 className="h-3.5 w-3.5 text-[var(--color-leadership)]" aria-hidden="true" />
                  <span>{role.organisation}</span>
                </div>

                <h3 className="mt-1 font-display text-3xl font-bold uppercase tracking-wide text-[var(--color-text)]">
                  {role.title}
                </h3>

                <p className="mt-1 font-mono text-[11px] text-[var(--color-muted)]">
                  {role.tenureLabel}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-[var(--color-text)]/90">
                  {role.description}
                </p>

                <ul className="mt-4 space-y-2 border-t border-white/10 pt-4">
                  {role.responsibilities.map((resp) => (
                    <li
                      key={resp}
                      className="flex items-start gap-2 text-xs leading-relaxed text-[var(--color-muted)]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--color-leadership)]"
                        aria-hidden="true"
                      />
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 space-y-3 border-t border-white/10 pt-4">
                {role.organisationContext && (
                  <div className="rounded-lg border border-white/10 bg-[#0A110E] p-3 text-[11px] leading-relaxed text-[var(--color-muted)]">
                    <div className="mb-1 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-[var(--color-leadership)]">
                      <Info className="h-3 w-3" aria-hidden="true" />
                      <span>Organisation-Wide Context</span>
                    </div>
                    {role.organisationContext}
                  </div>
                )}

                {role.statusNote && (
                  <p className="font-mono text-[10px] text-[var(--color-muted)]">
                    {role.statusNote}
                  </p>
                )}

                <div className="flex flex-wrap gap-2">
                  {role.evidence.map((link) => (
                    <EvidenceLinkButton
                      key={`${role.id}-${link.label}`}
                      link={link}
                      accentColor="var(--color-leadership)"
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
