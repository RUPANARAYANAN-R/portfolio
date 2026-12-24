"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FOUR_DIMENSIONS, SITE_CONFIG } from "@/data/site";
import { ChapterHeader } from "@/components/narrative/ChapterHeader";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { SkillIcon } from "@/components/ui/SkillIcon";
import { GlowCard } from "@/components/ui/spotlight-card";
import { WarpCarousel, type WarpCard } from "@/components/ui/warp-carousel";
import {
  ArchitecturePipelineDiagram,
  DimensionVectorGraphic,
} from "@/components/chapters/Chapter01Visuals";

const DISCIPLINE_WARP_CARDS: WarpCard[] = [
  {
    title: "01 · Engineer\nAI & Systems",
    value: "01",
    footer: "PyTorch · YOLOv8 · FastAPI · Docker",
    detail: "slider",
    labels: ["Edge Vision", "Production"],
    numeral: ["#f2f3f4", "#92999f"],
    accent: "#c8cdd1",
    glow: "#64748b",
    mesh: [
      "#0c0e10", "#171a1d", "#1e242b", "#13171c", "#0c0e10", "#182029",
      "#11161d", "#1f2933", "#2b3642", "#1a222b", "#12171d", "#24303d",
      "#1b222a", "#313e4c", "#475569", "#2a3541", "#1d252e", "#364452",
      "#232c36", "#3d4c5c", "#64748b", "#3f4c59", "#252e38", "#475569",
      "#161c24", "#283340", "#4b5b6b", "#313d4a", "#171d24", "#2d3947",
      "#0b0e12", "#151a20", "#222a33", "#181f27", "#0f1318", "#1d252e",
      "#050607", "#0c0e10", "#171a1d", "#101419", "#080a0d", "#14191f",
    ],
  },
  {
    title: "02 · Creator\nDigital Products",
    value: "02",
    footer: "Next.js · React · UI Architecture",
    detail: "cross",
    labels: ["Systems", "UX", "UI"],
    numeral: ["#ffffff", "#c8cdd1"],
    accent: "#e2e8f0",
    glow: "#94a3b8",
    mesh: [
      "#121318", "#1b1d24", "#272936", "#1a1c24", "#101116", "#21232c",
      "#171821", "#2c2f3e", "#3f4254", "#262936", "#16171f", "#303344",
      "#222430", "#43475c", "#646982", "#393d4f", "#222430", "#494e63",
      "#2a2c3a", "#52576e", "#7c829b", "#45495c", "#272936", "#585e75",
      "#191a22", "#313443", "#4e5266", "#2e3140", "#1a1b24", "#353848",
      "#0f1014", "#191a22", "#262834", "#191b23", "#111217", "#1e202a",
      "#060709", "#0d0e12", "#171920", "#101116", "#08090c", "#14151c",
    ],
  },
  {
    title: "03 · Leader\nCSE Association",
    value: "03",
    footer: "Joint Secretary · AURA · Synectics · IC2NC",
    detail: "ring",
    numeral: ["#f2f3f4", "#a8b0b8"],
    accent: "#e5e7eb",
    glow: "#9ca3af",
    mesh: [
      "#0e1111", "#1a1f1e", "#242c2a", "#181d1c", "#0f1211", "#1f2624",
      "#151a19", "#2a3331", "#3b4744", "#242c2a", "#141918", "#2d3835",
      "#1f2624", "#3f4c49", "#5c6e6a", "#37423f", "#1e2523", "#455450",
      "#262f2c", "#4b5955", "#728782", "#414f4b", "#242c29", "#53635f",
      "#161c1a", "#2c3633", "#485753", "#2b3532", "#171c1b", "#313c39",
      "#0d100f", "#171d1b", "#232b29", "#171c1b", "#0e1110", "#1b211f",
      "#050607", "#0c0e0e", "#161a19", "#0f1211", "#070908", "#121615",
    ],
  },
  {
    title: "04 · Innovator\nApplied R&D",
    value: "04",
    footer: "Innovation Day '26 Top Finalist",
    detail: "wave",
    numeral: ["#ffffff", "#d4d4d8"],
    accent: "#f4f4f5",
    glow: "#a1a1aa",
    mesh: [
      "#14110f", "#211d1a", "#2e2824", "#1f1b18", "#13100e", "#28231f",
      "#1b1714", "#342d28", "#483f38", "#2e2722", "#191513", "#38312b",
      "#26201c", "#4c423b", "#6e6157", "#423933", "#251f1b", "#544941",
      "#2e2722", "#594e46", "#87776b", "#4e443d", "#2c2520", "#63574e",
      "#1b1714", "#332c27", "#52473f", "#322b26", "#1c1815", "#38312c",
      "#0f0d0b", "#1a1714", "#27221e", "#191613", "#100e0c", "#1e1a17",
      "#050607", "#0d0b0a", "#171412", "#100e0c", "#080706", "#13110f",
    ],
  },
];

