import type { AchievementItem, LeadershipItem } from "@/types/chromium";

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: "innovation-day-26",
    title: "Top Finalist — Edition 15",
    issuer: "Nandha Innovation Day '26",
    period: "2026",
    icon: "award",
    coverImage: "/certificates/nandha-innovation-day-26.jpg",
    coverAlt: "Nandha Innovation Day '26 Top Finalist Edition 15 Certificate",
    detail:
      "Recognized as Top Finalist for EcoSentinel (Real-Time Wildlife Intrusion Detection achieving 92.33% mAP@50 at ~20 FPS).",
  },
  {
    id: "genai-mastery-buildathon",
    title: "Generative AI Mastery",
    issuer: "OpenAI Academy × NxtWave",
    period: "India's Biggest GenAI Buildathon",
    icon: "sparkles",
    coverImage: "/certificates/openai-nxtwave-genai.jpg",
    coverAlt: "OpenAI Academy and NxtWave Generative AI Mastery Workshop Certificate",
    detail:
      "Completed national GenAI mastery and buildathon program covering applied LLM systems, RAG, and prompt engineering.",
  },
  {
    id: "iste-ramanujan",
    title: "ISTE Ramanujan Math Competitions",
    issuer: "Indian Society for Technical Education",
    period: "2025 — 2026",
    icon: "brain",
    coverImage: "/certificates/iste-ramanujan-level1.jpg",
    coverAlt: "ISTE Srinivasa Ramanujan Mathematical Competitions 2025-26 Certificate",
    detail:
      "Completed Levels 1 and 2, reinforcing quantitative and algorithmic problem-solving foundations.",
  },
];

export const LEADERSHIP_TIMELINE: LeadershipItem[] = [
  {
    id: "techmatrix-joint-secretary",
    period: "2025 — 2027",
    role: "Joint Secretary (2026–27) • Executive Member (2025–26)",
    organization: "TechMatrix CSE Association — Nandha Engineering College",
    category: "Departmental Leadership",
    icon: "users",
    coverImage: "/images/leadership/techmatrix-association.jpg",
    coverAlt: "TechMatrix CSE Association Executive Council portrait led by Joint Secretary Rupanarayanan R. at Nandha Engineering College",
    summary:
      "Progressed from Executive Member (2025–26) to Joint Secretary (2026–27), co-leading student technical operations, workshops, and cross-year coordination.",
    contributions: [
      "Coordinating executive committee initiatives, technical workshops, and peer coding tracks.",
      "Bridging faculty vision and student-driven technical execution across semesters.",
    ],
  },
  {
    id: "aura-synectics-shellkode",
    period: "2025 — 2026",
    role: "Student Coordinator",
    organization: "AURA '25, AURA '26 & SYNECTICS '26 (GenAI Spark)",
    category: "Symposium & Industry Coordination",
    icon: "zap",
    coverImage: "/images/leadership/synectics-26-genai-spark.jpg",
    coverAlt: "SYNECTICS '26 GenAI Spark event poster in collaboration with ShellKode Pvt. Ltd.",
    summary:
      "Served as Student Coordinator across AURA '25, AURA '26, and SYNECTICS '26 GenAI Spark, including coordinating participants alongside ShellKode Pvt. Ltd.",
    contributions: [
      "Coordinated GenAI Spark participants and technical track flow with ShellKode Pvt. Ltd.",
      "Managed symposium logistics, participant onboarding, and live event scheduling.",
    ],
  },
  {
    id: "ic2nc-coordinator",
    period: "2026",
    role: "Student Coordinator",
    organization: "IC2NC (International Conference)",
    category: "Academic Conference Coordination",
    icon: "compass",
    coverImage: "/images/leadership/ic2nc-2026.jpg",
    coverAlt: "2nd International Conference on NexGen Networks & Cybernetics (IC2NC) poster at Nandha Engineering College",
    summary:
      "Supported conference logistics, session readiness, and delegate coordination as Student Coordinator for IC2NC.",
    contributions: [
      "Facilitated track schedules, speaker support, and multi-committee communication.",
    ],
  },
  {
    id: "creative-media-bootcamp",
    period: "Ongoing & Workshop Series",
    role: "Member, Mentor & Bootcamp Lead",
    organization: "Creative Media Club & Video-Editing Bootcamp",
    category: "Mentoring & Visual Craft",
    icon: "layers",
    coverImage: "/images/leadership/creative-media-bootcamp-color.jpg",
    coverAlt: "Post-production editing suite with non-linear video timeline and cinema rig",
    summary:
      "Mentored students through the Creative Media Club and hands-on Video-Editing Bootcamp, teaching timeline workflows, pacing, and narrative polish.",
    contributions: [
      "Guided peers from raw footage assembly to crisp, publication-ready visual edits.",
    ],
  },
];
