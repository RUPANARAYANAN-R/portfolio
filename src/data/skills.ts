import type { SkillCategory } from "@/types/chromium";

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "ai-llm",
    code: "01",
    title: "AI & Models",
    icon: "brain",
    description: "Core AI frameworks, vision models, and local LLM ecosystems.",
    skills: [
      {
        name: "Python",
        icon: "terminal",
        logo: "python",
        tag: "AI & Backend",
        evidenceProjects: [
          "EcoSentinel",
          "RR Proceedings Assistant v2.0",
          "Office / GDP Assistant",
          "XenoArc",
        ],
        evidenceSlugs: [
          "ecosentinel",
          "rr-proceedings-assistant",
          "gdp-assistant",
          "xenoarc",
        ],
        applicationContext:
          "Primary language across computer vision, FastAPI backends, and OCR pipelines.",
      },
      {
        name: "PyTorch",
        icon: "flame",
        logo: "pytorch",
        tag: "Deep Learning",
        evidenceProjects: ["EcoSentinel", "Peacock Intrusion Detection"],
        evidenceSlugs: ["ecosentinel", "peacock-intrusion-detection"],
        applicationContext:
          "End-to-end neural model training and custom inference pipelines.",
      },
      {
        name: "YOLOv8",
        icon: "eye",
        logo: "yolo",
        tag: "92.33% mAP@50",
        evidenceProjects: ["EcoSentinel", "Peacock Intrusion Detection"],
        evidenceSlugs: ["ecosentinel", "peacock-intrusion-detection"],
        applicationContext:
          "Custom 4-class wildlife detection achieving 92.33% mAP@50 at ~20 FPS.",
      },
      {
        name: "Hugging Face",
        icon: "brain",
        logo: "huggingface",
        tag: "Transformers",
        evidenceProjects: ["EcoSentinel", "RR Proceedings Assistant v2.0"],
        evidenceSlugs: ["ecosentinel", "rr-proceedings-assistant"],
        applicationContext:
          "Pretrained model integration, weights management, and local fine-tuning.",
      },
      {
        name: "Qwen 2.5",
        icon: "brain",
        logo: "alibaba",
        tag: "Local LLM",
        evidenceProjects: ["RR Proceedings Assistant v2.0"],
        evidenceSlugs: ["rr-proceedings-assistant"],
        applicationContext:
          "Air-gapped Qwen 2.5 7B inference for district administrative workflows.",
      },
      {
        name: "Llama",
        icon: "brain",
        logo: "meta",
        tag: "Open LLM",
        evidenceProjects: ["RR Proceedings Assistant v2.0", "AxiomIQ"],
        evidenceSlugs: ["rr-proceedings-assistant", "axiomiq"],
        applicationContext:
          "Local LLM evaluation and structured instruction workflows.",
      },
    ],
  },
  {
    id: "languages-web",
    code: "02",
    title: "Languages & Web",
    icon: "code",
    description: "Core programming languages and modern React/Next.js web stack.",
    skills: [
      {
        name: "C",
        icon: "code",
        logo: "c",
        tag: "Systems",
        evidenceProjects: ["B.E. CSE Academic Core (CGPA 7.707/10)"],
        evidenceSlugs: [],
        applicationContext:
          "Memory management, pointers, and foundational systems logic.",
      },
      {
        name: "C++",
        icon: "code",
        logo: "cplusplus",
        tag: "DSA & OOP",
        evidenceProjects: ["B.E. CSE Academic Core (CGPA 7.707/10)"],
        evidenceSlugs: [],
        applicationContext:
          "Object-oriented design, STL, and algorithmic problem-solving.",
      },
      {
        name: "Java",
        icon: "code",
        logo: "java",
        tag: "Core CS",
        evidenceProjects: ["B.E. CSE Academic Core (CGPA 7.707/10)"],
        evidenceSlugs: [],
        applicationContext:
          "Object-oriented architecture, data structures, and coursework builds.",
      },
      {
        name: "TypeScript",
        icon: "braces",
        logo: "typescript",
        tag: "Typed Web",
        evidenceProjects: ["ToT Cafe", "K2 Makeover Studio", "AxiomIQ", "XenoArc"],
        evidenceSlugs: ["tot-cafe", "k2-makeover-studio", "axiomiq", "xenoarc"],
        applicationContext:
          "Strict type-safe UI components, application state, and API contracts.",
      },
      {
        name: "JavaScript",
        icon: "braces",
        logo: "javascript",
        tag: "Web Runtime",
        evidenceProjects: ["ToT Cafe", "K2 Makeover Studio", "XenoArc"],
        evidenceSlugs: ["tot-cafe", "k2-makeover-studio", "xenoarc"],
        applicationContext:
          "Interactive client behavior and full-stack web scripting.",
      },
      {
        name: "React",
        icon: "layers",
        logo: "react",
        tag: "UI Library",
        evidenceProjects: ["ToT Cafe", "K2 Makeover Studio", "XenoArc", "AxiomIQ"],
        evidenceSlugs: ["tot-cafe", "k2-makeover-studio", "xenoarc", "axiomiq"],
        applicationContext:
          "Composable component systems and responsive state management.",
      },
      {
        name: "Next.js",
        icon: "layers",
        logo: "nextjs",
        tag: "Framework",
        evidenceProjects: ["ToT Cafe", "K2 Makeover Studio", "XenoArc", "AxiomIQ"],
        evidenceSlugs: ["tot-cafe", "k2-makeover-studio", "xenoarc", "axiomiq"],
        applicationContext:
          "Server-first web architecture, App Router, and SaaS frontends.",
      },
      {
        name: "Bash",
        icon: "terminal",
        logo: "bash",
        tag: "Shell",
        evidenceProjects: ["EcoSentinel", "RR Proceedings Assistant v2.0"],
        evidenceSlugs: ["ecosentinel", "rr-proceedings-assistant"],
        applicationContext:
          "Linux workflow automation and container runtime scripting.",
      },
    ],
  },
  {
    id: "backend-cloud",
    code: "03",
    title: "Backend, Data & Cloud",
    icon: "server",
    description: "APIs, databases, containers, version control, and cloud infrastructure.",
    skills: [
      {
        name: "FastAPI",
        icon: "server",
        logo: "fastapi",
        tag: "Python API",
        evidenceProjects: [
          "RR Proceedings Assistant v2.0",
          "XenoArc",
          "Office / GDP Assistant",
        ],
        evidenceSlugs: ["rr-proceedings-assistant", "xenoarc", "gdp-assistant"],
        applicationContext:
          "Async REST services powering OCR, local LLM, and GPU render pipelines.",
      },
      {
        name: "Node.js",
        icon: "server",
        logo: "nodejs",
        tag: "JS Runtime",
        evidenceProjects: ["ToT Cafe"],
        evidenceSlugs: ["tot-cafe"],
        applicationContext:
          "Server-side API handlers and integration middleware.",
      },
      {
        name: "PostgreSQL",
        icon: "database",
        logo: "postgresql",
        tag: "SQL Database",
        evidenceProjects: ["RR Proceedings Assistant v2.0"],
        evidenceSlugs: ["rr-proceedings-assistant"],
        applicationContext:
          "Structured proceedings persistence, indexing, and audit records.",
      },
      {
        name: "Redis",
        icon: "zap",
        logo: "redis",
        tag: "Queue & Cache",
        evidenceProjects: ["RR Proceedings Assistant v2.0"],
        evidenceSlugs: ["rr-proceedings-assistant"],
        applicationContext:
          "Task queue orchestration engineered for 200–300 proceedings/day.",
      },
      {
        name: "Supabase",
        icon: "database",
        logo: "supabase",
        tag: "Postgres & Auth",
        evidenceProjects: ["ToT Cafe", "AxiomIQ"],
        evidenceSlugs: ["tot-cafe", "axiomiq"],
        applicationContext:
          "Managed Postgres storage, auth foundations, and product backends.",
      },
      {
        name: "Firebase",
        icon: "database",
        logo: "firebase",
        tag: "SaaS State",
        evidenceProjects: ["XenoArc"],
        evidenceSlugs: ["xenoarc"],
        applicationContext:
          "Authentication and real-time job state tracking for XenoArc SaaS.",
      },
      {
        name: "Docker",
        icon: "container",
        logo: "docker",
        tag: "Containers",
        evidenceProjects: ["RR Proceedings Assistant v2.0"],
        evidenceSlugs: ["rr-proceedings-assistant"],
        applicationContext:
          "Reproducible packaging for air-gapped OCR and LLM services.",
      },
      {
        name: "Git",
        icon: "git",
        logo: "git",
        tag: "Version Control",
        evidenceProjects: ["EcoSentinel", "RR Proceedings Assistant v2.0", "XenoArc"],
        evidenceSlugs: ["ecosentinel", "rr-proceedings-assistant", "xenoarc"],
        applicationContext:
          "Branch workflows, release hygiene, and CI/CD pipelines.",
      },
      {
        name: "AWS",
        icon: "cloud",
        logo: "aws",
        tag: "Cloud",
        evidenceProjects: ["Ongoing Cloud & Deployment Track"],
        evidenceSlugs: [],
        applicationContext:
          "Core compute, storage, IAM, and cloud deployment fundamentals.",
      },
      {
        name: "Linux",
        icon: "terminal",
        logo: "linux",
        tag: "OS & Servers",
        evidenceProjects: ["EcoSentinel", "RR Proceedings Assistant v2.0"],
        evidenceSlugs: ["ecosentinel", "rr-proceedings-assistant"],
        applicationContext:
          "Headless inference environments, servers, and edge tooling.",
      },
    ],
  },
];
