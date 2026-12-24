import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  AlertTriangle,
  Layers,
} from "lucide-react";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import { TechStackLogo } from "@/components/ui/TechLogo";
import { GlowCard } from "@/components/ui/spotlight-card";
import { PROJECTS, getProjectBySlug } from "@/data/projects";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: "Case Study Not Found" };
  }
  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const currentIdx = PROJECTS.findIndex((p) => p.slug === project.slug);
  const prevProject = currentIdx > 0 ? PROJECTS[currentIdx - 1] : null;
  const nextProject =
    currentIdx < PROJECTS.length - 1 ? PROJECTS[currentIdx + 1] : null;

  return (
    <div className="chromium-grid-bg min-h-screen bg-obsidian/58 py-14 md:py-20">
      <div className="chromium-shell">
        <div className="chromium-content">
          {/* Breadcrumb */}
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/#chapter-04"
              className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-silver uppercase transition-colors hover:text-platinum"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to Selected Work
            </Link>

            <div className="flex items-center gap-2">
              <span className="border border-gunmetal bg-graphite px-2.5 py-1 font-mono text-[10px] tracking-[0.2em] text-silver uppercase">
                PRIORITY {String(project.priority).padStart(2, "0")}
              </span>
              {project.maturity === "provisional" && (
                <span className="border border-silver/40 bg-black-glass px-2.5 py-1 font-mono text-[10px] tracking-[0.2em] text-platinum uppercase">
                  Provisional Case Study
                </span>
              )}
            </div>
          </div>

          {/* Hero header */}
          <GlowCard as="header" customSize className="chromium-panel relative overflow-hidden p-6 sm:p-10">
            <Image
              src={project.coverImage}
              alt={project.coverAlt}
              fill
              preload
              sizes="(max-width: 1240px) 100vw, 1240px"
              className="object-cover contrast-105 saturate-150 brightness-100 opacity-92"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(5,6,7,0.48)_0%,rgba(5,6,7,0.14)_36%,rgba(5,6,7,0.52)_74%,rgba(5,6,7,0.86)_100%)]"
            />

            <div className="relative z-10 [text-shadow:0_2px_12px_rgba(5,6,7,0.95)]">
              <div className="flex flex-wrap items-center gap-3 font-mono text-xs font-medium tracking-[0.2em] text-platinum uppercase">
                <span>{project.category}</span>
                <span>{"//"}</span>
                <span>{project.classification}</span>
                <span>{"//"}</span>
                <span>{project.timeframe}</span>
              </div>

              <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-platinum sm:text-5xl lg:text-6xl">
                {project.title}
              </h1>
              <p className="mt-3 max-w-3xl text-lg font-medium text-platinum/95">
                {project.subtitle}
              </p>
              {project.metrics && project.metrics.length > 0 && (
                <div className="mt-5 flex flex-wrap gap-2 [text-shadow:none]">
                  {project.metrics.map((metric) => (
                    <span
                      key={metric}
                      className="border border-platinum/40 bg-obsidian/92 px-3 py-1 font-mono text-[11px] font-medium tracking-[0.16em] text-platinum uppercase"
                    >
                      {metric}
                    </span>
                  ))}
                </div>
              )}
              <p className="mt-5 max-w-3xl text-sm leading-relaxed text-platinum/90 sm:text-base">
                {project.summary}
              </p>

              {/* Links & Metadata strip */}
              <div className="mt-8 grid grid-cols-1 gap-4 border-t border-platinum/20 pt-6 md:grid-cols-3">
                <div>
                  <p className="font-mono text-[10px] font-medium tracking-[0.2em] text-silver uppercase">
                    Role
                  </p>
                  <p className="mt-1 text-sm font-medium text-platinum">
                    {project.role}
                  </p>
                </div>

                <div>
                  <p className="font-mono text-[10px] font-medium tracking-[0.2em] text-silver uppercase">
                    GitHub
                  </p>
                  {project.github.href ? (
                    <a
                      href={project.github.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex items-center gap-1.5 text-sm text-platinum hover:text-silver"
                    >
                      <GitHubIcon className="h-4 w-4" />
                      {project.github.label}
                    </a>
                  ) : (
                    <p className="mt-1 text-xs font-medium text-platinum/95">
                      {project.github.label} —{" "}
                      <span className="text-silver">
                        {project.github.statusNote}
                      </span>
                    </p>
                  )}
                </div>

                <div>
                  <p className="font-mono text-[10px] font-medium tracking-[0.2em] text-silver uppercase">
                    Live Demo
                  </p>
                  {project.liveDemo.href ? (
                    <a
                      href={project.liveDemo.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex items-center gap-1.5 text-sm text-platinum hover:text-silver"
                    >
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      {project.liveDemo.label}
                    </a>
                  ) : (
                    <p className="mt-1 text-xs font-medium text-platinum/95">
                      {project.liveDemo.label} —{" "}
                      <span className="text-silver">
                        {project.liveDemo.statusNote}
                      </span>
                    </p>
                  )}
                </div>
              </div>
            </div>
          </GlowCard>

          {/* Structured Case Study Grid */}
          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Problem Statement */}
            <GlowCard as="section" customSize className="chromium-panel p-6 sm:p-8 lg:col-span-6">
              <p className="font-mono text-[11px] tracking-[0.22em] text-titanium uppercase">
                01 // Problem Statement
              </p>
              <p className="mt-4 text-sm leading-relaxed text-silver sm:text-base">
                {project.problemStatement}
              </p>
            </GlowCard>

            {/* Solution */}
            <GlowCard as="section" customSize className="chromium-panel p-6 sm:p-8 lg:col-span-6">
              <p className="font-mono text-[11px] tracking-[0.22em] text-titanium uppercase">
                02 // Solution
              </p>
              <p className="mt-4 text-sm leading-relaxed text-silver sm:text-base">
                {project.solution}
              </p>
            </GlowCard>

            {/* Requirements */}
            <GlowCard as="section" customSize className="chromium-panel p-6 sm:p-8 lg:col-span-6">
              <p className="font-mono text-[11px] tracking-[0.22em] text-titanium uppercase">
                03 // System Requirements
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-silver">
                {project.requirements.map((req) => (
                  <li key={req} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-silver" aria-hidden="true" />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </GlowCard>

            {/* Architecture */}
            <GlowCard as="section" customSize className="chromium-panel p-6 sm:p-8 lg:col-span-6">
              <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.22em] text-titanium uppercase">
                <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                <span>04 // Architecture</span>
              </div>
              <div className="mt-4 space-y-3">
                {project.architecture.map((arch) => (
                  <div
                    key={arch.layer}
                    className="border border-gunmetal/70 bg-obsidian/80 p-3.5"
                  >
                    <p className="font-mono text-xs tracking-[0.16em] text-platinum uppercase">
                      {arch.layer}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-titanium">
                      {arch.detail}
                    </p>
                  </div>
                ))}
              </div>
            </GlowCard>

            {/* Technology Stack & Implementation */}
            <GlowCard as="section" customSize className="chromium-panel p-6 sm:p-8 lg:col-span-7">
              <p className="font-mono text-[11px] tracking-[0.22em] text-titanium uppercase">
                05 // Implementation Notes
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-silver">
                {project.implementation.map((step) => (
                  <li key={step} className="flex items-start gap-2.5">
                    <span className="font-mono text-titanium">→</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </GlowCard>

            <GlowCard as="section" customSize className="chromium-panel p-6 sm:p-8 lg:col-span-5">
              <p className="font-mono text-[11px] tracking-[0.22em] text-titanium uppercase">
                06 // Technology Stack
              </p>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="inline-flex items-center gap-2 rounded-md border border-gunmetal bg-graphite px-3 py-1.5 font-mono text-xs tracking-[0.16em] text-platinum uppercase"
                  >
                    <TechStackLogo tech={tech} size="sm" />
                    <span>{tech}</span>
                  </span>
                ))}
              </div>
            </GlowCard>

            {/* Results & Limitations */}
            <GlowCard as="section" customSize className="chromium-panel p-6 sm:p-8 lg:col-span-6">
              <p className="font-mono text-[11px] tracking-[0.22em] text-titanium uppercase">
                07 // Results & Outcomes
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-silver">
                {project.results.map((res) => (
                  <li key={res} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-platinum" aria-hidden="true" />
                    <span>{res}</span>
                  </li>
                ))}
              </ul>
            </GlowCard>

            <GlowCard as="section" customSize className="chromium-panel p-6 sm:p-8 lg:col-span-6">
              <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.22em] text-titanium uppercase">
                <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>08 // Limitations & Scope Boundaries</span>
              </div>
              <ul className="mt-4 space-y-2.5 text-sm text-titanium">
                {project.limitations.map((lim) => (
                  <li key={lim} className="flex items-start gap-2.5">
                    <span className="font-mono text-silver">{"//"}</span>
                    <span>{lim}</span>
                  </li>
                ))}
              </ul>
            </GlowCard>
          </div>

          {/* Prev / Next Case Study Navigation */}
          <nav
            aria-label="Case study pagination"
            className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2"
          >
            {prevProject ? (
              <Link
                href={`/work/${prevProject.slug}`}
                className="chromium-panel chromium-panel-interactive flex items-center justify-between p-5"
              >
                <div>
                  <span className="font-mono text-[10px] tracking-[0.2em] text-titanium uppercase">
                    Previous Case Study
                  </span>
                  <p className="mt-1 font-display text-lg font-semibold text-platinum">
                    {prevProject.title}
                  </p>
                </div>
                <ArrowLeft className="h-4 w-4 text-silver" aria-hidden="true" />
              </Link>
            ) : (
              <div />
            )}

            {nextProject && (
              <Link
                href={`/work/${nextProject.slug}`}
                className="chromium-panel chromium-panel-interactive flex items-center justify-between p-5 sm:text-right"
              >
                <div className="sm:order-2">
                  <span className="font-mono text-[10px] tracking-[0.2em] text-titanium uppercase">
                    Next Case Study
                  </span>
                  <p className="mt-1 font-display text-lg font-semibold text-platinum">
                    {nextProject.title}
                  </p>
                </div>
                <ArrowRight className="h-4 w-4 text-silver sm:order-1" aria-hidden="true" />
              </Link>
            )}
          </nav>
        </div>
      </div>
    </div>
  );
}
