"use client";

import { useEffect, useState } from "react";
import { CHAPTERS } from "@/data/site";

export function ChapterRail() {
  const [activeId, setActiveId] = useState<string>(CHAPTERS[0].id);

  useEffect(() => {
    const sections = CHAPTERS.map((ch) => document.getElementById(ch.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0 && visible[0].target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -45% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const activeIndex = Math.max(
    0,
    CHAPTERS.findIndex((c) => c.id === activeId)
  );
  const activeChapter = CHAPTERS[activeIndex] ?? CHAPTERS[0];
  const progressPercent = ((activeIndex + 1) / CHAPTERS.length) * 100;

  return (
    <>
      {/* Top hairline section progress indicator */}
      <div
        className="pointer-events-none fixed top-16 right-0 left-0 z-40 h-[2px] bg-gunmetal/40"
        aria-hidden="true"
      >
        <div
          className="h-full bg-gradient-to-r from-titanium via-silver to-platinum transition-[width] duration-300"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Desktop floating section rail */}
      <aside
        aria-label="Portfolio section navigation"
        className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 xl:flex xl:flex-col xl:items-end xl:gap-2"
      >
        <div className="mb-1 rounded-md border border-gunmetal/80 bg-black-glass/94 px-2.5 py-1 font-mono text-[10px] tracking-[0.2em] text-silver uppercase">
          {activeChapter.code} · {activeChapter.label}
        </div>
        <ul className="flex flex-col gap-1.5 rounded-lg border border-gunmetal/60 bg-black-glass/90 p-2">
          {CHAPTERS.map((chapter) => {
            const isCurrent = chapter.id === activeId;
            return (
              <li key={chapter.id}>
                <a
                  href={`#${chapter.id}`}
                  aria-label={`Jump to ${chapter.label}`}
                  className={`group flex items-center justify-end gap-2 px-1.5 py-0.5 font-mono text-[10px] tracking-[0.18em] uppercase transition-colors ${
                    isCurrent
                      ? "text-platinum"
                      : "text-titanium hover:text-silver"
                  }`}
                >
                  <span className="hidden group-hover:inline">{chapter.label}</span>
                  <span>{chapter.code}</span>
                  <span
                    className={`h-1.5 w-3 transition-all ${
                      isCurrent ? "w-5 bg-platinum" : "bg-gunmetal group-hover:bg-titanium"
                    }`}
                  />
                </a>
              </li>
            );
          })}
        </ul>
      </aside>
    </>
  );
}
