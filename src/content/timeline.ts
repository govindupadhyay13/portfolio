import type { TimelineItem } from "@/lib/content-schema";

export const timelineItems: TimelineItem[] = [
  {
    id: "t0-admission-decision",
    code: "T0",
    title: "The Contract Decision",
    shortLabel: "DTU Selection",
    category: "prologue",
    dateLabel: "Pre-DTU • 2025 Entry",
    summary:
      "Chose B.Tech Software Engineering at DTU over an integrated Metallurgy (IIT ISM Dhanbad) & Supply Chain Management (IIM Mumbai) programme offer.",
    detail:
      "Framed as a deliberate commitment to build a career in software engineering, AI systems, and computing.",
    progress: 0.04,
    order: 0,
    status: "user-supplied",
    placeholderLabel: "ADMISSION PROLOGUE • OFFER EVIDENCE PENDING",
    evidence: [
      {
        label: "LinkedIn Education",
        href: "https://www.linkedin.com/in/govindupadhyay1/",
        kind: "post",
      },
    ],
  },
  {
    id: "t1-dtu-kickoff",
    code: "T1",
    title: "DTU Kickoff — B.Tech Software Engineering",
    shortLabel: "DTU Kickoff",
    category: "foundation",
    dateLabel: "2025 (2025–2029)",
    summary:
      "Joined Delhi Technological University (DTU) to pursue B.Tech in Software Engineering and started shipping AI/ML products.",
    detail:
      "Public LinkedIn profile lists DTU Software Engineering (2025–2029). Exact joining month pending confirmation.",
    progress: 0.14,
    order: 1,
    status: "verified",
    placeholderLabel: "DTU FOUNDATION • 2025–2029",
    evidence: [
      {
        label: "LinkedIn Profile",
        href: "https://www.linkedin.com/in/govindupadhyay1/",
        kind: "post",
      },
    ],
  },
  {
    id: "t2-bharti-airtel",
    code: "T2",
    title: "Bharti Airtel Scholar",
    shortLabel: "Bharti Scholar",
    category: "achievement",
    dateLabel: "October 2025",
    summary:
      "Selected among the top 500 scholars from 10,000+ applicants nationwide.",
    detail:
      "Supported by public LinkedIn profile; certificate/photo asset scheduled for upload.",
    progress: 0.25,
    order: 2,
    status: "verified",
    placeholderLabel: "ACHIEVEMENT PLACEHOLDER • SCHOLARSHIP CERTIFICATE",
    evidence: [
      {
        label: "LinkedIn Profile",
        href: "https://in.linkedin.com/in/govindupadhyay1",
        kind: "post",
      },
    ],
  },
  {
    id: "t3-hacktu",
    code: "T3",
    title: "HackTU 7.0 — Best Use of Gemini Integration",
    shortLabel: "HackTU 7.0",
    category: "achievement",
    dateLabel: "2026 (Feb est.)",
    summary:
      "Won Best Use of Gemini Integration at HackTU 7.0, TIET with FinGuard, an AI aquaculture management platform.",
    detail:
      "Public post supports award wording and project outline; exact February date pending certificate confirmation.",
    progress: 0.36,
    order: 3,
    status: "verified",
    linkedProjectId: "finguard",
    placeholderLabel: "ACHIEVEMENT PLACEHOLDER • HACKTU 7.0 PHOTO",
    evidence: [
      {
        label: "FinGuard.io Repo",
        href: "https://github.com/govindupadhyay13/FinGuard.io",
        kind: "github",
      },
      {
        label: "LinkedIn Profile",
        href: "https://www.linkedin.com/in/govindupadhyay1/",
        kind: "post",
      },
    ],
  },
  {
    id: "t4-bits-mappls",
    code: "T4",
    title: "BITS APOGEE — Best Freshers Track (Mappls)",
    shortLabel: "Mappls APOGEE",
    category: "achievement",
    dateLabel: "April 2026",
    summary:
      "Reported Best Freshers Track win in the Mappls Hackathon at BITS Pilani APOGEE'26.",
    detail:
      "User-supplied milestone; official certificate and event link pending confirmation.",
    progress: 0.47,
    order: 4,
    status: "needs-confirmation",
    placeholderLabel: "ACHIEVEMENT PLACEHOLDER • CERTIFICATE PENDING",
    evidence: [
      {
        label: "LinkedIn Profile",
        href: "https://www.linkedin.com/in/govindupadhyay1/",
        kind: "post",
      },
    ],
  },
  {
    id: "t5-bits-casecomp",
    code: "T5",
    title: "BITS APOGEE — 1st Position, Product CaseComp",
    shortLabel: "Product CaseComp",
    category: "achievement",
    dateLabel: "April 2026",
    summary:
      "First place in the Product Case Competition at APOGEE'26, BITS Pilani.",
    detail:
      "Public AIMS-DTU post confirms Govind Upadhyay on the winning team.",
    progress: 0.57,
    order: 5,
    status: "verified",
    placeholderLabel: "ACHIEVEMENT PLACEHOLDER • AIMS-DTU TEAM PHOTO",
    evidence: [
      {
        label: "AIMS-DTU Post",
        href: "https://www.linkedin.com/posts/aims-dtu_apogee-bits-bitspilani-activity-7470334878824173568-gCUt",
        kind: "post",
      },
    ],
  },
  {
    id: "t6-gemma",
    code: "T6",
    title: "Google Gemma Hackathon — Second Prize (Track 2)",
    shortLabel: "Gemma Hackathon",
    category: "achievement",
    dateLabel: "July 2026 (user-supplied)",
    summary:
      "Second Prize, Track 2: AI for Public Safety for CrowdGuard — low-cost anomaly gating, Gemma clip reasoning & cross-camera tracking.",
    detail:
      "Public LinkedIn post corroborates Track 2 Second Prize and CrowdGuard architecture; exact organiser & date pending.",
    progress: 0.67,
    order: 6,
    status: "verified",
    placeholderLabel: "ACHIEVEMENT PLACEHOLDER • CROWDGUARD AWARD",
    evidence: [
      {
        label: "LinkedIn Profile",
        href: "https://www.linkedin.com/in/govindupadhyay1/",
        kind: "post",
      },
    ],
  },
  {
    id: "t7-samsung",
    code: "T7",
    title: "Samsung Solve for Tomorrow — Top 100 Teams",
    shortLabel: "Samsung Top 100",
    category: "achievement",
    dateLabel: "September 2026 (user-supplied)",
    summary:
      "Selected among Top 100 teams out of 35,000+ participating teams in Samsung Solve for Tomorrow 2026.",
    detail:
      "Linked to OptiKinesis per user; official stage naming and submission link pending final confirmation.",
    progress: 0.77,
    order: 7,
    status: "verified",
    linkedProjectId: "optikinesis",
    placeholderLabel: "ACHIEVEMENT PLACEHOLDER • SAMSUNG TOP 100",
    evidence: [
      {
        label: "OptiKinesis Repo",
        href: "https://github.com/govindupadhyay13/Optikinesis",
        kind: "github",
      },
      {
        label: "LinkedIn Profile",
        href: "https://www.linkedin.com/in/govindupadhyay1/",
        kind: "post",
      },
    ],
  },
  {
    id: "t8-iifm",
    code: "T8",
    title: "IIFM Bioeconomy Hackathon — Blue Economy Winner",
    shortLabel: "IIFM Bioeconomy",
    category: "achievement",
    dateLabel: "November 2026 (user-supplied)",
    summary:
      "Winner in the Blue Economy track at the Bioeconomy Hackathon organised by the Indian Institute of Forest Management.",
    detail:
      "Public post supports track winner & organiser; November 2026 date and FinGuard.io linkage supplied by user.",
    progress: 0.87,
    order: 8,
    status: "verified",
    linkedProjectId: "finguard",
    placeholderLabel: "ACHIEVEMENT PLACEHOLDER • IIFM WINNER",
    evidence: [
      {
        label: "FinGuard.io Repo",
        href: "https://github.com/govindupadhyay13/FinGuard.io",
        kind: "github",
      },
      {
        label: "LinkedIn Profile",
        href: "https://www.linkedin.com/in/govindupadhyay1/",
        kind: "post",
      },
    ],
  },
  {
    id: "t9-icmlde",
    code: "T9",
    title: "First Research Paper Milestone — Trust.EO",
    shortLabel: "Trust.EO Paper",
    category: "research",
    dateLabel: "2026 (25 Nov est.)",
    summary:
      "Co-authored 'Trust.EO: Examining the Gap Between Predictive Accuracy and Other Evaluation Measures in Earth Observation Vision Models' (ICMLDE 2026).",
    detail:
      "Public collaborator post confirms title, ICMLDE 5.0 milestone, co-author Rohit Kumar, and mentor Dr. Sanjay Patidar. Proceedings/DOI pending.",
    progress: 0.96,
    order: 9,
    status: "verified",
    placeholderLabel: "RESEARCH MILESTONE • ICMLDE 2026",
    evidence: [
      {
        label: "Collaborator Post",
        href: "https://in.linkedin.com/in/rohitkumar2805",
        kind: "post",
      },
    ],
  },
];
