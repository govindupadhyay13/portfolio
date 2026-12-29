import { z } from "zod";

export const CategorySchema = z.enum([
  "achievement",
  "project",
  "research",
  "leadership",
]);

export type Category = z.infer<typeof CategorySchema>;

export const TimelineCategorySchema = z.enum([
  "prologue",
  "foundation",
  "achievement",
  "project",
  "research",
  "leadership",
]);

export type TimelineCategory = z.infer<typeof TimelineCategorySchema>;

export const EvidenceKindSchema = z.enum([
  "github",
  "demo",
  "video",
  "certificate",
  "paper",
  "post",
  "website",
  "other",
]);

export const EvidenceLinkSchema = z.object({
  label: z.string().min(1),
  href: z.string().url(),
  kind: EvidenceKindSchema,
});

export type EvidenceLink = z.infer<typeof EvidenceLinkSchema>;

export const VerificationStatusSchema = z.enum([
  "verified",
  "user-supplied",
  "needs-confirmation",
]);

export type VerificationStatus = z.infer<typeof VerificationStatusSchema>;

export const TimelineItemSchema = z.object({
  id: z.string().min(1),
  code: z.string().min(1),
  title: z.string().min(1),
  category: TimelineCategorySchema,
  dateLabel: z.string().optional(),
  summary: z.string().min(1),
  detail: z.string().optional(),
  shortLabel: z.string().min(1),
  progress: z.number().min(0).max(1),
  order: z.number().int().nonnegative(),
  status: VerificationStatusSchema,
  linkedProjectId: z.string().optional(),
  image: z.string().optional(),
  placeholderLabel: z.string().optional(),
  evidence: z.array(EvidenceLinkSchema),
});

export type TimelineItem = z.infer<typeof TimelineItemSchema>;

export const AchievementItemSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  awardWording: z.string().min(1),
  organisation: z.string().min(1),
  dateLabel: z.string().min(1),
  summary: z.string().min(1),
  status: VerificationStatusSchema,
  statusNote: z.string().min(1),
  linkedProjectTitle: z.string().optional(),
  placeholderCode: z.string().min(1),
  placeholderHint: z.string().min(1),
  image: z.string().optional(),
  evidence: z.array(EvidenceLinkSchema),
});

export type AchievementItem = z.infer<typeof AchievementItemSchema>;

export const ProjectSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  subtitle: z.string().min(1),
  tagline: z.string().min(1),
  problem: z.string().min(1),
  solution: z.string().min(1),
  architectureSummary: z.string().min(1),
  engineeringDecisions: z.array(z.string().min(1)).min(1),
  contribution: z.string().min(1),
  stack: z.array(z.string().min(1)).min(1),
  github: z.string().url(),
  liveDemo: z.string().url().optional(),
  demoVideo: z.string().url().optional(),
  outcomes: z.array(z.string().min(1)),
  limitations: z.array(z.string().min(1)),
  evidence: z.array(EvidenceLinkSchema),
  featured: z.boolean(),
  visualVariant: z.enum([
    "agentic-research",
    "talkit-copilot",
    "yoglow-vision",
    "optikinesis-pointer",
    "finguard-aquaculture",
    "offline-ranker",
    "digital-twin",
  ]),
});

export type Project = z.infer<typeof ProjectSchema>;

export const ResearchStatusSchema = z.enum([
  "published",
  "presented",
  "accepted",
  "in-progress",
  "exploratory",
]);

export const ResearchWorkSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  authors: z.array(z.string().min(1)).optional(),
  mentor: z.string().optional(),
  venue: z.string().optional(),
  status: ResearchStatusSchema,
  statusLabel: z.string().min(1),
  dateLabel: z.string().optional(),
  abstract: z.string().min(1),
  contribution: z.string().min(1),
  methods: z.array(z.string().min(1)).min(1),
  evaluation: z.string().optional(),
  paperUrl: z.string().url().optional(),
  doi: z.string().optional(),
  featured: z.boolean(),
  evidence: z.array(EvidenceLinkSchema),
});

export type ResearchWork = z.infer<typeof ResearchWorkSchema>;

export const LeadershipRoleSchema = z.object({
  id: z.string().min(1),
  organisation: z.string().min(1),
  title: z.string().min(1),
  roleTier: z.enum(["lead", "coordinator", "member"]),
  tenureLabel: z.string().min(1),
  description: z.string().min(1),
  responsibilities: z.array(z.string().min(1)).min(1),
  organisationContext: z.string().optional(),
  statusNote: z.string().optional(),
  evidence: z.array(EvidenceLinkSchema),
});

export type LeadershipRole = z.infer<typeof LeadershipRoleSchema>;
