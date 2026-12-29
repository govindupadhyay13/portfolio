import type { Project } from "@/lib/content-schema";

export const projects: Project[] = [
  {
    id: "agentic-deep-researcher",
    title: "Karpathy — Agentic Deep Researcher",
    subtitle: "Multi-Agent Literature Synthesis & Hybrid Retrieval Engine",
    tagline:
      "Autonomous multi-agent research workflow with cyclic reflection, hybrid BM25 + Qdrant retrieval, and deterministic citation verification.",
    problem:
      "Single-pass RAG pipelines miss subtle benchmarks, conflate uncited claims with verified literature, and fail to decompose multi-faceted technical research questions.",
    solution:
      "Built a stateful cyclic LangGraph workflow orchestrating seven specialised nodes—Planner, Context, Retriever, Reader, Reflector, Citation Verifier, and Synthesizer—backed by multi-source academic APIs.",
    architectureSummary:
      "LangGraph cyclic graph loops between Context, Retriever, Reader, and Reflector until evidence sufficiency passes, then passes passages through a deterministic Citation Verifier before compiling structured research dossiers.",
    engineeringDecisions: [
      "Combined sparse BM25 lexical search (rank-bm25) with 384-dim dense Qdrant cosine vectors via Reciprocal Rank Fusion (k=60) and semantic reranking.",
      "Queried live academic sources across arXiv, CrossRef, Semantic Scholar, Wikipedia, and web search with explicit DOI/short-ID metadata extraction.",
      "Added a deterministic Citation Verifier node to bind dossier claims strictly to retrieved passage IDs (`[source_id]`).",
    ],
    contribution:
      "Primary repository author; architecture, LangGraph pipeline, hybrid retrieval engine, and Streamlit interface.",
    stack: [
      "LangGraph",
      "Python",
      "Qdrant",
      "BM25 + RRF",
      "arXiv / CrossRef APIs",
      "Streamlit",
    ],
    github: "https://github.com/govindupadhyay13/Agentic_deep_reseacher",
    liveDemo: "https://karpthy.streamlit.app/",
    outcomes: [
      "Live hosted Streamlit deployment available at karpthy.streamlit.app.",
      "Produces structured Markdown and HTML research dossiers grounded in multi-source citations.",
    ],
    limitations: [
      "Repository title uses 'Karpathy (Agentic Deep Research platform)'; public benchmark suite metrics not separately published in README.",
    ],
    evidence: [
      {
        label: "GitHub Repository",
        href: "https://github.com/govindupadhyay13/Agentic_deep_reseacher",
        kind: "github",
      },
      {
        label: "Live Streamlit App",
        href: "https://karpthy.streamlit.app/",
        kind: "demo",
      },
    ],
    featured: true,
    visualVariant: "agentic-research",
  },
  {
    id: "talkit",
    title: "TalkIt",
    subtitle: "Windows-First Voice-Native Desktop Copilot",
    tagline:
      "Speak to write, execute desktop workflows, and monitor coding sessions with explicit mode boundaries and permission approvals.",
    problem:
      "Developers face constant typing fatigue, Alt-Tab window-switching friction, and unverified autonomous agent edits when juggling editors, terminals, and browsers.",
    solution:
      "Designed a unified voice-native desktop layer powered by Wispr Flow transcription and Google Gemma/Gemini reasoning, split into strict Write, Execute, and Developer modes.",
    architectureSummary:
      "Dual-control voice and overlay dock routes utterances cleanly into isolated operational modes so continuous dictation never triggers unintended system commands.",
    engineeringDecisions: [
      "Enforced strict boundary separation between Write Mode (continuous Wispr Flow dictation), Execute Mode (direct desktop/app automation without LLM lag), and Developer Mode (ambient coding companion).",
      "Built an explicit permission approval flow for coding agent actions so modifications are grounded and verified.",
      "Integrated voice-triggered smart pause ('Whisper wait') and resume ('TalkIt continue') state controls.",
    ],
    contribution:
      "Built for 'No Hands: The Wispr Challenge'; exact team attribution pending confirmation.",
    stack: [
      "Python",
      "Wispr Flow",
      "Google Gemma / Gemini",
      "Windows Automation",
      "Voice UI",
    ],
    github: "https://github.com/govindupadhyay13/TalkIt",
    outcomes: [
      "Repository README badge and suite report 44/44 tests passing.",
      "Supports Write, Execute, and Developer modes with Top Notch overlay and Obsidian Lime dock.",
    ],
    limitations: [
      "Windows-first desktop automation architecture; live demo video and final site link pending confirmation.",
    ],
    evidence: [
      {
        label: "GitHub Repository",
        href: "https://github.com/govindupadhyay13/TalkIt",
        kind: "github",
      },
    ],
    featured: true,
    visualVariant: "talkit-copilot",
  },
  {
    id: "yoglow",
    title: "YoGlow",
    subtitle: "Camera-Guided Yoga Coaching & Contactless Breathing Insights",
    tagline:
      "Android wellness companion pairing MediaPipe 33-landmark pose geometry with Presage SmartSpectra breathing and pulse gating.",
    problem:
      "Pre-recorded yoga videos cannot observe a practitioner's alignment in real time or adapt pacing cues when posture or framing drifts.",
    solution:
      "Built an on-device Android coaching loop (Prepare → Observe → Coach → Sense → Adapt → Reflect) with deterministic pose rules and gated physiological sensing.",
    architectureSummary:
      "CameraX feeds frames to MediaPipe Pose Landmarker (1.4.0) for 2D geometry checks and uncropped YUV_420_888 frames to Presage SmartSpectra (3.5.0) with strict stability and confidence gates.",
    engineeringDecisions: [
      "Separated Full-body yoga (5 poses, ~2–3m distance) from Seated yoga & breathwork (6 practices, close front lighting) so sensing modes do not conflict.",
      "Implemented deterministic 2D geometry checks (`PoseRuleEngine` + `AngleMath`) rather than an LLM, suppressing feedback cleanly when landmarks leave frame.",
      "Enforced strict SmartSpectra emission gates (30s minimum window & confidence ≥ 45 for breathing; 12s & confidence ≥ 40 for pulse), displaying `Collecting`, `Stale`, or `Unavailable` instead of guessing.",
    ],
    contribution:
      "Built for Presage SmartSpectra SDK Challenge: Round Two; personal/team breakdown pending confirmation.",
    stack: [
      "Kotlin",
      "Jetpack Compose",
      "CameraX",
      "MediaPipe 1.4.0",
      "Presage SmartSpectra 3.5.0",
      "Android TTS",
    ],
    github: "https://github.com/govindupadhyay13/YoGlow",
    outcomes: [
      "Supports 11 guided practices across Seated breathwork and Full-body yoga modes.",
      "On-device transient camera processing with explicit consent toggles defaulting to OFF.",
    ],
    limitations: [
      "Explicitly a general-wellness and exercise-guidance app, not a medical device; does not provide continuous clinical vitals or LLM pose coaching.",
    ],
    evidence: [
      {
        label: "GitHub Repository",
        href: "https://github.com/govindupadhyay13/YoGlow",
        kind: "github",
      },
    ],
    featured: true,
    visualVariant: "yoglow-vision",
  },
  {
    id: "optikinesis",
    title: "OptiKinesis",
    subtitle: "Hands-Free Head-Tracking Pointer & Gesture Control",
    tagline:
      "120 Hz smoothed head-tracking cursor pipeline with Windows UI Automation smart hover-click and multi-monitor support.",
    problem:
      "Standard webcam mouse alternatives suffer from cursor jitter, accidental dwell clicks on readable text, and fighting with physical mice or multi-display edges.",
    solution:
      "Engineered a low-latency head-tracking pointer and gesture suite for Windows and macOS with exponential smoothing, UI-Automation-aware hover clicking, and guided calibration.",
    architectureSummary:
      "OpenCV Haar + Lucas-Kanade optical flow (or OpenTrack UDP :4242 6-DOF bridge) feeds a 120 Hz `PointerMapper` and `PointerSmoother`, guarded by a 360-frame `CursorHistory` ring buffer for pre-nod aim restoration.",
    engineeringDecisions: [
      "Used Windows `IUIAutomation` and pointing-hand detection so hover-click rings activate only on buttons, links, tabs, or inputs—never plain text—and pause automatically while typing.",
      "Built a 360-frame `CursorHistory` ring buffer to restore cursor aim before a head-nod click shifts the pointer.",
      "Included a 6-step guided setup wizard, remappable gestures (nod, tilt-scroll, shake-pause), and a macOS CoreMotion companion.",
    ],
    contribution:
      "Public repository includes Windows standalone (`OptiKinesis.exe`), macOS companion (`OptiKinesis.dmg`), and project site. Samsung Solve for Tomorrow association pending confirmation.",
    stack: [
      "Python",
      "OpenCV",
      "Windows UI Automation",
      "Swift / CoreMotion",
      "UDP / OpenTrack",
    ],
    github: "https://github.com/govindupadhyay13/Optikinesis",
    liveDemo: "https://govindupadhyay13.github.io/Optikinesis/",
    outcomes: [
      "120 Hz smoothed pointer pipeline with seamless physical mouse/trackpad handoff.",
      "Published standalone downloads and project landing page on GitHub Pages.",
    ],
    limitations: [
      "Confirmation pending on exact version/feature scope submitted to Samsung Solve for Tomorrow 2026.",
    ],
    evidence: [
      {
        label: "GitHub Repository",
        href: "https://github.com/govindupadhyay13/Optikinesis",
        kind: "github",
      },
      {
        label: "Project Website",
        href: "https://govindupadhyay13.github.io/Optikinesis/",
        kind: "website",
      },
    ],
    featured: true,
    visualVariant: "optikinesis-pointer",
  },
  {
    id: "finguard",
    title: "FinGuard.io",
    subtitle: "Species-Aware Aquaculture Intelligence Platform",
    tagline:
      "FAO & ICAR-CIFA reference operating envelopes, 7-layer fish-health screening, and deterministic diurnal pond telemetry simulation.",
    problem:
      "Aquaculture farms often rely on generic water thresholds and single-photo guesswork, risking nocturnal hypoxia losses and misdiagnosed pond stress.",
    solution:
      "Developed a full-stack React + Express aquaculture platform combining authoritative biological ranges, polyculture interval intersection math, multi-layer Gemini screening, and transparent simulation.",
    architectureSummary:
      "Express 5 REST gateway (`/api/species`, `/api/disease`, `/api/simulation`, `/api/datasets`) serves species windows, schema-validated multimodal screening, Kaggle manifest benchmarks, and seedable diurnal telemetry.",
    engineeringDecisions: [
      "Computed exact mathematical multi-species intersection `[max(L_i), min(U_i)]` for polyculture ponds (e.g., Rohu, Catla, Mrigal), flagging incompatibility rather than inventing compromise limits.",
      "Rejected single-photo diagnosis in favour of a 7-layer evidentiary workflow returning explicit uncertainty labels (`Low`, `Moderate`, `High / Inconclusive`) and veterinary verification steps.",
      "Built a deterministic nocturnal hypoxia simulator with anti-chatter hysteresis alerts and persistent `SIMULATION` badges so demo data is never confused with physical sensors.",
    ],
    contribution:
      "Associated by user with HackTU 7.0 (Best Use of Gemini Integration) and IIFM Bioeconomy Hackathon (Blue Economy Winner); exact team role split pending confirmation.",
    stack: [
      "TypeScript 5.8",
      "React 19",
      "Express 5",
      "Vite 6",
      "Tailwind CSS 4",
      "Gemini Multimodal",
    ],
    github: "https://github.com/govindupadhyay13/FinGuard.io",
    outcomes: [
      "Vitest suite in README reports 20 tests passing.",
      "Displays explicit 'Not evaluated' states whenever Kaggle dataset benchmarks have not been executed.",
    ],
    limitations: [
      "Telemetry uses deterministic simulation labelled SIMULATION rather than live pond IoT hardware.",
    ],
    evidence: [
      {
        label: "GitHub Repository",
        href: "https://github.com/govindupadhyay13/FinGuard.io",
        kind: "github",
      },
    ],
    featured: true,
    visualVariant: "finguard-aquaculture",
  },
  {
    id: "offline-reranker",
    title: "Offline Ranker",
    subtitle: "CPU-Only Two-Stage Candidate Retrieval & Integrity Gate",
    tagline:
      "Ranks top 100 from 100,000 candidates completely offline on CPU in ~3.7 minutes using BM25 + FAISS RRF, cross-encoder facets, and Isolation Forest.",
    problem:
      "High-volume candidate screening under strict offline, zero-network, CPU-only budgets cannot run expensive cross-encoders over 100,000 profiles or trust fabricated claims.",
    solution:
      "Architected a two-binary offline pipeline (`precompute.py` + `rank.py`) pairing hybrid lexical/dense retrieval with cross-encoder facet reranking and anomaly detection.",
    architectureSummary:
      "`precompute.py` vendors local models and builds BM25 + FAISS indices into `artifacts/`; timed `rank.py` runs purely offline on 16 GB RAM CPU to shortlist, facet-score, integrity-filter, and export validated CSV justifications.",
    engineeringDecisions: [
      "Fused BM25 lexical matching and dense FAISS vectors via Reciprocal Rank Fusion (k=60) to bound candidate shortlist size while preserving recall.",
      "Scored shortlisted profiles with a cross-encoder against decomposed job-description facets rather than raw keyword overlap.",
      "Combined an Isolation Forest over suspicious-signal subspaces with deterministic logical consistency checks (e.g., summed role duration vs. experience) so genuine high performers are not falsely excluded.",
    ],
    contribution:
      "Designed for the RedRob (India Runs Hackathon) ranking challenge; full pipeline, integrity gate, and evaluation harness in repository.",
    stack: [
      "Python",
      "FAISS",
      "BM25",
      "Cross-Encoder",
      "Isolation Forest",
      "Offline CPU Pipeline",
    ],
    github: "https://github.com/govindupadhyay13/Offline_Ranker",
    outcomes: [
      "README documents timed ranking pass over 100,000 candidates completing in ~3.7 minutes on CPU (within the 5-minute evaluation limit).",
      "Deterministic template justification with optional guarded local `flan-t5-small` phrasing.",
    ],
    limitations: [
      "Benchmark hardware/environment details beyond 16 GB RAM CPU note pending confirmation.",
    ],
    evidence: [
      {
        label: "GitHub Repository",
        href: "https://github.com/govindupadhyay13/Offline_Ranker",
        kind: "github",
      },
    ],
    featured: true,
    visualVariant: "offline-ranker",
  },
  {
    id: "digital-twin",
    title: "Digital Twin of Andrej Karpathy",
    subtitle: "Alternate / Additional Systems Project",
    tagline:
      "LangGraph + Gemini 2.5 Flash RAG persona with ChromaDB, episodic + semantic dual-track memory, FastAPI dashboard, and optional Voicebox TTS.",
    problem:
      "Generic chatbots forget user learning progress across sessions and fail to ground explanations in an educator's actual lectures, papers, and code.",
    solution:
      "Built a multi-source RAG corpus (arXiv papers, Neural Networks: Zero to Hero transcripts, micrograd/nanoGPT codebases, blogs) paired with dual persistent memory and an inspectable memory dashboard.",
    architectureSummary:
      "FastAPI backend orchestrates LangGraph retrieval over ChromaDB while an asynchronous background thread distills long-term semantic user facts alongside sliding-window episodic summaries.",
    engineeringDecisions: [
      "Separated short-term episodic sliding-window memory from background-extracted long-term semantic facts stored in ChromaDB.",
      "Exposed an inspectable Dynamic Memory Dashboard logging extracted user milestones and conversation histories.",
    ],
    contribution:
      "Alternate showcase project included alongside the flagship six per implementation blueprint.",
    stack: [
      "LangGraph",
      "Gemini 2.5 Flash",
      "ChromaDB",
      "FastAPI",
      "Dual Memory",
    ],
    github: "https://github.com/govindupadhyay13/Digital_Twin",
    outcomes: [
      "Full ingestion pipeline across papers, GitHub code comments, lecture transcripts, and technical articles.",
    ],
    limitations: [
      "Included as an additional/alternate showcase work alongside the flagship six.",
    ],
    evidence: [
      {
        label: "GitHub Repository",
        href: "https://github.com/govindupadhyay13/Digital_Twin",
        kind: "github",
      },
    ],
    featured: false,
    visualVariant: "digital-twin",
  },
];
