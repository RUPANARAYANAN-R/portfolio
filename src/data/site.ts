import type { ChapterMeta, DimensionItem, MindsetPrinciple } from "@/types/chromium";

export const SITE_CONFIG = {
  brand: "AI & Systems Engineer",
  monogram: "RR",
  owner: "RUPANARAYANAN R.",
  tagline: "Systems Architecture, Applied AI & Technical Leadership.",
  specialtyLine:
    "AI & Systems Architecture · Computer Vision · Private Document AI · Full-Stack Engineering",
  roleStatement:
    "Computer Science & Engineering builder at Nandha Engineering College architecting real-time vision pipelines, air-gapped institutional AI, and full-stack web products.",
  location: "Erode, Tamil Nadu, India",
  email: "rupanarayanan333@gmail.com",
  phone: "+91 6382552533",
  githubHandle: "RUPANARAYANAN-R",
  githubUrl: "https://github.com/RUPANARAYANAN-R",
  linkedinUrl: "https://www.linkedin.com/in/rupanarayanan-r-b8a2a33a0",
  linkedinConfigured: true,
  resumePath: "/resume.pdf",
  resumeConfigured: true,
  languages: ["English (Fluent)", "Tamil (Native)", "Hindi (Basic)"],
} as const;

export const CHAPTERS: ChapterMeta[] = [
  {
    id: "chapter-00",
    code: "00",
    label: "Overview",
    headline: "Engineering systems that work. Leading teams that ship.",
  },
  {
    id: "chapter-01",
    code: "01",
    label: "Disciplines",
    headline: "Where systems architecture meets collaborative delivery.",
  },
  {
    id: "chapter-02",
    code: "02",
    label: "Education",
    headline: "Academic foundation in Computer Science & Engineering.",
  },
  {
    id: "chapter-03",
    code: "03",
    label: "Methodology",
    headline: "Curiosity starts the inquiry. Execution ships the system.",
  },
  {
    id: "chapter-04",
    code: "04",
    label: "Selected Work",
    headline: "Systems engineered to solve real operational problems.",
  },
  {
    id: "chapter-05",
    code: "05",
    label: "Leadership",
    headline: "Technical stewardship, symposia, and student mentorship.",
  },
  {
    id: "chapter-06",
    code: "06",
    label: "Capabilities",
    headline: "Core stack verified in production builds and prototypes.",
  },
  {
    id: "chapter-07",
    code: "07",
    label: "Certifications",
    headline: "Credentials and active tracks in AI, systems, and cloud.",
  },
  {
    id: "chapter-08",
    code: "08",
    label: "Contact",
    headline: "Open for engineering roles and technical collaborations.",
  },
];

export const FOUR_DIMENSIONS: DimensionItem[] = [
  {
    index: "01",
    title: "Engineer",
    focus: "AI, Computer Vision & System Architecture",
    icon: "cpu",
    description:
      "End-to-end model development (PyTorch, OpenCV, YOLOv8), air-gapped OCR + local-LLM pipelines, and high-throughput FastAPI, Redis, and Docker systems.",
  },
  {
    index: "02",
    title: "Creator",
    focus: "Digital Products & Web Platforms",
    icon: "sparkles",
    description:
      "Designing and shipping responsive client platforms, generative visualization workflows, and clean digital product interfaces.",
  },
  {
    index: "03",
    title: "Leader",
    focus: "Departmental Association & Coordination",
    icon: "users",
    description:
      "Joint Secretary of the TechMatrix CSE Association (2026–27), Executive Member (2025–26), and Student Coordinator for AURA, Synectics, and IC2NC.",
  },
  {
    index: "04",
    title: "Innovator",
    focus: "Applied R&D & Problem Solving",
    icon: "zap",
    description:
      "Top Finalist at Nandha Innovation Day '26 (Edition 15) and builder of practical solutions from wildlife intrusion detection to government OCR automation.",
  },
];

export const MINDSET_PRINCIPLES: MindsetPrinciple[] = [
  {
    number: "01",
    title: "OBSERVE",
    summary: "Understand operational constraints",
    icon: "eye",
    practice:
      "Inspect the real operating environment — field camera feeds, air-gapped district offices, or client workflows — before writing code.",
  },
  {
    number: "02",
    title: "THINK",
    summary: "Evaluate system trade-offs",
    icon: "compass",
    practice:
      "Balance model accuracy, FPS latency, privacy boundaries, GPU orchestration, and long-term maintainability.",
  },
  {
    number: "03",
    title: "BUILD",
    summary: "Implement reliable software",
    icon: "wrench",
    practice:
      "Deliver modular, typed, verifiable systems across PyTorch/YOLOv8 inference, FastAPI backends, PostgreSQL/Redis queues, and Next.js interfaces.",
  },
  {
    number: "04",
    title: "REFINE",
    summary: "Measure and iterate",
    icon: "activity",
    practice:
      "Normalize datasets, benchmark mAP@50 and inference throughput, audit edge cases, and refine directly from deployment feedback.",
  },
];
