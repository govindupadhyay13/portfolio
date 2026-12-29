import { describe, expect, it } from "vitest";
import {
  clamp,
  computeJourneyProgress,
  getActiveMilestoneIndex,
  getProgressForSection,
} from "@/lib/scroll-progress";
import { timelineItems } from "@/content/timeline";

describe("Scroll journey progress synchronization", () => {
  it("clamps invalid and out-of-range progress cleanly", () => {
    expect(clamp(-0.5)).toBe(0);
    expect(clamp(1.7)).toBe(1);
    expect(clamp(Number.NaN)).toBe(0);
  });

  it("computes normalised progress in forward and reverse directions", () => {
    expect(computeJourneyProgress(500, 1000, 3000)).toBe(0);
    expect(computeJourneyProgress(2000, 1000, 3000)).toBe(0.5);
    expect(computeJourneyProgress(3500, 1000, 3000)).toBe(1);
    expect(computeJourneyProgress(1000, 2000, 2000)).toBe(0);
  });

  it("resolves nearest milestone consistently for forward and backward scroll", () => {
    const idxStart = getActiveMilestoneIndex(timelineItems, 0.02);
    const idxMid = getActiveMilestoneIndex(timelineItems, 0.56);
    const idxEnd = getActiveMilestoneIndex(timelineItems, 0.99);

    expect(timelineItems[idxStart].code).toBe("T0");
    expect(timelineItems[idxMid].code).toBe("T5");
    expect(timelineItems[idxEnd].code).toBe("T9");

    // Reverse scroll back to T2
    const idxReverse = getActiveMilestoneIndex(timelineItems, 0.24);
    expect(timelineItems[idxReverse].code).toBe("T2");
  });

  it("keeps section jump progress values monotonic across page flow", () => {
    expect(getProgressForSection("top")).toBe(0);
    expect(getProgressForSection("timeline")).toBeLessThan(
      getProgressForSection("projects")
    );
    expect(getProgressForSection("projects")).toBeLessThan(
      getProgressForSection("contact")
    );
    expect(getProgressForSection("contact")).toBe(1);
  });
});
