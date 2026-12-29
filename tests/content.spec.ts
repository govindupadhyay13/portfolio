import { describe, expect, it } from "vitest";
import {
  AchievementItemSchema,
  LeadershipRoleSchema,
  ProjectSchema,
  ResearchWorkSchema,
  TimelineItemSchema,
} from "@/lib/content-schema";
import { timelineItems } from "@/content/timeline";
import { achievements } from "@/content/achievements";
import { projects } from "@/content/projects";
import { researchWorks } from "@/content/research";
import { leadershipRoles } from "@/content/leadership";

describe("Portfolio content integrity & schema validation", () => {
  it("validates timeline items with unique IDs and monotonic progress in [0, 1]", () => {
    const ids = new Set<string>();
    let prevProgress = -1;

    for (const item of timelineItems) {
      const parsed = TimelineItemSchema.parse(item);
      expect(ids.has(parsed.id)).toBe(false);
      ids.add(parsed.id);
      expect(parsed.progress).toBeGreaterThanOrEqual(0);
      expect(parsed.progress).toBeLessThanOrEqual(1);
      expect(parsed.progress).toBeGreaterThan(prevProgress);
      prevProgress = parsed.progress;
    }
  });

  it("validates achievements with exact required wording and placeholder slots", () => {
    const ids = new Set<string>();
    for (const ach of achievements) {
      const parsed = AchievementItemSchema.parse(ach);
      expect(ids.has(parsed.id)).toBe(false);
      ids.add(parsed.id);
      // User requested placeholder images in achievements section for now
      expect(parsed.image).toBeUndefined();
      expect(parsed.placeholderCode.length).toBeGreaterThan(0);
    }

    const hacktu = achievements.find((a) => a.id === "hacktu-7");
    expect(hacktu?.awardWording).toBe("Best Use of Gemini Integration");

    const gemma = achievements.find((a) => a.id === "google-gemma-hackathon");
    expect(gemma?.awardWording).toBe(
      "Second Prize, Track 2: AI for Public Safety"
    );
  });

  it("validates six flagship projects plus alternate work", () => {
    const ids = new Set<string>();
    for (const p of projects) {
      const parsed = ProjectSchema.parse(p);
      expect(ids.has(parsed.id)).toBe(false);
      ids.add(parsed.id);
    }

    const featured = projects.filter((p) => p.featured);
    expect(featured).toHaveLength(6);
  });

  it("validates research works and preserves non-published labeling for ongoing items", () => {
    for (const work of researchWorks) {
      ResearchWorkSchema.parse(work);
    }
    const trustEo = researchWorks.find((r) => r.id === "trust-eo");
    expect(trustEo?.featured).toBe(true);
    expect(trustEo?.status).not.toBe("published");
  });

  it("validates exactly the three current leadership roles and exact Fresources spelling", () => {
    expect(leadershipRoles).toHaveLength(3);
    for (const role of leadershipRoles) {
      LeadershipRoleSchema.parse(role);
    }
    const fresources = leadershipRoles.find(
      (r) => r.id === "fresources-team-lead"
    );
    expect(fresources?.organisation).toBe("Fresources");
    expect(fresources?.title).toBe("Team Lead");
  });
});
