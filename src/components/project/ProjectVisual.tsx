import type { Project } from "@/lib/content-schema";

/**
 * Custom README-grounded architectural & interface schematics for each flagship project.
 */
export function ProjectVisual({ variant }: { variant: Project["visualVariant"] }) {
  return (
    <div
      className="relative aspect-[16/9] w-full overflow-hidden rounded-lg border border-white/10 bg-[#080F0C] p-3"
      aria-hidden="true"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(rgba(97,184,168,0.28) 1px, transparent 1px)",
          backgroundSize: "16px 16px",
        }}
      />

      {variant === "agentic-research" && (
        <svg viewBox="0 0 360 190" className="relative z-10 h-full w-full">
          {/* LangGraph cyclic pipeline nodes */}
          {[
            { x: 14, y: 32, label: "PLANNER" },
            { x: 96, y: 32, label: "CONTEXT" },
            { x: 178, y: 32, label: "RETRIEVER" },
            { x: 262, y: 32, label: "READER" },
          ].map((n) => (
            <g key={n.label}>
              <rect
                x={n.x}
                y={n.y}
                width={68}
                height={28}
                rx={4}
                fill="#111A16"
                stroke="#61B8A8"
                strokeWidth={1.2}
              />
              <text
                x={n.x + 34}
                y={n.y + 17}
                textAnchor="middle"
                fill="#F3F5F1"
                fontSize="8.5"
                fontFamily="monospace"
              >
                {n.label}
              </text>
            </g>
          ))}
          <path
            d="M82 46 H96 M164 46 H178 M246 46 H262"
            stroke="#61B8A8"
            strokeWidth={1.4}
          />

          {/* Reflector loop */}
          <rect
            x={178}
            y={84}
            width={152}
            height={28}
            rx={4}
            fill="#14221C"
            stroke="#C7F36B"
            strokeWidth={1.2}
          />
          <text
            x={254}
            y={101}
            textAnchor="middle"
            fill="#C7F36B"
            fontSize="8.5"
            fontFamily="monospace"
          >
            REFLECTOR • VERIFIER
          </text>
          <path
            d="M296 60 V84 M178 98 H130 V60"
            fill="none"
            stroke="#C7F36B"
            strokeDasharray="3 3"
            strokeWidth={1.2}
          />

          {/* Hybrid retrieval bottom strip */}
          <rect
            x={14}
            y={136}
            width={332}
            height={36}
            rx={4}
            fill="#0C1411"
            stroke="rgba(243,245,241,0.18)"
          />
          <text
            x={180}
            y={152}
            textAnchor="middle"
            fill="#61B8A8"
            fontSize="8.5"
            fontFamily="monospace"
          >
            BM25 + QDRANT (384d) → RRF (k=60) → RERANKER
          </text>
          <text
            x={180}
            y={164}
            textAnchor="middle"
            fill="#A7B2AB"
            fontSize="7.5"
            fontFamily="monospace"
          >
            arXiv • CrossRef • Semantic Scholar • Wikipedia
          </text>
        </svg>
      )}

      {variant === "talkit-copilot" && (
        <svg viewBox="0 0 360 190" className="relative z-10 h-full w-full">
          {/* Voice waveform bar */}
          <rect
            x={24}
            y={16}
            width={312}
            height={34}
            rx={17}
            fill="#101814"
            stroke="#C7F36B"
            strokeWidth={1.2}
          />
          <text
            x={46}
            y={37}
            fill="#C7F36B"
            fontSize="9"
            fontFamily="monospace"
          >
            WISPR FLOW • VOICE INPUT
          </text>
          {[220, 232, 244, 256, 268, 280, 292, 304].map((x, idx) => (
            <rect
              key={x}
              x={x}
              y={26 - (idx % 3) * 4}
              width={4}
              height={14 + (idx % 3) * 8}
              rx={2}
              fill="#61B8A8"
            />
          ))}

          {/* 3 Explicit Modes */}
          {[
            { x: 18, title: "WRITE MODE", sub: "Continuous Dictation" },
            { x: 130, title: "EXECUTE MODE", sub: "Desktop Actions" },
            { x: 242, title: "DEVELOPER", sub: "Approval Gated" },
          ].map((m) => (
            <g key={m.title}>
              <rect
                x={m.x}
                y={70}
                width={100}
                height={74}
                rx={6}
                fill="#111A16"
                stroke="#61B8A8"
                strokeWidth={1.2}
              />
              <text
                x={m.x + 50}
                y={96}
                textAnchor="middle"
                fill="#F3F5F1"
                fontSize="8.5"
                fontFamily="monospace"
                fontWeight="bold"
              >
                {m.title}
              </text>
              <text
                x={m.x + 50}
                y={114}
                textAnchor="middle"
                fill="#A7B2AB"
                fontSize="7.5"
                fontFamily="monospace"
              >
                {m.sub}
              </text>
            </g>
          ))}

          <text
            x={180}
            y={170}
            textAnchor="middle"
            fill="#61B8A8"
            fontSize="8.5"
            fontFamily="monospace"
          >
            44 / 44 TESTS PASSING • EXPLICIT MODE ISOLATION
          </text>
        </svg>
      )}

      {variant === "yoglow-vision" && (
        <svg viewBox="0 0 360 190" className="relative z-10 h-full w-full">
          {/* Left skeleton pose panel */}
          <rect
            x={16}
            y={18}
            width={152}
            height={154}
            rx={6}
            fill="#101814"
            stroke="#61B8A8"
            strokeWidth={1.2}
          />
          <circle cx={92} cy={46} r={10} fill="none" stroke="#C7F36B" strokeWidth={2} />
          <path
            d="M92 56 V98 M62 72 L92 66 L122 72 M92 98 L72 136 M92 98 L112 136"
            stroke="#61B8A8"
            strokeWidth={2.5}
            strokeLinecap="round"
          />
          <text
            x={92}
            y={158}
            textAnchor="middle"
            fill="#F3F5F1"
            fontSize="8"
            fontFamily="monospace"
          >
            MEDIAPIPE 33 LANDMARKS
          </text>

          {/* Right SmartSpectra gating */}
          <rect
            x={184}
            y={18}
            width={160}
            height={70}
            rx={6}
            fill="#111A16"
            stroke="rgba(243,245,241,0.2)"
          />
          <text
            x={198}
            y={38}
            fill="#61B8A8"
            fontSize="8.5"
            fontFamily="monospace"
          >
            SMARTSPECTRA 3.5.0
          </text>
          <text
            x={198}
            y={56}
            fill="#F3F5F1"
            fontSize="8"
            fontFamily="monospace"
          >
            BREATHING: 30s • CONF ≥ 45
          </text>
          <text
            x={198}
            y={72}
            fill="#A7B2AB"
            fontSize="8"
            fontFamily="monospace"
          >
            PULSE: 12s • CONF ≥ 40
          </text>

          <rect
            x={184}
            y={102}
            width={160}
            height={70}
            rx={6}
            fill="#111A16"
            stroke="rgba(243,245,241,0.2)"
          />
          <text
            x={198}
            y={124}
            fill="#C7F36B"
            fontSize="8.5"
            fontFamily="monospace"
          >
            POSE RULE ENGINE (2D)
          </text>
          <text
            x={198}
            y={142}
            fill="#A7B2AB"
            fontSize="7.5"
            fontFamily="monospace"
          >
            6 SEATED + 5 FULL-BODY
          </text>
          <text
            x={198}
            y={156}
            fill="#A7B2AB"
            fontSize="7.5"
            fontFamily="monospace"
          >
            ON-DEVICE WELLNESS ONLY
          </text>
        </svg>
      )}

      {variant === "optikinesis-pointer" && (
        <svg viewBox="0 0 360 190" className="relative z-10 h-full w-full">
          {/* Dual monitor frame */}
          <rect
            x={18}
            y={20}
            width={154}
            height={102}
            rx={4}
            fill="#101814"
            stroke="rgba(243,245,241,0.2)"
          />
          <rect
            x={188}
            y={20}
            width={154}
            height={102}
            rx={4}
            fill="#101814"
            stroke="#61B8A8"
            strokeWidth={1.3}
          />
          {/* Target button + smart dwell ring */}
          <rect
            x={226}
            y={54}
            width={78}
            height={30}
            rx={4}
            fill="#18231E"
            stroke="#61B8A8"
          />
          <circle
            cx={265}
            cy={69}
            r={18}
            fill="none"
            stroke="#C7F36B"
            strokeWidth={2.5}
            strokeDasharray="82 32"
          />
          <path
            d="M120 75 Q 185 45, 260 68"
            fill="none"
            stroke="#61B8A8"
            strokeDasharray="4 4"
            strokeWidth={1.5}
          />

          <rect
            x={18}
            y={136}
            width={324}
            height={36}
            rx={4}
            fill="#111A16"
            stroke="rgba(243,245,241,0.16)"
          />
          <text
            x={180}
            y={152}
            textAnchor="middle"
            fill="#F3F5F1"
            fontSize="8.5"
            fontFamily="monospace"
          >
            120 Hz POINTER SMOOTHER • UI AUTOMATION DWELL
          </text>
          <text
            x={180}
            y={165}
            textAnchor="middle"
            fill="#61B8A8"
            fontSize="7.5"
            fontFamily="monospace"
          >
            360-FRAME CURSOR HISTORY • OPENTRACK UDP :4242
          </text>
        </svg>
      )}

      {variant === "finguard-aquaculture" && (
        <svg viewBox="0 0 360 190" className="relative z-10 h-full w-full">
          {/* Operating envelope chart */}
          <rect
            x={16}
            y={18}
            width={200}
            height={110}
            rx={6}
            fill="#101814"
            stroke="#61B8A8"
            strokeWidth={1.2}
          />
          <rect x={28} y={48} width={176} height={38} fill="rgba(97,184,168,0.14)" />
          <path
            d="M28 66 Q 72 54, 114 78 T 156 102 T 204 62"
            fill="none"
            stroke="#C7F36B"
            strokeWidth={2}
          />
          <text x={28} y={36} fill="#61B8A8" fontSize="8" fontFamily="monospace">
            FAO / ICAR-CIFA ENVELOPE
          </text>
          <text x={28} y={118} fill="#C99B36" fontSize="7.5" fontFamily="monospace">
            SIMULATION • HYPOXIA ALERT
          </text>

          {/* 7-layer screening card */}
          <rect
            x={228}
            y={18}
            width={116}
            height={110}
            rx={6}
            fill="#111A16"
            stroke="rgba(243,245,241,0.2)"
          />
          <text x={240} y={38} fill="#F3F5F1" fontSize="8" fontFamily="monospace">
            7-LAYER SCREEN
          </text>
          <text x={240} y={56} fill="#A7B2AB" fontSize="7.2" fontFamily="monospace">
            • Species Biology
          </text>
          <text x={240} y={70} fill="#A7B2AB" fontSize="7.2" fontFamily="monospace">
            • Pond Co-Factors
          </text>
          <text x={240} y={84} fill="#A7B2AB" fontSize="7.2" fontFamily="monospace">
            • Gemini Reasoning
          </text>
          <text x={240} y={98} fill="#A7B2AB" fontSize="7.2" fontFamily="monospace">
            • Vet Verification
          </text>

          <rect
            x={16}
            y={138}
            width={328}
            height={34}
            rx={4}
            fill="#0D1612"
            stroke="rgba(243,245,241,0.14)"
          />
          <text
            x={180}
            y={159}
            textAnchor="middle"
            fill="#61B8A8"
            fontSize="8.5"
            fontFamily="monospace"
          >
            POLYCULTURE INTERSECTION [max(L_i), min(U_i)] • 20 TESTS PASSED
          </text>
        </svg>
      )}

      {variant === "offline-ranker" && (
        <svg viewBox="0 0 360 190" className="relative z-10 h-full w-full">
          {/* Funnel stages */}
          <rect
            x={16}
            y={22}
            width={92}
            height={88}
            rx={6}
            fill="#111A16"
            stroke="rgba(243,245,241,0.2)"
          />
          <text x={62} y={54} textAnchor="middle" fill="#F3F5F1" fontSize="12" fontFamily="monospace" fontWeight="bold">
            100,000
          </text>
          <text x={62} y={72} textAnchor="middle" fill="#A7B2AB" fontSize="7.5" fontFamily="monospace">
            BM25 + FAISS
          </text>
          <text x={62} y={84} textAnchor="middle" fill="#61B8A8" fontSize="7.5" fontFamily="monospace">
            RRF (k=60)
          </text>

          <rect
            x={132}
            y={22}
            width={96}
            height={88}
            rx={6}
            fill="#111A16"
            stroke="#61B8A8"
            strokeWidth={1.3}
          />
          <text x={180} y={54} textAnchor="middle" fill="#61B8A8" fontSize="9" fontFamily="monospace" fontWeight="bold">
            RERANK
          </text>
          <text x={180} y={72} textAnchor="middle" fill="#F3F5F1" fontSize="7.5" fontFamily="monospace">
            Cross-Encoder
          </text>
          <text x={180} y={84} textAnchor="middle" fill="#A7B2AB" fontSize="7.5" fontFamily="monospace">
            Isolation Forest
          </text>

          <rect
            x={252}
            y={22}
            width={92}
            height={88}
            rx={6}
            fill="#14221C"
            stroke="#C7F36B"
            strokeWidth={1.3}
          />
          <text x={298} y={54} textAnchor="middle" fill="#C7F36B" fontSize="12" fontFamily="monospace" fontWeight="bold">
            TOP 100
          </text>
          <text x={298} y={72} textAnchor="middle" fill="#F3F5F1" fontSize="7.5" fontFamily="monospace">
            Validated CSV
          </text>
          <text x={298} y={84} textAnchor="middle" fill="#A7B2AB" fontSize="7.5" fontFamily="monospace">
            ~3.7 min CPU
          </text>

          <path d="M108 66 H132 M228 66 H252" stroke="#C7F36B" strokeWidth={1.4} />

          <rect
            x={16}
            y={128}
            width={328}
            height={42}
            rx={4}
            fill="#0C1411"
            stroke="rgba(243,245,241,0.16)"
          />
          <text x={180} y={147} textAnchor="middle" fill="#F3F5F1" fontSize="8.5" fontFamily="monospace">
            TWO-BINARY OFFLINE ARCHITECTURE (precompute.py + rank.py)
          </text>
          <text x={180} y={161} textAnchor="middle" fill="#61B8A8" fontSize="7.5" fontFamily="monospace">
            ZERO NETWORK • NO API CALLS • CONSISTENCY GATE
          </text>
        </svg>
      )}

      {variant === "digital-twin" && (
        <svg viewBox="0 0 360 190" className="relative z-10 h-full w-full">
          <rect
            x={18}
            y={24}
            width={150}
            height={140}
            rx={6}
            fill="#111A16"
            stroke="#61B8A8"
          />
          <text x={93} y={48} textAnchor="middle" fill="#F3F5F1" fontSize="8.5" fontFamily="monospace">
            MULTI-SOURCE RAG
          </text>
          <text x={93} y={70} textAnchor="middle" fill="#A7B2AB" fontSize="7.5" fontFamily="monospace">
            arXiv • micrograd/nanoGPT
          </text>
          <text x={93} y={86} textAnchor="middle" fill="#A7B2AB" fontSize="7.5" fontFamily="monospace">
            Zero to Hero Transcripts
          </text>
          <text x={93} y={102} textAnchor="middle" fill="#61B8A8" fontSize="7.5" fontFamily="monospace">
            ChromaDB Vector Store
          </text>

          <rect
            x={190}
            y={24}
            width={152}
            height={140}
            rx={6}
            fill="#111A16"
            stroke="rgba(243,245,241,0.2)"
          />
          <text x={266} y={48} textAnchor="middle" fill="#C7F36B" fontSize="8.5" fontFamily="monospace">
            DUAL MEMORY MODEL
          </text>
          <text x={266} y={74} textAnchor="middle" fill="#F3F5F1" fontSize="7.5" fontFamily="monospace">
            Episodic Sliding Window
          </text>
          <text x={266} y={94} textAnchor="middle" fill="#F3F5F1" fontSize="7.5" fontFamily="monospace">
            Semantic User Facts
          </text>
          <text x={266} y={120} textAnchor="middle" fill="#A7B2AB" fontSize="7.5" fontFamily="monospace">
            FastAPI + Voicebox TTS
          </text>
        </svg>
      )}
    </div>
  );
}
