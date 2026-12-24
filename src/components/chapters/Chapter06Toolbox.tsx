"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SKILL_CATEGORIES } from "@/data/skills";
import { ChapterHeader } from "@/components/narrative/ChapterHeader";
import { TechLogo } from "@/components/ui/TechLogo";
import { MetallicButton } from "@/components/ui/button-metallic";
import { GlowCard } from "@/components/ui/spotlight-card";
import type { SkillEvidenceItem } from "@/types/chromium";

export function Chapter06Toolbox() {
  const [activeDomainId, setActiveDomainId] = useState<string>("all");
  const [selectedSkill, setSelectedSkill] = useState<SkillEvidenceItem>(
    SKILL_CATEGORIES[0].skills[0]
  );

  const visibleSkills =
    activeDomainId === "all"
      ? SKILL_CATEGORIES.flatMap((c) =>
          c.skills.map((skill) => ({ ...skill, domainTitle: c.title }))
        )
      : (SKILL_CATEGORIES.find((c) => c.id === activeDomainId)?.skills ?? []).map(
          (skill) => ({
            ...skill,
            domainTitle:
              SKILL_CATEGORIES.find((c) => c.id === activeDomainId)?.title ?? "",
          })
        );

  return (
    <section
      id="chapter-06"
      aria-labelledby="chapter-06-label"
      className="border-b border-gunmetal/70 bg-black-glass/62 py-16 md:py-20"
    >
      <div className="chromium-shell">
        <div className="chromium-content">
          <span id="chapter-06-label" className="sr-only">
            06 — Technical Capabilities
          </span>
          <ChapterHeader
            code="06"
            label="Capabilities"
            headline="Core engineering stack verified in builds and prototypes."
          />

          {/* Compact Domain Filter Tabs */}
          <div
            className="mb-6 flex flex-wrap gap-2"
            role="group"
            aria-label="Filter technical capability domains"
          >
            <MetallicButton
              size="sm"
              paused={activeDomainId !== "all"}
              onClick={() => setActiveDomainId("all")}
              aria-pressed={activeDomainId === "all"}
              className={`font-mono text-[11px] tracking-[0.16em] uppercase ${
                activeDomainId === "all" ? "opacity-100" : "opacity-75 hover:opacity-100"
              }`}
            >
              All ({SKILL_CATEGORIES.reduce((acc, c) => acc + c.skills.length, 0)})
            </MetallicButton>

            {SKILL_CATEGORIES.map((category) => {
              const active = activeDomainId === category.id;
              return (
                <MetallicButton
                  key={category.id}
                  size="sm"
                  paused={!active}
                  onClick={() => setActiveDomainId(category.id)}
                  aria-pressed={active}
                  className={`font-mono text-[11px] tracking-[0.16em] uppercase ${
                    active ? "opacity-100" : "opacity-75 hover:opacity-100"
                  }`}
                >
                  {category.title}
                </MetallicButton>
              );
            })}
          </div>

          {/* High-Density Logo Tile Grid */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8">
            {visibleSkills.map((skill) => {
              const isSelected = selectedSkill.name === skill.name;
              return (
                <button
                  key={skill.name}
                  type="button"
                  data-glow=""
                  onClick={() => setSelectedSkill(skill)}
                  aria-pressed={isSelected}
                  className={`group flex flex-col items-center justify-center gap-2.5 overflow-hidden rounded-xl border p-4 text-center transition-all ${
                    isSelected
                      ? "border-platinum/80 bg-graphite shadow-[inset_0_1px_0_rgba(242,243,244,0.16)]"
                      : "border-gunmetal/80 bg-obsidian/85 hover:border-silver/60 hover:bg-graphite/60"
                  }`}
                >
                  <TechLogo logo={skill.logo} name={skill.name} size="lg" />
                  <div className="w-full min-w-0">
                    <p className="truncate font-display text-xs font-semibold text-platinum">
                      {skill.name}
                    </p>
                    <p className="mt-0.5 truncate font-mono text-[9px] tracking-[0.12em] text-titanium uppercase">
                      {skill.tag}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Single-Row Interactive Project Evidence Strip */}
          <GlowCard
            customSize
            className="chromium-panel mt-5 flex flex-col justify-between gap-4 p-4 sm:flex-row sm:items-center sm:px-6"
          >
            <div className="flex items-center gap-3.5">
              <TechLogo
                logo={selectedSkill.logo}
                name={selectedSkill.name}
                size="sm"
              />
              <div>
                <p className="font-mono text-[11px] tracking-[0.16em] text-platinum uppercase">
                  {selectedSkill.name} {"//"} {selectedSkill.tag}
                </p>
                <p className="text-xs text-silver">
                  {selectedSkill.applicationContext}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {selectedSkill.evidenceProjects.map((projectName, pIdx) => {
                const slug = selectedSkill.evidenceSlugs[pIdx];
                if (slug) {
                  return (
                    <Link
                      key={projectName}
                      href={`/work/${slug}`}
                      className="inline-flex items-center gap-1 border border-gunmetal bg-obsidian px-2.5 py-1 font-mono text-[10px] tracking-[0.12em] text-platinum transition-colors hover:border-silver"
                    >
                      {projectName}
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </Link>
                  );
                }
                return (
                  <span
                    key={projectName}
                    className="border border-gunmetal/70 bg-obsidian/70 px-2.5 py-1 font-mono text-[10px] tracking-[0.12em] text-titanium"
                  >
                    {projectName}
                  </span>
                );
              })}
            </div>
          </GlowCard>
        </div>
      </div>
    </section>
  );
}
