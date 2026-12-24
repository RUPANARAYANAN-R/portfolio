import {
  ArrowDown,
  ArrowUpRight,
  BrickWall,
  Cpu,
  FileText,
  Mail,
  MapPin,
  Users,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { ChromiumWordmark } from "@/components/ui/ChromiumWordmark";
import { AnimatedTypography } from "@/components/motion/AnimatedTypography";
import { ChromePortrait3DClient } from "@/components/hero/ChromePortrait3DClient";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { MetallicLink } from "@/components/ui/button-metallic";
import { GlowCard } from "@/components/ui/spotlight-card";

const HERO_FACTS = [
  {
    title: "Education & Role",
    value: "Nandha Engineering College · B.E. CSE",
    Icon: MapPin,
  },
  {
    title: "Association Leadership",
    value: "Joint Secretary, TechMatrix CSE Association",
    Icon: Users,
  },
  {
    title: "Applied AI & Vision",
    value: "Real-time detection & edge inference pipelines",
    Icon: Cpu,
  },
  {
    title: "Private Document Systems",
    value: "Air-gapped OCR & local LLM workflows",
    Icon: BrickWall,
  },
];

export function Chapter00Opening() {
  return (
    <section
      id="chapter-00"
      aria-labelledby="chapter-00-heading"
      className="chromium-grid-bg relative flex min-h-[calc(100vh-4rem)] items-center border-b border-gunmetal/70 py-14 [text-shadow:0_2px_20px_rgba(0,0,0,0.75)] md:py-20"
    >
      <div className="chromium-shell">
        <div className="chromium-content">
          {/* Top identity bar */}
          <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-gunmetal/70 pb-6">
            <ChromiumWordmark size="hero" />
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-md border border-platinum/20 bg-graphite px-3 py-1 font-mono text-[10px] tracking-[0.18em] text-platinum uppercase">
                Joint Secretary · CSE Dept (NEC)
              </span>
              <span className="font-mono text-[10px] tracking-[0.2em] text-titanium uppercase">
                <strong className="font-semibold text-platinum">00</strong> · Overview
              </span>
            </div>
          </div>

          {/* Primary Opening Grid: Personal Info Left + Portrait Right */}
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
            <div className="order-2 lg:order-1 lg:col-span-7">
              <p className="mb-4 font-mono text-[11px] tracking-[0.18em] text-silver uppercase">
                {SITE_CONFIG.specialtyLine}
              </p>

              <div id="chapter-00-heading">
                <AnimatedTypography
                  text="Engineering systems that work."
                  as="h1"
                  triggerOnLoad
                  className="font-display text-4xl leading-[1.02] font-light tracking-[-0.03em] text-platinum sm:text-6xl xl:text-[4.5rem]"
                />
                <p className="mt-1 font-serif text-5xl leading-[0.98] italic font-normal tracking-[-0.015em] text-silver sm:text-7xl xl:text-[5.25rem]">
                  Leading teams that ship.
                </p>
              </div>

              <p className="mt-7 max-w-xl text-base leading-relaxed text-silver sm:text-[17px]">
                {SITE_CONFIG.roleStatement}{" "}
                <strong className="font-medium text-platinum">
                  Serving as Joint Secretary of the TechMatrix CSE Association,
                  connecting technical architecture with student leadership.
                </strong>
              </p>

              {/* Personal Actions & Direct Channels */}
              <div className="mt-9 flex flex-wrap items-center gap-3.5">
                <MetallicLink
                  href="#chapter-04"
                  size="lg"
                  className="font-mono text-xs tracking-[0.16em] uppercase"
                >
                  Explore Selected Work
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </MetallicLink>

                <MetallicLink
                  href="#chapter-01"
                  size="lg"
                  paused
                  className="font-mono text-xs tracking-[0.16em] uppercase"
                >
                  Profile &amp; Disciplines
                  <ArrowDown className="h-4 w-4" aria-hidden="true" />
                </MetallicLink>

                <MetallicLink
                  href={SITE_CONFIG.resumePath}
                  download="RUPANARAYANAN_R_Resume.pdf"
                  size="lg"
                  paused
                  className="font-mono text-xs tracking-[0.16em] uppercase"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  Résumé PDF
                </MetallicLink>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-5 font-mono text-[11px] tracking-[0.16em] text-titanium uppercase">
                <a
                  href={SITE_CONFIG.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-platinum"
                >
                  <LinkedInIcon className="h-3.5 w-3.5" />
                  LinkedIn
                </a>
                <a
                  href={SITE_CONFIG.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-platinum"
                >
                  <GitHubIcon className="h-3.5 w-3.5" />
                  {SITE_CONFIG.githubHandle}
                </a>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="inline-flex items-center gap-2 transition-colors hover:text-platinum"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  Email
                </a>
              </div>
            </div>

            {/* Right Portrait Stage */}
            <div className="order-1 lg:order-2 lg:col-span-5">
              <GlowCard
                customSize
                className="chromium-panel relative mx-auto aspect-square w-full max-w-[460px] overflow-hidden p-2"
              >
                <div
                  className="pointer-events-none absolute top-3.5 left-4 z-20 font-mono text-[10px] tracking-[0.2em] text-titanium uppercase"
                  aria-hidden="true"
                >
                  RUPANARAYANAN R.
                </div>
                <div
                  className="pointer-events-none absolute top-3.5 right-4 z-20 font-mono text-[10px] tracking-[0.2em] text-silver uppercase"
                  aria-hidden="true"
                >
                  ERODE, IN
                </div>

                <ChromePortrait3DClient
                  src="/images/chromium-portrait.jpg"
                  alt="RUPANARAYANAN R. portrait"
                />

                <div className="pointer-events-none absolute bottom-3.5 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-md border border-platinum/15 bg-black-glass/94 px-3.5 py-1.5 font-mono text-[10px] tracking-[0.18em] text-platinum uppercase">
                  AI &amp; SYSTEM ENGINEER · JOINT SECRETARY (CSE)
                </div>
              </GlowCard>
            </div>
          </div>

          {/* Executive Telemetry Strip */}
          <dl className="mt-16 grid grid-cols-1 gap-4 border-t border-gunmetal/70 pt-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {HERO_FACTS.map(({ title, value, Icon }) => (
              <GlowCard
                key={title}
                customSize
                className="chromium-panel chromium-panel-interactive group grid content-start gap-2 p-4"
              >
                <Icon
                  size={20}
                  strokeWidth={1.35}
                  className="mb-1 text-platinum/40 transition-all duration-500 group-hover:-translate-y-0.5 group-hover:text-platinum"
                  aria-hidden="true"
                />
                <dt className="font-mono text-[10px] tracking-[0.2em] text-titanium uppercase transition-colors group-hover:text-silver">
                  {title}
                </dt>
                <dd className="font-display text-[15px] leading-snug font-normal text-silver transition-colors group-hover:font-medium group-hover:text-platinum">
                  {value}
                </dd>
              </GlowCard>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
