import {
  siAlibabacloud,
  siIntel,
  siMeta,
  siNvidia,
  siOpencv,
  siTailwindcss,
  siYolo,
} from "simple-icons";
import {
  BrainCircuit,
  Cpu,
  Database,
  FileScan,
  Globe,
  ScanText,
  Sparkles,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import type { LogoKey } from "@/types/chromium";

const FILE_LOGOS = new Set<LogoKey>([
  "c",
  "cplusplus",
  "java",
  "python",
  "typescript",
  "javascript",
  "nextjs",
  "react",
  "nodejs",
  "fastapi",
  "redis",
  "postgresql",
  "supabase",
  "firebase",
  "docker",
  "git",
  "aws",
  "linux",
  "bash",
  "pytorch",
  "huggingface",
]);

const SIMPLE_LOGO_MAP: Partial<
  Record<LogoKey, { path: string; color: string; title: string }>
> = {
  yolo: { path: siYolo.path, color: "#38BDF8", title: siYolo.title },
  alibaba: {
    path: siAlibabacloud.path,
    color: "#FF6A00",
    title: "Qwen / Alibaba Cloud",
  },
  meta: { path: siMeta.path, color: "#60A5FA", title: "Llama / Meta" },
};

interface TechLogoProps {
  logo: LogoKey;
  name: string;
  size?: "sm" | "md" | "lg";
}

export function TechLogo({ logo, name, size = "md" }: TechLogoProps) {
  const boxClass =
    size === "sm"
      ? "h-8 w-8 p-1.5 rounded-lg"
      : size === "lg"
        ? "h-14 w-14 p-2.5 rounded-xl"
        : "h-10 w-10 p-1.5 rounded-lg";
  const imgClass =
    size === "sm"
      ? "h-5 w-5 object-contain"
      : size === "lg"
        ? "h-9 w-9 object-contain drop-shadow-[0_2px_10px_rgba(242,243,244,0.12)]"
        : "h-6 w-6 object-contain";

  const frameStyle =
    "inline-flex shrink-0 items-center justify-center border border-gunmetal/80 bg-[radial-gradient(circle_at_30%_25%,rgba(242,243,244,0.10),rgba(23,26,29,0.95)_65%)] shadow-[inset_0_1px_0_rgba(242,243,244,0.12)] transition-transform duration-300 group-hover:scale-105";

  if (FILE_LOGOS.has(logo)) {
    return (
      <span className={`${frameStyle} ${boxClass}`} aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`/logos/${logo}.svg`}
          alt={`${name} logo`}
          className={imgClass}
          loading="lazy"
        />
      </span>
    );
  }

  const simple = SIMPLE_LOGO_MAP[logo];
  if (!simple) return null;

  return (
    <span className={`${frameStyle} ${boxClass}`} aria-hidden="true">
      <svg
        viewBox="0 0 24 24"
        className={imgClass}
        fill={simple.color}
        role="img"
        aria-label={simple.title}
      >
        <path d={simple.path} />
      </svg>
    </span>
  );
}

const STACK_FILE_MAP: Record<string, LogoKey> = {
  python: "python",
  pytorch: "pytorch",
  fastapi: "fastapi",
  postgresql: "postgresql",
  redis: "redis",
  docker: "docker",
  "next.js": "nextjs",
  nextjs: "nextjs",
  react: "react",
  typescript: "typescript",
  javascript: "javascript",
  "node.js": "nodejs",
  nodejs: "nodejs",
  supabase: "supabase",
  firebase: "firebase",
  aws: "aws",
  linux: "linux",
  bash: "bash",
  git: "git",
  c: "c",
  "c++": "cplusplus",
  java: "java",
  "hugging face": "huggingface",
};

const STACK_SIMPLE_MAP: Record<string, { path: string; color: string }> = {
  yolov8: { path: siYolo.path, color: "#38BDF8" },
  "qwen 2.5 7b": { path: siAlibabacloud.path, color: "#FF6A00" },
  opencv: { path: siOpencv.path, color: "#8B75FF" },
  openvino: { path: siIntel.path, color: "#38BDF8" },
  "tailwind css": { path: siTailwindcss.path, color: "#22D3EE" },
  "cloud gpu": { path: siNvidia.path, color: "#76B900" },
};

const STACK_ICON_MAP: Record<string, LucideIcon> = {
  "chandra ocr v2": ScanText,
  ocr: ScanText,
  "document ai": FileScan,
  sql: Database,
  "rest apis": Globe,
  "edge deployment": Cpu,
  comfyui: Workflow,
  sdxl: Sparkles,
  "generative ai": Sparkles,
  "deep learning": BrainCircuit,
};

export function TechStackLogo({
  tech,
  size = "sm",
}: {
  tech: string;
  size?: "xs" | "sm";
}) {
  const key = tech.trim().toLowerCase();
  const imgSize = size === "xs" ? "h-3.5 w-3.5" : "h-4 w-4";

  const fileLogo = STACK_FILE_MAP[key];
  if (fileLogo) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={`/logos/${fileLogo}.svg`}
        alt=""
        aria-hidden="true"
        className={`${imgSize} shrink-0 object-contain`}
        loading="lazy"
      />
    );
  }

  const simpleLogo = STACK_SIMPLE_MAP[key];
  if (simpleLogo) {
    return (
      <svg
        viewBox="0 0 24 24"
        className={`${imgSize} shrink-0`}
        fill={simpleLogo.color}
        aria-hidden="true"
      >
        <path d={simpleLogo.path} />
      </svg>
    );
  }

  const FallbackIcon = STACK_ICON_MAP[key] ?? Cpu;
  return (
    <FallbackIcon
      className={`${imgSize} shrink-0 text-silver`}
      aria-hidden="true"
    />
  );
}
