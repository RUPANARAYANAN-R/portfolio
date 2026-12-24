import Link from "next/link";
import { SITE_CONFIG } from "@/data/site";

interface ChromiumWordmarkProps {
  size?: "nav" | "hero";
  href?: string;
}

export function ChromiumWordmark({
  size = "nav",
  href = "/",
}: ChromiumWordmarkProps) {
  if (size === "hero") {
    return (
      <div className="inline-flex flex-col gap-1.5">
        <div className="flex items-center gap-3">
          <span className="h-[1px] w-8 bg-silver/60" aria-hidden="true" />
          <span className="font-mono text-[11px] tracking-[0.26em] text-silver uppercase">
            {SITE_CONFIG.brand}
          </span>
        </div>
        <span className="font-display text-lg font-medium tracking-[0.18em] text-platinum uppercase sm:text-xl">
          {SITE_CONFIG.owner}
        </span>
      </div>
    );
  }

  return (
    <Link
      href={href}
      className="group inline-flex flex-col items-start leading-none focus-visible:outline-2 focus-visible:outline-platinum"
      aria-label={`Hi, I am ${SITE_CONFIG.owner} — ${SITE_CONFIG.brand}`}
    >
      <span className="font-display text-xs tracking-[0.06em] text-silver sm:text-[13px]">
        Hi, I am{" "}
        <span className="font-semibold tracking-[0.12em] text-platinum uppercase">
          {SITE_CONFIG.owner}
        </span>
      </span>
      <span className="mt-1 inline-flex items-center rounded border border-gunmetal bg-graphite/80 px-1.5 py-0.5 font-mono text-[9px] tracking-[0.16em] text-silver uppercase transition-colors group-hover:border-silver/60 group-hover:text-platinum">
        {SITE_CONFIG.brand}
      </span>
    </Link>
  );
}
