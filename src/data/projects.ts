import type { ProjectCaseStudy } from "@/types/chromium";

export const PROJECTS: ProjectCaseStudy[] = [
  {
    slug: "ecosentinel",
    priority: 1,
    title: "EcoSentinel",
    subtitle: "Real-Time Wildlife Intrusion Detection",
    category: "AI Engineering",
    classification: "AI / Computer Vision",
    featured: true,
    maturity: "detailed",
    timeframe: "2026 — Top Finalist, Nandha Innovation Day '26 (Edition 15)",
    role: "AI & Computer Vision Engineer",
    coverImage: "/images/projects/ecosentinel-color.jpg",
    coverAlt: "Wildlife perimeter scene along a dark forest and agricultural boundary",
    metrics: ["92.33% mAP@50", "~20 FPS", "3,983 Images / 4 Classes"],
    summary:
      "Real-time wildlife intrusion detection system engineered on normalized multi-source vision datasets, achieving 92.33% mAP@50 and ~20 FPS with a live alert pipeline.",
    problemStatement:
      "Manual monitoring of perimeter habitats and agricultural boundaries is slow and inconsistent, while uncurated multi-source wildlife datasets produce unstable detection performance under real-time constraints.",
    requirements: [
      "Unified custom object detection across 4 target wildlife/intrusion classes.",
      "Dataset normalization pipeline reconciling disparate annotations into a clean training corpus.",
      "Real-time inference throughput (~20 FPS) suitable for timely alert generation.",
      "Edge-adaptable runtime path for resource-constrained deployment.",
    ],
    solution:
      "Normalized 5 datasets totaling 3,983 training images across 4 classes and trained a custom YOLOv8 + PyTorch detection model paired with OpenCV stream ingestion and a real-time alert pipeline.",
    architecture: [
      {
        layer: "Dataset Normalization",
        detail: "Merged and normalized 5 datasets (3,983 training images across 4 classes).",
      },
      {
        layer: "Detection & Inference",
        detail: "PyTorch + YOLOv8 object detector reaching 92.33% mAP@50 at ~20 FPS.",
      },
      {
        layer: "Stream & Alert Pipeline",
        detail: "OpenCV frame ingestion triggering real-time intrusion notifications.",
      },
    ],
    techStack: ["YOLOv8", "PyTorch", "OpenCV", "Python", "OpenVINO", "Edge Deployment"],
    implementation: [
      "Curated and normalized 5 separate datasets into 3,983 labeled training images covering 4 classes.",
      "Trained and validated YOLOv8 models in PyTorch, tuning confidence and NMS thresholds for ~20 FPS real-time processing.",
      "Engineered the OpenCV video ingestion and real-time alert pipeline; recognized as Top Finalist at Nandha Innovation Day '26, Edition 15.",
    ],
    results: [
      "Achieved 92.33% mAP@50 across 4 wildlife detection classes.",
      "Sustained ~20 FPS real-time detection with active intrusion alert triggering.",
      "Selected as Top Finalist at Nandha Innovation Day '26 (Edition 15).",
    ],
    limitations: [
      "Extreme low-light or heavy rain occlusion scenarios require domain-specific infrared/night augmentation for expanded field rollouts.",
      "Public repository link is being prepared for release.",
    ],
    github: {
      label: "GitHub Repository",
      href: null,
      statusNote: "Repository link to be published after cleanup",
    },
    liveDemo: {
      label: "Innovation Day Showcase",
      href: null,
      statusNote: "Edge-runtime demonstration",
    },
  },
  {
    slug: "rr-proceedings-assistant",
    priority: 2,
    title: "RR Proceedings Assistant v2.0",
    subtitle: "Air-gapped OCR + local-LLM government document workflow for Erode District Collectorate",
    category: "Institutional Technology",
    classification: "Government / Institutional AI",
    featured: true,
    maturity: "detailed",
    timeframe: "Institutional AI Architecture (v2.0)",
    role: "AI & Backend Systems Architect",
    coverImage: "/images/projects/rr-proceedings-assistant-color.jpg",
    coverAlt: "Institutional administrative archive desk with bound proceedings and document scanner workstation",
    metrics: ["Air-Gapped OCR + LLM", "Target: 100 Users", "200–300 Proceedings/Day"],
    summary:
      "Architected an air-gapped OCR and local-LLM proceedings management solution for district administrative workflows at the Erode District Collectorate, designed for 100 users and 200–300 proceedings/day.",
    problemStatement:
      "District administrative workflows process high volumes of scanned and structured proceedings daily under strict data-privacy requirements where external cloud LLM APIs cannot receive sensitive government records.",
    requirements: [
      "100% air-gapped OCR and local LLM inference with zero external data egress.",
      "Accurate extraction from scanned official records paired with structured drafting.",
      "Throughput headroom engineered for ~100 concurrent users and 200–300 proceedings/day.",
      "Transactional persistence and background job queuing for document processing.",
    ],
    solution:
      "Architected an air-gapped pipeline combining Chandra OCR v2 and local Qwen 2.5 7B inference behind a FastAPI service layer backed by PostgreSQL persistence and Redis task queuing.",
    architecture: [
      {
        layer: "OCR & Local LLM Core",
        detail: "Chandra OCR v2 document extraction paired with air-gapped Qwen 2.5 7B.",
      },
      {
        layer: "API & Queue Orchestration",
        detail: "FastAPI endpoints with Redis queuing built for 200–300 proceedings/day throughput.",
      },
      {
        layer: "Structured Persistence",
        detail: "PostgreSQL schema tracking proceedings records, metadata, and review state.",
      },
    ],
    techStack: [
      "Chandra OCR v2",
      "Qwen 2.5 7B",
      "FastAPI",
      "PostgreSQL",
      "Redis",
      "Python",
      "Docker",
    ],
    implementation: [
      "Integrated Chandra OCR v2 to digitize scanned administrative documents inside an air-gapped boundary.",
      "Configured local Qwen 2.5 7B workflows via FastAPI with Redis-backed queuing and PostgreSQL state storage.",
      "Sized architecture for district-level concurrency (target scale: 100 users, 200–300 proceedings/day).",
    ],
    results: [
      "Delivered v2.0 air-gapped OCR + local-LLM architecture aligned with Erode District Collectorate requirements.",
      "Established deterministic extraction and review-first drafting without external cloud API exposure.",
    ],
    limitations: [
      "Source code and live system endpoints remain private under institutional confidentiality.",
      "Target scale figures (100 users, 200–300 proceedings/day) reflect architectural capacity design.",
    ],
    github: {
      label: "Institutional System",
      href: null,
      statusNote: "Private institutional repository",
    },
    liveDemo: {
      label: "Air-Gapped Deployment",
      href: null,
      statusNote: "Restricted to internal institutional network",
    },
  },
  {
    slug: "tot-cafe",
    priority: 3,
    title: "ToT Cafe",
    subtitle: "Full-stack digital storefront and customer ordering experience",
    category: "Freelance Development",
    classification: "Freelance / Full-stack",
    featured: true,
    maturity: "detailed",
    timeframe: "Freelance Client Engagement",
    role: "Full-Stack Web Developer",
    coverImage: "/images/projects/tot-cafe-color.jpg",
    coverAlt: "Brushed steel commercial espresso machine and minimalist ceramic cups on dark stone counter",
    summary:
      "A bespoke full-stack web application created for ToT Cafe to present menu offerings, reinforce brand identity, and support digital customer workflows.",
    problemStatement:
      "A growing hospitality brand needs a fast, mobile-first digital presence that communicates atmosphere while keeping menu browsing and customer inquiries effortless.",
    requirements: [
      "Mobile-first responsive layout optimized for local cafe patrons.",
      "Structured menu presentation with clean categorization and pricing clarity.",
      "Backend-connected data layer for dynamic content and operational updates.",
      "Fast initial load times on cellular connections.",
    ],
    solution:
      "Engineered a responsive full-stack web experience pairing React/Next.js frontend architecture with structured backend data management.",
    architecture: [
      {
        layer: "Presentation Layer",
        detail: "Responsive UI built with React, Next.js, and modular Tailwind CSS styling.",
      },
      {
        layer: "API & Data Layer",
        detail: "Node.js / Supabase-backed endpoints managing menu items and customer requests.",
      },
      {
        layer: "Deployment",
        detail: "Edge-cached production web delivery with optimized media assets.",
      },
    ],
    techStack: ["Next.js", "React", "TypeScript", "Node.js", "Supabase"],
    implementation: [
      "Designed modular menu and storefront components tailored to ToT Cafe's branding.",
      "Implemented responsive breakpoints across mobile, tablet, and desktop viewports.",
      "Connected structured data models for menu items and inquiry workflows.",
    ],
    results: [
      "Delivered a complete freelance full-stack web presence tailored for hospitality discovery.",
      "Established reusable component patterns for rapid menu and brand updates.",
    ],
    limitations: [
      "Public deployment link and client analytics are awaiting final client release approval.",
    ],
    github: {
      label: "Client Repository",
      href: null,
      statusNote: "Client engagement — link pending release",
    },
    liveDemo: {
      label: "Live Deployment",
      href: null,
      statusNote: "URL to be linked upon client go-live",
    },
  },
  {
    slug: "k2-makeover-studio",
    priority: 4,
    title: "K2 Makeover Studio",
    subtitle: "Editorial brand showcase and booking-ready web presence",
    category: "Freelance Development",
    classification: "Freelance / Web Development",
    featured: true,
    maturity: "detailed",
    timeframe: "Freelance Client Engagement",
    role: "Frontend & Web Developer",
    coverImage: "/images/projects/k2-makeover-studio-color.jpg",
    coverAlt: "Warm lit eyeshadow makeup palette and brush kit on a dark beauty studio surface",
    summary:
      "A visual-first web experience built for K2 Makeover Studio to highlight beauty services, portfolio showcases, and direct client consultation inquiries.",
    problemStatement:
      "Service-led creative studios rely heavily on visual trust; generic templates dilute brand distinction and create friction when prospective clients want to inquire on mobile.",
    requirements: [
      "Editorial visual showcase emphasizing portfolio imagery without layout shift.",
      "Clear service catalog and direct consultation contact pathways.",
      "Smooth, accessible interactions across mobile and desktop browsers.",
    ],
    solution:
      "Crafted a custom responsive website with refined typography, structured service sections, and streamlined client inquiry flows.",
    architecture: [
      {
        layer: "Visual Showcase",
        detail: "Responsive gallery and service hierarchy built for high-clarity presentation.",
      },
      {
        layer: "Lead Capture",
        detail: "Validated inquiry interface routing consultation details cleanly.",
      },
    ],
    techStack: ["React", "Next.js", "TypeScript", "Tailwind CSS", "REST APIs"],
    implementation: [
      "Structured service tiers, gallery highlights, and studio narrative blocks.",
      "Prioritized mobile touch ergonomics and fast image rendering.",
    ],
    results: [
      "Delivered a bespoke brand-aligned studio web platform ready for client acquisition.",
    ],
    limitations: [
      "Live studio domain link and conversion metrics to be added after final client handoff.",
    ],
    github: {
      label: "Source Code",
      href: null,
      statusNote: "Client repository",
    },
    liveDemo: {
      label: "Studio Website",
      href: null,
      statusNote: "Live link pending client domain connection",
    },
  },
  {
    slug: "gdp-assistant",
    priority: 5,
    title: "Office / GDP Assistant",
    subtitle: "Government OCR project for structured data extraction from scanned records",
    category: "Institutional Technology",
    classification: "AI / Government OCR",
    featured: false,
    maturity: "provisional",
    timeframe: "Government Document Processing Initiative",
    role: "OCR & Document AI Developer",
    coverImage: "/images/projects/gdp-assistant-color.jpg",
    coverAlt: "Overhead document scanner digitizing municipal paper archive stacks",
    summary:
      "Designed an OCR and Document AI system to extract structured fields from scanned government records for downstream administrative analytics.",
    problemStatement:
      "Physical and scanned government office records trap valuable operational data inside unstructured images, preventing automated indexing and downstream analytics.",
    requirements: [
      "Reliable text extraction across scanned government record layouts.",
      "Schema-mapped output suitable for downstream analytics pipelines.",
      "Clear error handling for noisy scans and varied document templates.",
    ],
    solution:
      "Built a Document AI extraction workflow transforming raw scanned records into structured, queryable datasets.",
    architecture: [
      {
        layer: "Document Ingestion & OCR",
        detail: "Scanned image preprocessing and OCR extraction.",
      },
      {
        layer: "Structuring & Export",
        detail: "Field normalization for downstream government analytics.",
      },
    ],
    techStack: ["OCR", "Document AI", "Python", "FastAPI", "SQL"],
    implementation: [
      "Designed OCR extraction and structured parsing stages tailored to government record formats.",
      "Prepared structured export schemas for downstream reporting and analytics.",
    ],
    results: [
      "Delivered structured extraction workflow converting scanned records into analytics-ready data.",
    ],
    limitations: [
      "Provisional overview: institutional documents and repository details remain private.",
    ],
    github: {
      label: "Repository",
      href: null,
      statusNote: "Private government OCR project",
    },
    liveDemo: {
      label: "System Overview",
      href: null,
      statusNote: "Internal workflow tool",
    },
  },
  {
    slug: "axiomiq",
    priority: 6,
    title: "AxiomIQ",
    subtitle: "Product development initiative exploring intelligent analytical workflows",
    category: "Product Development",
    classification: "Product Development",
    featured: false,
    maturity: "provisional",
    timeframe: "Product R&D / Provisional Case Study",
    role: "Product Engineer",
    coverImage: "/images/projects/axiomiq-color.jpg",
    coverAlt: "Anodized aluminum engineering hardware workstation and optical glass prism",
    summary:
      "An experimental product development project investigating how structured reasoning, clean interfaces, and AI tooling can unify analytical decision workflows.",
    problemStatement:
      "Analytical and learning tools often fragment context across disconnected notes, queries, and dashboards instead of guiding clear next actions.",
    requirements: [
      "Cohesive product architecture bridging frontend interactivity and backend persistence.",
      "Modular AI-assisted analysis components with transparent reasoning states.",
      "Scalable foundation ready for iterative feature validation.",
    ],
    solution:
      "Building AxiomIQ as an iterative product workbench combining modern Next.js interfaces with backend APIs and applied AI modules.",
    architecture: [
      {
        layer: "Product Shell",
        detail: "Next.js & TypeScript workspace designed for clarity and low cognitive load.",
      },
      {
        layer: "Intelligence & Data Layer",
        detail: "Structured SQL/Supabase persistence paired with modular AI service endpoints.",
      },
    ],
    techStack: ["Next.js", "TypeScript", "React", "Supabase", "Generative AI"],
    implementation: [
      "Provisional product architecture and core UI system under active iteration.",
      "Focused on validating core user loops before expanding feature scope.",
    ],
    results: [
      "Provisional product foundation established; ongoing validation and feature scoping.",
    ],
    limitations: [
      "Provisional case study: features currently in R&D are not presented as final production metrics.",
    ],
    github: {
      label: "Product Repo",
      href: null,
      statusNote: "Private R&D repository",
    },
    liveDemo: {
      label: "Product Preview",
      href: null,
      statusNote: "Pre-release build",
    },
  },
  {
    slug: "xenoarc",
    priority: 7,
    title: "XenoArc",
    subtitle: "AI Architectural Visualization SaaS (Ongoing)",
    category: "Product Development",
    classification: "GenAI SaaS / Ongoing",
    featured: false,
    maturity: "provisional",
    timeframe: "Ongoing Build",
    role: "AI & Full-Stack Product Engineer",
    coverImage: "/images/projects/xenoarc-color.jpg",
    coverAlt: "Cantilevered brutalist concrete and glass hillside residence visualization",
    metrics: ["ComfyUI + SDXL", "Cloud GPU Orchestration", "Ongoing SaaS"],
    summary:
      "Developing an AI architectural visualization SaaS powered by custom ComfyUI and SDXL diffusion workflows, complete with auth, Cloud GPU job orchestration, FastAPI backend, Next.js frontend, and Firebase.",
    problemStatement:
      "Architectural 3D visualization traditionally requires lengthy render cycles and complex workstation setups; product teams need controlled, photorealistic generative rendering with reliable job orchestration.",
    requirements: [
      "Photorealistic architectural rendering with controllable diffusion workflows.",
      "Asynchronous Cloud GPU job orchestration and status tracking.",
      "User authentication, workspace state, and usage billing integration.",
    ],
    solution:
      "Engineering custom ComfyUI + SDXL pipelines connected to a FastAPI orchestration layer, Next.js frontend, Firebase services, and Cloud GPU workers.",
    architecture: [
      {
        layer: "Diffusion Engine",
        detail: "Custom ComfyUI & SDXL workflows tuned for fast 3D architectural visualization.",
      },
      {
        layer: "Job Orchestration & API",
        detail: "FastAPI backend managing Cloud GPU dispatch, auth, and billing hooks.",
      },
      {
        layer: "Web Application",
        detail: "Next.js + Firebase client interface for render submissions and previews.",
      },
    ],
    techStack: ["ComfyUI", "SDXL", "FastAPI", "Next.js", "Firebase", "Cloud GPU"],
    implementation: [
      "Engineered custom ComfyUI node workflows for generative model control and 3D visualization rendering.",
      "Currently developing full SaaS orchestration covering auth, GPU job scheduling, and billing (ongoing).",
    ],
    results: [
      "Active ongoing build: custom ComfyUI/SDXL workflows and SaaS architecture under development.",
    ],
    limitations: [
      "Ongoing development: production launch, billing go-live, and public benchmarks are not yet finalized.",
    ],
    github: {
      label: "SaaS Repository",
      href: null,
      statusNote: "Private — active development",
    },
    liveDemo: {
      label: "SaaS Preview",
      href: null,
      statusNote: "Pre-launch ongoing build",
    },
  },
  {
    slug: "peacock-intrusion-detection",
    priority: 8,
    title: "Peacock Intrusion Detection",
    subtitle: "Hackathon computer vision prototype for agricultural perimeter awareness",
    category: "AI Engineering",
    classification: "Hackathon / AI",
    featured: false,
    maturity: "provisional",
    timeframe: "Hackathon Prototype",
    role: "Computer Vision & ML Developer",
    coverImage: "/images/projects/peacock-intrusion-detection-color.jpg",
    coverAlt: "Wild Indian peacock standing along misty agricultural crop rows",
    summary:
      "A hackathon-built computer vision prototype applying real-time object detection to identify peacock intrusions around agricultural fields and trigger timely deterrence alerts.",
    problemStatement:
      "Crop damage from wildlife intrusions—such as peacocks in farmlands—poses recurring challenges for farmers who need non-harmful, automated early detection.",
    requirements: [
      "Rapid object detection capable of distinguishing target wildlife in outdoor scenes.",
      "Low-latency alert trigger suitable for field-level integration.",
      "Feasible deployment footprint within hackathon time and hardware constraints.",
    ],
    solution:
      "Trained and wired a YOLO-based detection prototype with OpenCV video processing to flag intrusion events in real time.",
    architecture: [
      {
        layer: "Video Ingestion",
        detail: "OpenCV camera stream capture and frame sampling.",
      },
      {
        layer: "Vision Model",
        detail: "YOLOv8 inference identifying peacock presence inside monitored zones.",
      },
      {
        layer: "Alert Output",
        detail: "Event trigger output designed for non-invasive deterrent activation.",
      },
    ],
    techStack: ["Python", "YOLOv8", "PyTorch", "OpenCV", "Deep Learning"],
    implementation: [
      "Built rapid end-to-end detection prototype during hackathon sprint.",
      "Validated inference flow on sample visual inputs and zone-crossing triggers.",
    ],
    results: [
      "Completed working hackathon proof-of-concept demonstrating real-time visual detection.",
    ],
    limitations: [
      "Provisional hackathon prototype; large-scale field durability and multi-weather evaluation remain future work.",
    ],
    github: {
      label: "Prototype Repo",
      href: null,
      statusNote: "Hackathon source link to be added",
    },
    liveDemo: {
      label: "Prototype Overview",
      href: null,
      statusNote: "Recorded / local prototype",
    },
  },
];

export const FEATURED_PROJECTS = PROJECTS.filter((p) => p.featured);
export const COMPACT_PROJECTS = PROJECTS.filter((p) => !p.featured);

export function getProjectBySlug(slug: string): ProjectCaseStudy | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
