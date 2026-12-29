"use client";

import { useEffect, useRef, useState } from "react";
import {
  Check,
  Copy,
  FileText,
  Mail,
  Printer,
  Trophy,
} from "lucide-react";
import { siteConfig } from "@/content/site";
import { soundEngine } from "@/lib/sound";
import { ActionLink, Button } from "@/components/shared/Button";
import { GitHubIcon, LinkedInIcon } from "@/components/shared/BrandIcons";

export function FinalGoalSection({
  reducedMotion,
}: {
  reducedMotion: boolean;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const [goalReached, setGoalReached] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !goalReached) {
          setGoalReached(true);
          soundEngine.playGoalMoment();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [goalReached]);

  const handleCopyEmail = async () => {
    if (!siteConfig.contact.publicEmail) return;
    try {
      await navigator.clipboard.writeText(siteConfig.contact.publicEmail);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      aria-labelledby="contact-heading"
      className="relative overflow-hidden bg-[#060A08] py-20 sm:py-28"
    >
      {/* Restrained stadium goal-flare glow */}
      <div
        className={`pointer-events-none absolute inset-0 transition-opacity duration-1000 ${
          goalReached || reducedMotion ? "opacity-100" : "opacity-35"
        }`}
        style={{
          backgroundImage:
            "radial-gradient(ellipse 65% 55% at 50% 20%, rgba(199, 243, 107, 0.16), transparent 70%)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Stylized Goal Frame Visual */}
        <div className="mb-10 overflow-hidden rounded-2xl border border-[var(--color-lime)]/45 bg-gradient-to-b from-[#122019] to-[#080E0B] p-6 sm:p-10">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[var(--color-lime)]">
              <Trophy className="h-4 w-4" aria-hidden="true" />
              <span>08 // FINAL GOAL — RESUME & CONTACT</span>
            </div>
            <span className="rounded border border-[var(--color-lime)]/40 bg-[var(--color-lime)]/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--color-lime)]">
              {goalReached ? "GOAL LINE CROSSED" : "FINAL THIRD"}
            </span>
          </div>

          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="space-y-4 lg:col-span-7">
              <h2
                id="contact-heading"
                className="font-display text-4xl font-extrabold uppercase tracking-tight text-[var(--color-text)] sm:text-6xl"
              >
                Full Time. Let’s Build.
              </h2>
              <p className="text-base leading-relaxed text-[var(--color-muted)]">
                Every project is a match, and every milestone is verified. Reach
                out for software engineering, AI/ML systems, or research
                collaborations—or inspect the codebase and profile links below.
              </p>

              {/* Primary CTAs */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                {siteConfig.resume.available ? (
                  <ActionLink
                    variant="primary"
                    href={siteConfig.resume.path}
                    download
                  >
                    <FileText className="h-4 w-4" aria-hidden="true" />
                    Download Resume (PDF)
                  </ActionLink>
                ) : (
                  <Button
                    variant="primary"
                    onClick={() => window.print()}
                    title={siteConfig.resume.note}
                  >
                    <Printer className="h-4 w-4" aria-hidden="true" />
                    Print Career Summary
                  </Button>
                )}

                <ActionLink
                  variant="secondary"
                  href={siteConfig.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <LinkedInIcon className="h-4 w-4" aria-hidden="true" />
                  LinkedIn Profile
                </ActionLink>

                <ActionLink
                  variant="secondary"
                  href={siteConfig.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <GitHubIcon className="h-4 w-4" aria-hidden="true" />
                  GitHub (@govindupadhyay13)
                </ActionLink>
              </div>
            </div>

            {/* Contact & Asset Status Panel */}
            <div className="space-y-4 rounded-xl border border-white/15 bg-[#09100D] p-5 lg:col-span-5">
              <div className="space-y-1.5">
                <p className="font-mono text-[10px] uppercase tracking-widest text-[var(--color-lime)]">
                  DIRECT CONTACT
                </p>

                {siteConfig.contact.publicEmail ? (
                  <div className="flex items-center justify-between gap-2 rounded-lg border border-white/15 bg-black/40 px-3 py-2.5">
                    <a
                      href={`mailto:${siteConfig.contact.publicEmail}`}
                      className="inline-flex items-center gap-2 font-mono text-xs text-[var(--color-text)] hover:text-[var(--color-lime)]"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      {siteConfig.contact.publicEmail}
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      className="inline-flex items-center gap-1 rounded border border-white/15 px-2 py-1 font-mono text-[10px] uppercase text-[var(--color-muted)] hover:border-[var(--color-lime)] hover:text-[var(--color-lime)]"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3 w-3" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          Copy
                        </>
                      )}
                    </button>
                  </div>
                ) : (
                  <div className="rounded-lg border border-dashed border-white/20 bg-black/30 p-3">
                    <div className="flex items-center gap-2 font-mono text-xs text-[var(--color-text)]">
                      <Mail
                        className="h-4 w-4 text-[var(--color-muted)]"
                        aria-hidden="true"
                      />
                      <span>Public Email Slot (Pending Confirmation)</span>
                    </div>
                    <p className="mt-1 text-xs text-[var(--color-muted)]">
                      {siteConfig.contact.emailStatusNote}
                    </p>
                  </div>
                )}
              </div>

              <div className="border-t border-white/10 pt-3">
                <p className="font-mono text-[10px] uppercase tracking-widest text-[var(--color-muted)]">
                  RESUME PDF STATUS
                </p>
                <p className="mt-1 font-mono text-[11px] leading-relaxed text-[var(--color-muted)]">
                  {siteConfig.resume.note}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
