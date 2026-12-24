export type ProjectCategory =
  | "AI Engineering"
  | "Institutional Technology"
  | "Freelance Development"
  | "Product Development";

export type CaseStudyMaturity = "detailed" | "provisional";

export type IconKey =
  | "brain"
  | "eye"
  | "cpu"
  | "scan"
  | "sparkles"
  | "terminal"
  | "code"
  | "braces"
  | "database"
  | "server"
  | "cloud"
  | "container"
  | "git"
  | "zap"
  | "layers"
  | "workflow"
  | "flame"
  | "shield"
  | "award"
  | "users"
  | "compass"
  | "wrench"
  | "activity";

export interface ProjectLink {
  label: string;
  href: string | null;
  statusNote?: string;
}

export interface ProjectArchitectureLayer {
  layer: string;
  detail: string;
}

export interface ProjectCaseStudy {
  slug: string;
  priority: number;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  classification: string;
  featured: boolean;
  maturity: CaseStudyMaturity;
  timeframe: string;
  role: string;
  coverImage: string;
  coverAlt: string;
  metrics?: string[];
  summary: string;
  problemStatement: string;
  requirements: string[];
  solution: string;
  architecture: ProjectArchitectureLayer[];
  techStack: string[];
  implementation: string[];
  results: string[];
  limitations: string[];
  github: ProjectLink;
  liveDemo: ProjectLink;
}

export interface DimensionItem {
  index: string;
  title: string;
  focus: string;
  icon: IconKey;
  description: string;
}

export interface MindsetPrinciple {
  number: string;
  title: string;
  summary: string;
  icon: IconKey;
  practice: string;
}

export interface EducationItem {
  id: string;
  period: string;
  institution: string;
  degree: string;
  location: string;
  credentialBadge?: string;
  summary: string;
  highlights: string[];
}

export interface LeadershipItem {
  id: string;
  period: string;
  role: string;
  organization: string;
  category: string;
  icon: IconKey;
  coverImage: string;
  coverAlt: string;
  summary: string;
  contributions: string[];
}

export interface AchievementItem {
  id: string;
  title: string;
  issuer: string;
  period: string;
  icon: IconKey;
  coverImage: string;
  coverAlt: string;
  detail: string;
}

export type LogoKey =
  | "c"
  | "cplusplus"
  | "java"
  | "python"
  | "typescript"
  | "javascript"
  | "nextjs"
  | "react"
  | "nodejs"
  | "fastapi"
  | "redis"
  | "postgresql"
  | "supabase"
  | "firebase"
  | "docker"
  | "git"
  | "aws"
  | "linux"
  | "bash"
  | "pytorch"
  | "huggingface"
  | "yolo"
  | "alibaba"
  | "meta";

export interface SkillEvidenceItem {
  name: string;
  icon: IconKey;
  logo: LogoKey;
  tag: string;
  evidenceProjects: string[];
  evidenceSlugs: string[];
  applicationContext: string;
}

export interface SkillCategory {
  id: string;
  code: string;
  title: string;
  icon: IconKey;
  description: string;
  skills: SkillEvidenceItem[];
}

export interface LearningTrack {
  id: string;
  title: string;
  domain: string;
  status: "Completed" | "In Progress";
  icon: IconKey;
  detail: string;
}

export interface CertificationRecord {
  id: string;
  indexLabel: string;
  title: string;
  issuer: string;
  category: string;
  date: string;
  credentialId?: string;
  verifyUrl?: string;
  image?: string;
  detail: string;
  highlights: string[];
  icon: IconKey;
}

export interface ChapterMeta {
  id: string;
  code: string;
  label: string;
  headline: string;
}
