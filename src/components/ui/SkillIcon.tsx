import {
  Activity,
  Award,
  Braces,
  BrainCircuit,
  Cloud,
  Code2,
  Compass,
  Container,
  Cpu,
  Database,
  Eye,
  Flame,
  GitBranch,
  Layers,
  ScanText,
  Server,
  ShieldCheck,
  Sparkles,
  Terminal,
  Users,
  Workflow,
  Wrench,
  Zap,
} from "lucide-react";
import type { IconKey } from "@/types/chromium";

interface SkillIconProps {
  icon: IconKey;
  className?: string;
  framed?: boolean;
}

const ICON_MAP: Record<IconKey, React.ComponentType<{ className?: string }>> = {
  brain: BrainCircuit,
  eye: Eye,
  cpu: Cpu,
  scan: ScanText,
  sparkles: Sparkles,
  terminal: Terminal,
  code: Code2,
  braces: Braces,
  database: Database,
  server: Server,
  cloud: Cloud,
  container: Container,
  git: GitBranch,
  zap: Zap,
  layers: Layers,
  workflow: Workflow,
  flame: Flame,
  shield: ShieldCheck,
  award: Award,
  users: Users,
  compass: Compass,
  wrench: Wrench,
  activity: Activity,
};

export function SkillIcon({
  icon,
  className = "h-4 w-4",
  framed = true,
}: SkillIconProps) {
  const IconComponent = ICON_MAP[icon] ?? Cpu;

  if (!framed) {
    return <IconComponent className={className} aria-hidden="true" />;
  }

  return (
    <span
      className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-gunmetal bg-graphite/90 text-platinum shadow-[inset_0_1px_0_rgba(242,243,244,0.08)]"
      aria-hidden="true"
    >
      <IconComponent className={className} />
    </span>
  );
}
