import type { TimelineItem } from "@/lib/content-schema";

export function clamp(value: number, min = 0, max = 1): number {
  if (Number.isNaN(value)) return min;
  return Math.min(max, Math.max(min, value));
}

/**
 * Computes canonical normalised journey progress [0..1] from document scroll Y
 * and the timeline container's scroll span.
 */
export function computeJourneyProgress(
  scrollY: number,
  journeyStart: number,
  journeyEnd: number
): number {
  const span = journeyEnd - journeyStart;
  if (span <= 0) return 0;
  return clamp((scrollY - journeyStart) / span, 0, 1);
}

/**
 * Resolves the single active timeline milestone for a given canonical progress [0..1].
 * Supports forward and reverse scrolling deterministically.
 */
export function getActiveMilestoneIndex(
  items: ReadonlyArray<Pick<TimelineItem, "progress">>,
  progress: number
): number {
  if (items.length === 0) return -1;
  const p = clamp(progress, 0, 1);

  let activeIdx = 0;
  let minDistance = Math.abs(p - items[0].progress);

  for (let i = 1; i < items.length; i++) {
    const dist = Math.abs(p - items[i].progress);
    if (dist < minDistance) {
      minDistance = dist;
      activeIdx = i;
    }
  }
  return activeIdx;
}

/**
 * Maps section anchor IDs to canonical ball progress positions so direct navigation
 * never desynchronises the pitch ball from the page section.
 */
export function getProgressForSection(sectionId: string): number {
  switch (sectionId) {
    case "top":
    case "decision":
      return 0;
    case "timeline":
      return 0.1;
    case "achievements":
      return 0.58;
    case "projects":
      return 0.85;
    case "research":
      return 0.94;
    case "leadership":
      return 0.98;
    case "contact":
      return 1;
    default:
      return 0;
  }
}
