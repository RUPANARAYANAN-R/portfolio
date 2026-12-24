"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Layers } from "lucide-react";
import { PROJECTS } from "@/data/projects";
import type { ProjectCategory } from "@/types/chromium";
import { ChapterHeader } from "@/components/narrative/ChapterHeader";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { MetallicButton, MetallicLink } from "@/components/ui/button-metallic";
import { TechStackLogo } from "@/components/ui/TechLogo";
import { GlowCard } from "@/components/ui/spotlight-card";

const CATEGORIES: Array<"All" | ProjectCategory> = [
  "All",
  "AI Engineering",
  "Institutional Technology",
  "Freelance Development",
  "Product Development",
];

export function Chapter04Making() {
  const [selectedCategory, setSelectedCategory] = useState<"All" | ProjectCategory>("All");
  const flagshipProjects = PROJECTS.filter((p) => p.featured);
  const [activeIndex, setActiveIndex] = useState(0);

  const activeProject = flagshipProjects[activeIndex] ?? flagshipProjects[0];

  const filtered =
    selectedCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory);

  const featuredList = filtered.filter((p) => p.featured);
  const compactList = filtered.filter((p) => !p.featured);

  return (
    <section
      id="chapter-04"
      aria-labelledby="chapter-04-label"
      className="border-b border-gunmetal/70 bg-black-glass/62 py-20 md:py-28"
    >
      <div className="chromium-shell">
        <div className="chromium-content">
          <span id="chapter-04-label" className="sr-only">
            04 — Selected Work
          </span>
          <ChapterHeader
            code="04"
            label="Selected Work"
            headline="Systems built to solve real operational problems."
            eyebrow="08 Case Studies"
          />

          {/* Stone House Residence-inspired Interactive Flagship Index */}
          {activeProject && (
            <GlowCard
              customSize
              className="mb-16 grid grid-cols-1 items-center gap-10 rounded-xl border border-platinum/12 bg-obsidian/70 p-6 sm:p-10 lg:grid-cols-12 lg:gap-12"
            >
              {/* Left architectural preview stage */}
              <div className="lg:col-span-7">
                <GlowCard
                  customSize
                  className="relative overflow-hidden rounded-xl border border-platinum/14 bg-black-glass p-6 sm:p-8"
                >
                  <Image
                    key={activeProject.slug}
                    src={activeProject.coverImage}
                    alt={activeProject.coverAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover contrast-105 saturate-150 brightness-100 opacity-95 transition-all duration-700"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(5,6,7,0.48)_0%,rgba(5,6,7,0.12)_35%,rgba(5,6,7,0.48)_72%,rgba(5,6,7,0.84)_100%)]"
                  />

                  <div className="relative z-10 [text-shadow:0_2px_12px_rgba(5,6,7,0.95)]">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-platinum/20 pb-4">
                      <span className="font-mono text-[10px] font-medium tracking-[0.2em] text-platinum uppercase">
                        {String(activeProject.priority).padStart(2, "0")} {"//"}{" "}
                        {activeProject.classification}
                      </span>
                      <span className="rounded border border-platinum/25 bg-obsidian/88 px-2 py-0.5 font-mono text-[10px] tracking-[0.18em] text-platinum/90 uppercase">
                        {activeProject.timeframe}
                      </span>
                    </div>

                    <p className="mt-6 font-serif text-3xl leading-[1.08] font-normal text-platinum sm:text-4xl">
                      {activeProject.title}
                    </p>
                    <p className="mt-2 text-sm font-medium text-platinum/95">
                      {activeProject.subtitle}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-platinum/90">
                      {activeProject.summary}
                    </p>

                    {activeProject.metrics && activeProject.metrics.length > 0 && (
                      <div className="mt-6 flex flex-wrap gap-2 [text-shadow:none]">
                        {activeProject.metrics.map((metric) => (
                          <span
                            key={metric}
                            className="rounded-md border border-platinum/40 bg-obsidian/92 px-3 py-1 font-mono text-[10px] font-medium tracking-[0.14em] text-platinum uppercase"
                          >
                            {metric}
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="mt-6 rounded-lg border border-platinum/25 bg-obsidian/90 p-4 [text-shadow:none]">
                      <div className="mb-2 flex items-center gap-2 font-mono text-[10px] font-medium tracking-[0.2em] text-platinum uppercase">
                        <Layers className="h-3.5 w-3.5 text-silver" aria-hidden="true" />
                        <span>System Architecture</span>
                      </div>
                      <ul className="space-y-1.5 text-xs text-silver">
                        {activeProject.architecture.map((arch) => (
                          <li key={arch.layer}>
                            <span className="font-mono font-medium text-platinum">{arch.layer}:</span>{" "}
                            {arch.detail}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </GlowCard>
              </div>

              {/* Right architectural numbered index (01–04) */}
              <div className="lg:col-span-5">
                <span className="font-mono text-[11px] font-medium tracking-[0.18em] text-platinum/45 uppercase">
                  Flagship Index
                </span>

                <ol className="mt-5 space-y-2">
                  {flagshipProjects.map((proj, idx) => {
                    const isOn = idx === activeIndex;
                    return (
                      <li key={proj.slug}>
                        <button
                          type="button"
                          onClick={() => setActiveIndex(idx)}
                          aria-current={isOn ? "step" : undefined}
                          className={`group flex w-full items-baseline gap-4 text-left transition-all duration-500 ${
                            isOn
                              ? "text-platinum"
                              : "text-platinum/25 hover:text-platinum/65"
                          }`}
                        >
                          <span className="min-w-[2.2em] font-mono text-[11px] tracking-[0.16em]">
                            0{idx + 1}
                          </span>
                          <span
                            className={`font-display text-2xl tracking-[-0.028em] sm:text-3xl ${
                              isOn ? "font-normal" : "font-light"
                            }`}
                          >
                            {proj.title}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ol>

                <p className="mt-6 max-w-sm text-sm leading-relaxed text-titanium">
                  {activeProject.solution}
                </p>

                <MetallicLink
                  href={`/work/${activeProject.slug}`}
                  size="lg"
                  className="mt-8 font-mono text-xs tracking-[0.16em] uppercase"
                >
                  Read case study
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </MetallicLink>
              </div>
            </GlowCard>
          )}

          {/* Category filter bar */}
          <div
            className="mb-10 flex flex-wrap gap-2"
            role="group"
            aria-label="Filter projects by category"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <MetallicButton
                  key={category}
                  size="sm"
                  paused={!active}
                  onClick={() => setSelectedCategory(category)}
                  aria-pressed={active}
                  className={`font-mono text-[11px] tracking-[0.16em] uppercase ${
                    active ? "opacity-100" : "opacity-75 hover:opacity-100"
                  }`}
                >
                  {category}
                </MetallicButton>
              );
            })}
          </div>

          {/* Priority 01–04 Detailed Visual Treatment */}
          {featuredList.length > 0 && (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {featuredList.map((project, idx) => (
                <ScrollReveal key={project.slug} delay={idx * 0.05}>
                  <GlowCard
                    as="article"
                    customSize
                    className="chromium-panel chromium-panel-interactive group relative flex h-full flex-col justify-between overflow-hidden p-6 sm:p-8"
                  >
                    <Image
                      src={project.coverImage}
                      alt={project.coverAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover contrast-105 saturate-150 brightness-100 opacity-94 transition-all duration-700 group-hover:scale-[1.03] group-hover:opacity-100"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(5,6,7,0.48)_0%,rgba(5,6,7,0.12)_35%,rgba(5,6,7,0.48)_72%,rgba(5,6,7,0.84)_100%)]"
                    />

                    <div className="relative z-10 [text-shadow:0_2px_12px_rgba(5,6,7,0.95)]">
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-platinum/20 pb-4">
                        <span className="font-mono text-xs font-medium tracking-[0.22em] text-platinum uppercase">
                          PRIORITY {String(project.priority).padStart(2, "0")} {"//"}{" "}
                          {project.classification}
                        </span>
                        <span className="rounded-md border border-platinum/35 bg-obsidian/92 px-2.5 py-0.5 font-mono text-[10px] font-medium tracking-[0.18em] text-platinum uppercase [text-shadow:none]">
                          {project.category}
                        </span>
                      </div>

                      <h3 className="mt-6 font-display text-2xl font-semibold tracking-tight text-platinum sm:text-3xl">
                        {project.title}
                      </h3>
                      <p className="mt-1.5 text-sm font-medium text-platinum/95">
                        {project.subtitle}
                      </p>

                      {project.metrics && project.metrics.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-2 [text-shadow:none]">
                          {project.metrics.map((metric) => (
                            <span
                              key={metric}
                              className="rounded-md border border-platinum/40 bg-obsidian/92 px-2.5 py-1 font-mono text-[10px] font-medium tracking-[0.14em] text-platinum uppercase"
                            >
                              {metric}
                            </span>
                          ))}
                        </div>
                      )}

                      <p className="mt-4 text-sm leading-relaxed text-platinum/90">
                        {project.summary}
                      </p>

                      {/* Architecture preview strip */}
                      <div className="mt-6 rounded-lg border border-platinum/25 bg-obsidian/90 p-4 [text-shadow:none]">
                        <div className="mb-2 flex items-center gap-2 font-mono text-[10px] font-medium tracking-[0.2em] text-platinum uppercase">
                          <Layers className="h-3.5 w-3.5 text-silver" aria-hidden="true" />
                          <span>Architecture Layers</span>
                        </div>
                        <ul className="space-y-1.5 text-xs text-silver">
                          {project.architecture.map((arch) => (
                            <li key={arch.layer}>
                              <span className="font-mono font-medium text-platinum">{arch.layer}:</span>{" "}
                              {arch.detail}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="relative z-10 mt-6 pt-4">
                      <div className="mb-5 flex flex-wrap gap-1.5">
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="inline-flex items-center gap-1.5 rounded border border-platinum/30 bg-obsidian/92 px-2.5 py-1 font-mono text-[10px] font-medium tracking-[0.15em] text-platinum uppercase"
                          >
                            <TechStackLogo tech={tech} size="xs" />
                            <span>{tech}</span>
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center justify-between border-t border-platinum/20 pt-4">
                        <span className="font-mono text-[10px] font-medium tracking-[0.18em] text-platinum/90 uppercase">
                          {project.role}
                        </span>
                        <Link
                          href={`/work/${project.slug}`}
                          className="inline-flex items-center gap-1.5 font-mono text-xs font-medium tracking-[0.18em] text-platinum uppercase transition-colors group-hover:text-silver"
                        >
                          Open Case Study
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </GlowCard>
                </ScrollReveal>
              ))}
            </div>
          )}

          {/* Priority 05–08 Compact Previews & Provisional Case Studies */}
          {compactList.length > 0 && (
            <div className="mt-10">
              <div className="mb-5 flex items-center justify-between">
                <p className="font-mono text-[11px] tracking-[0.22em] text-titanium uppercase">
                  Additional Systems, R&D & Prototypes (Provisional Descriptions)
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
                {compactList.map((project, idx) => (
                  <ScrollReveal key={project.slug} delay={idx * 0.04}>
                    <GlowCard
                      as="article"
                      customSize
                      className="chromium-panel chromium-panel-interactive group relative flex h-full flex-col justify-between overflow-hidden p-5"
                    >
                      <Image
                        src={project.coverImage}
                        alt={project.coverAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
                        className="object-cover contrast-105 saturate-150 brightness-100 opacity-92 transition-all duration-700 group-hover:scale-[1.04] group-hover:opacity-100"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(5,6,7,0.48)_0%,rgba(5,6,7,0.14)_35%,rgba(5,6,7,0.52)_72%,rgba(5,6,7,0.86)_100%)]"
                      />

                      <div className="relative z-10 [text-shadow:0_2px_10px_rgba(5,6,7,0.95)]">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[10px] font-medium tracking-[0.2em] text-platinum uppercase">
                            {String(project.priority).padStart(2, "0")} {"//"} {project.classification}
                          </span>
                          <span className="rounded border border-platinum/35 bg-obsidian/92 px-1.5 py-0.5 font-mono text-[9px] font-medium tracking-[0.16em] text-platinum uppercase [text-shadow:none]">
                            Provisional
                          </span>
                        </div>

                        <h3 className="mt-4 font-display text-xl font-semibold text-platinum">
                          {project.title}
                        </h3>
                        <p className="mt-2 text-xs leading-relaxed text-platinum/90">
                          {project.summary}
                        </p>
                      </div>

                      <div className="relative z-10 mt-5 border-t border-platinum/20 pt-3">
                        <div className="mb-3 flex flex-wrap gap-1">
                          {project.techStack.slice(0, 3).map((tech) => (
                            <span
                              key={tech}
                              className="inline-flex items-center gap-1.5 rounded border border-platinum/30 bg-obsidian/92 px-2 py-0.5 font-mono text-[9px] font-medium tracking-[0.14em] text-platinum uppercase"
                            >
                              <TechStackLogo tech={tech} size="xs" />
                              <span>{tech}</span>
                            </span>
                          ))}
                        </div>
                        <Link
                          href={`/work/${project.slug}`}
                          className="inline-flex items-center gap-1 font-mono text-[11px] tracking-[0.18em] text-platinum uppercase transition-colors hover:text-silver"
                        >
                          View Overview
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      </div>
                    </GlowCard>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
