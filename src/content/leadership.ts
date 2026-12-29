import type { LeadershipRole } from "@/lib/content-schema";

export const leadershipRoles: LeadershipRole[] = [
  {
    id: "fresources-team-lead",
    organisation: "Fresources",
    title: "Team Lead",
    roleTier: "lead",
    tenureLabel: "Current Role (Start month/year pending confirmation)",
    description:
      "Leading first-year recruitment planning and student outreach operations for Fresources, a student-focused academic resource platform.",
    responsibilities: [
      "Planning first-year recruitment timelines and onboarding cycles.",
      "Coordinating outreach and structured follow-ups through class representatives (CRs).",
      "Sharing recruitment announcements across first-year groups and explaining the team's mission and process.",
      "Rolling out application forms and coordinating first-year interviews with senior guidance.",
    ],
    organisationContext:
      "Platform context (organisation-wide, not individual attribution): Fresources serves DTU, IGDTUW, and IIIT-D with books, notes, assignments, practicals, and exam solutions—advertising 9,000+ students, 400,000+ monthly views, and 2,500+ resources on fresources.tech.",
    statusNote: "Exact start date and additional team outcomes pending confirmation.",
    evidence: [
      {
        label: "Fresources Website",
        href: "https://www.fresources.tech/",
        kind: "website",
      },
    ],
  },
  {
    id: "business-bulls-corporate-coordinator",
    organisation: "Business Bulls, DTU",
    title: "Corporate Coordinator",
    roleTier: "coordinator",
    tenureLabel: "Current Role (Exact tenure pending confirmation)",
    description:
      "Supporting society-level corporate outreach and partnership coordination within Business Bulls at Delhi Technological University.",
    responsibilities: [
      "Corporate outreach and external partnership communication.",
      "Supporting sponsorship coordination as confirmed with society leadership.",
    ],
    statusNote: "Exact tenure and public role summary pending confirmation.",
    evidence: [
      {
        label: "LinkedIn Profile",
        href: "https://www.linkedin.com/in/govindupadhyay1/",
        kind: "post",
      },
    ],
  },
  {
    id: "aws-cloud-club-dtu-member",
    organisation: "AWS Cloud Club DTU",
    title: "Member",
    roleTier: "member",
    tenureLabel: "Current Membership",
    description:
      "Active community member engaging in cloud computing workshops, technical sessions, and peer learning at AWS Cloud Club DTU.",
    responsibilities: [
      "Participating in AWS cloud engineering sessions and community discussions.",
      "Distinguished transparently as community membership rather than an executive coordinator title.",
    ],
    evidence: [
      {
        label: "AWS Cloud Club DTU Page",
        href: "https://in.linkedin.com/company/aws-cloud-club-dtu",
        kind: "website",
      },
    ],
  },
];
