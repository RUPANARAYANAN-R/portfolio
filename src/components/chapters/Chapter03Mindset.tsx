import { MINDSET_PRINCIPLES } from "@/data/site";
import { ChapterHeader } from "@/components/narrative/ChapterHeader";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { SkillIcon } from "@/components/ui/SkillIcon";
import { GlowCard } from "@/components/ui/spotlight-card";

export function Chapter03Mindset() {
  return (
    <section
      id="chapter-03"
      aria-labelledby="chapter-03-label"
      className="border-b border-gunmetal/70 bg-obsidian/58 py-20 md:py-28"
    >
      <div className="chromium-shell">
        <div className="chromium-content">
          <span id="chapter-03-label" className="sr-only">
            03 — Engineering Methodology
          </span>
          <ChapterHeader
            code="03"
            label="Methodology"
            headline="Curiosity starts the inquiry. Execution ships the system."
          />

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
            {MINDSET_PRINCIPLES.map((principle, idx) => (
              <ScrollReveal key={principle.number} delay={idx * 0.06}>
                <GlowCard
                  as="article"
                  customSize
                  className="chromium-panel chromium-panel-interactive flex h-full flex-col justify-between p-6"
                >
                  <div>
                    <div className="flex items-center justify-between border-b border-gunmetal/60 pb-4">
                      <SkillIcon icon={principle.icon} />
                      <span className="font-mono text-xs tracking-[0.24em] text-titanium">
                        STEP {principle.number}
                      </span>
                    </div>

                    <h3 className="mt-6 font-display text-3xl font-bold tracking-tight text-platinum uppercase">
                      {principle.title}
                    </h3>
                    <p className="mt-2 font-mono text-xs tracking-[0.14em] text-silver uppercase">
                      {principle.summary}
                    </p>
                  </div>

                  <p className="mt-6 text-sm leading-relaxed text-titanium">
                    {principle.practice}
                  </p>
                </GlowCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
