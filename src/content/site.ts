export const siteConfig = {
  owner: "Govind Upadhyay",
  shortMark: "GU",
  title: "Govind Upadhyay — The Career Mode | Software Engineering & AI/ML",
  description:
    "Interactive football-inspired portfolio for Govind Upadhyay (B.Tech Software Engineering, Delhi Technological University). AI systems, applied computer vision, research, and hackathon-winning products.",
  tagline: "Every project is a match. Every milestone is a goal.",
  roleBadge: "SWE • AI/ML",
  institutionShort: "DTU",
  institutionFull: "Delhi Technological University (DTU)",
  degreeLabel: "B.Tech Software Engineering (2025–2029)",
  nation: "INDIA",
  nationCode: "IND",
  links: {
    github: "https://github.com/govindupadhyay13",
    linkedin: "https://www.linkedin.com/in/govindupadhyay1/",
    linkedinAlt: "https://in.linkedin.com/in/govindupadhyay1",
    fresources: "https://www.fresources.tech/",
  },
  resume: {
    path: "/resume/Govind_Upadhyay_Resume.pdf",
    available: false,
    note: "Resume PDF slot ready under public/resume/Govind_Upadhyay_Resume.pdf — awaiting approved final PDF.",
  },
  contact: {
    publicEmail: null as string | null,
    emailStatusNote:
      "Public email pending confirmation — use LinkedIn or GitHub below in the meantime.",
  },
  playerCard: {
    portraitSrc: "/images/player-silhouette.jpg",
    portraitAlt:
      "Stylized silhouette portrait of Govind Upadhyay in a dark floodlit stadium tunnel",
    stadiumTextureSrc: "/images/stadium-reveal.jpg",
    factualAttributes: [
      { label: "TRACK", value: "B.TECH SE '29" },
      { label: "FOCUS", value: "AI / SYSTEMS" },
      { label: "PAPER", value: "ICMLDE 2026" },
      { label: "SHIPPED", value: "6+ PRODUCTS" },
    ],
  },
  prologue: {
    eyebrow: "BEFORE THE FIRST KICK • THE CONTRACT",
    heading: "Two Paths. One Decision.",
    narrative:
      "Two paths. One decision. One was an integrated programme bringing together Metallurgy at IIT (ISM) Dhanbad and Supply Chain Management at IIM Mumbai. The other was Software Engineering at Delhi Technological University. I chose DTU—not because the other path lacked value, but because technology was where I wanted to build my future.",
    offerA: {
      badge: "ALTERNATIVE PATH • COMBINED OFFER",
      title: "Integrated Dual-Institute Programme",
      programme:
        "Metallurgy (IIT (ISM) Dhanbad) + Supply Chain Management (IIM Mumbai)",
      note: "Presented as one combined joint admission path. Official programme title and admission offer evidence pending confirmation.",
      selected: false,
    },
    offerB: {
      badge: "CONTRACT SIGNED • 2025 ENTRY",
      title: "Delhi Technological University (DTU)",
      programme: "B.Tech — Software Engineering (2025–2029)",
      note: "Chosen path to focus directly on software engineering, AI/ML systems, research, and shipping full-stack products.",
      selected: true,
    },
  },
  navigation: [
    { id: "timeline", label: "Timeline", href: "#timeline" },
    { id: "achievements", label: "Achievements", href: "#achievements" },
    { id: "projects", label: "Projects", href: "#projects" },
    { id: "research", label: "Research", href: "#research" },
    { id: "leadership", label: "Leadership", href: "#leadership" },
    { id: "contact", label: "Contact", href: "#contact" },
  ],
} as const;
