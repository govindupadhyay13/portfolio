import type { ResearchWork } from "@/lib/content-schema";

export const researchWorks: ResearchWork[] = [
  {
    id: "trust-eo",
    title:
      "Trust.EO: Examining the Gap Between Predictive Accuracy and Other Evaluation Measures in Earth Observation Vision Models",
    authors: ["Govind Upadhyay", "Rohit Kumar"],
    mentor: "Dr. Sanjay Patidar",
    venue:
      "5th Elsevier International Conference on Machine Learning and Data Engineering (ICMLDE 5.0 / ICMLDE 2026)",
    status: "accepted",
    statusLabel: "Conference Milestone • Proceedings / DOI Pending",
    dateLabel: "2026 (25 Nov 2026 user-supplied; pending proceedings record)",
    abstract:
      "Investigates why headline predictive accuracy alone can obscure critical reliability, calibration, or evaluation gaps in Earth Observation vision models, underscoring the need for multi-dimensional model trustworthiness assessment.",
    contribution:
      "Co-authored research study under the mentorship of Dr. Sanjay Patidar alongside collaborator Rohit Kumar. Exact section-level author contribution and final proceedings link will be added once published.",
    methods: [
      "Earth Observation Vision Model Evaluation",
      "Accuracy vs. Trustworthiness & Robustness Metrics",
      "Comparative Multi-Metric Analysis",
    ],
    evaluation:
      "Public collaborator milestone post confirms the paper title and ICMLDE 2026 milestone; official acceptance/presentation/publication timestamps and DOI are pending archival verification.",
    featured: true,
    evidence: [
      {
        label: "Collaborator Milestone Post",
        href: "https://in.linkedin.com/in/rohitkumar2805",
        kind: "post",
      },
    ],
  },
  {
    id: "massspecgym-msms",
    title: "Enveda CASMI / MassSpecGym — MS/MS Molecular Identification",
    authors: ["Govind Upadhyay"],
    venue: "Ongoing Research Direction",
    status: "in-progress",
    statusLabel: "In Progress • Not Yet Published",
    dateLabel: "Active Exploration",
    abstract:
      "Exploring generalizable computational frameworks for tandem mass spectrometry (MS/MS) molecular structure identification under MassSpecGym / CASMI benchmarks.",
    contribution:
      "Scoping representation learning and spectral matching baselines. Explicitly marked as ongoing research exploration rather than a formal publication.",
    methods: [
      "MS/MS Spectral Representation",
      "Molecular Identification Framing",
      "Generalization Benchmarking",
    ],
    featured: false,
    evidence: [
      {
        label: "GitHub Profile",
        href: "https://github.com/govindupadhyay13",
        kind: "github",
      },
    ],
  },
  {
    id: "aditya-l1-goes",
    title: "Aditya-L1 & GOES Solar Flare / Satellite Telemetry Analysis",
    authors: ["Govind Upadhyay"],
    venue: "Exploratory Analysis",
    status: "exploratory",
    statusLabel: "Exploratory • Dataset Scope Pending",
    dateLabel: "Exploratory",
    abstract:
      "Exploratory investigation into solar flare signatures and satellite telemetry streams combining Aditya-L1 and GOES observations.",
    contribution:
      "Preliminary telemetry exploration; dataset period, methodology, and quantitative findings are intentionally omitted until formally verified.",
    methods: [
      "Time-Series Telemetry Analysis",
      "Multi-Satellite Cross-Referencing",
    ],
    featured: false,
    evidence: [
      {
        label: "GitHub Profile",
        href: "https://github.com/govindupadhyay13",
        kind: "github",
      },
    ],
  },
];