const DISCIPLINE_TAGS: Record<string, string[]> = {
  "01": ["PyTorch", "YOLOv8", "FastAPI", "Docker"],
  "02": ["Next.js", "React", "UI Craft"],
  "03": ["TechMatrix", "AURA", "IC2NC"],
  "04": ["EcoSentinel", "OCR AI", "Top Finalist"],
};

export function Chapter01Introduction() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section
      id="chapter-01"
      aria-labelledby="chapter-01-label"
      className="border-b border-gunmetal/70 bg-obsidian/58 py-20 md:py-28"
    >
      <div className="chromium-shell">
        <div className="chromium-content">
          <span id="chapter-01-label" className="sr-only">
            01 — Disciplines & Engineering Focus
          </span>

          <ChapterHeader
            code="01"
            label="Disciplines"
            headline="Where systems architecture meets collaborative delivery."
            eyebrow="Execution & Leadership"
          />

          {/* Visual Blueprint Left + Interactive WebGL Warp Carousel Right */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <ScrollReveal className="lg:col-span-5">
              <GlowCard
                customSize
                className="chromium-panel flex h-full flex-col justify-between p-5 sm:p-6"
              >
                <div>
                  <div className="mb-4 flex items-center justify-between border-b border-gunmetal/70 pb-3">
                    <span className="font-mono text-[10px] tracking-[0.2em] text-silver uppercase">
                      Architecture → Production
                    </span>
                    <span className="rounded border border-gunmetal bg-obsidian px-2 py-0.5 font-mono text-[9px] tracking-[0.16em] text-titanium uppercase">
                      Visual Map
                    </span>
                  </div>
                  <h3 className="mb-4 font-serif text-2xl leading-[1.12] font-normal text-platinum sm:text-[1.7rem]">
                    Edge models, air-gapped AI, and live launches.
                  </h3>
                  <ArchitecturePipelineDiagram />
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-gunmetal/70 pt-4">
                  <span className="font-mono text-[10px] tracking-[0.18em] text-titanium uppercase">
                    {SITE_CONFIG.location}
                  </span>
                  <Link
                    href="/profile"
                    className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.18em] text-platinum uppercase transition-colors hover:text-silver"
                  >
                    Full Dossier
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </GlowCard>
            </ScrollReveal>

            <ScrollReveal className="lg:col-span-7" delay={0.05}>
              <GlowCard
                customSize
                className="chromium-panel flex h-full flex-col overflow-hidden p-3 sm:p-4"
              >
                <div className="mb-2 flex items-center justify-between px-2 pt-1">
                  <span className="font-mono text-[10px] tracking-[0.2em] text-silver uppercase">
                    Interactive Warp Ring · {String(activeIndex + 1).padStart(2, "0")} / 04
                  </span>
                  <span className="font-mono text-[9px] tracking-[0.16em] text-titanium uppercase">
                    Drag / Arrow Keys
                  </span>
                </div>
                <div className="relative flex-1 overflow-hidden rounded-lg border border-gunmetal/70">
                  <WarpCarousel
                    cards={DISCIPLINE_WARP_CARDS}
                    index={activeIndex}
                    onIndexChange={setActiveIndex}
                    autoplay
                    step={1}
                    interval={4.2}
                    background="#050607"
                    warp={0.95}
                    ariaLabel="Four engineering disciplines warp carousel"
                    style={{ width: "100%", height: "100%", minHeight: 380, aspectRatio: "auto" }}
                  />
                </div>
              </GlowCard>
            </ScrollReveal>
          </div>

          {/* 4 Visual Vector Discipline Cards (click to spin WarpCarousel) */}
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {FOUR_DIMENSIONS.map((dim, idx) => {
              const isSelected = idx === activeIndex;
              const tags = DISCIPLINE_TAGS[dim.index] ?? [];
              return (
                <ScrollReveal key={dim.index} delay={idx * 0.05}>
                  <GlowCard
                    as="article"
                    customSize
                    className={`chromium-panel chromium-panel-interactive h-full overflow-hidden p-4 transition-colors ${
                      isSelected ? "border-platinum/65" : ""
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-pressed={isSelected}
                      className="flex h-full w-full cursor-pointer flex-col justify-between text-left"
                    >
                      <div>
                        <div className="mb-3 flex items-center justify-between">
                          <SkillIcon icon={dim.icon} />
                          <span className="font-mono text-xs tracking-[0.22em] text-silver">
                            {dim.index}
                          </span>
                        </div>

                        <DimensionVectorGraphic index={dim.index} />

                        <h3 className="mt-3.5 font-display text-xl font-medium tracking-tight text-platinum">
                          {dim.title}
                        </h3>
                        <p className="mt-0.5 font-mono text-[10px] tracking-[0.12em] text-silver uppercase">
                          {dim.focus}
                        </p>
                      </div>

                      <div className="mt-4 flex flex-wrap gap-1.5 border-t border-gunmetal/60 pt-3">
                        {tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded border border-gunmetal bg-obsidian/90 px-2 py-0.5 font-mono text-[9px] tracking-[0.12em] text-silver uppercase"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </button>
                  </GlowCard>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
