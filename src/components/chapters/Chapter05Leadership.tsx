import Image from "next/image";
import { ACHIEVEMENTS, LEADERSHIP_TIMELINE } from "@/data/leadership";
import { ChapterHeader } from "@/components/narrative/ChapterHeader";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { SkillIcon } from "@/components/ui/SkillIcon";
import { GlowCard } from "@/components/ui/spotlight-card";

export function Chapter05Leadership() {
  return (
    <section
      id="chapter-05"
      aria-labelledby="chapter-05-label"
      className="border-b border-gunmetal/70 bg-obsidian/58 py-20 md:py-28"
    >
      <div className="chromium-shell">
        <div className="chromium-content">
          <span id="chapter-05-label" className="sr-only">
            05 — Leadership &amp; Recognition
          </span>
          <ChapterHeader
            code="05"
            label="Leadership"
            headline="Technical stewardship, symposia, and peer mentorship."
            eyebrow="Achievements & Association"
          />

          {/* Verified Achievements Cards */}
          <div className="mb-12 grid grid-cols-1 gap-4 md:grid-cols-3">
            {ACHIEVEMENTS.map((ach, idx) => (
              <ScrollReveal key={ach.id} delay={idx * 0.05}>
                <GlowCard
                  as="article"
                  customSize
                  className="chromium-panel chromium-panel-interactive group relative flex h-full flex-col justify-between overflow-hidden p-6"
                >
                  <Image
                    src={ach.coverImage}
                    alt={ach.coverAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover object-top contrast-110 saturate-110 brightness-90 opacity-72 transition-all duration-700 group-hover:scale-[1.03] group-hover:opacity-88"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(5,6,7,0.82)_0%,rgba(5,6,7,0.48)_38%,rgba(5,6,7,0.86)_74%,rgba(5,6,7,0.97)_100%)]"
                  />

                  <div className="relative z-10 [text-shadow:0_2px_12px_rgba(5,6,7,0.98)]">
                    <div className="flex items-center justify-between gap-3 [text-shadow:none]">
                      <SkillIcon icon={ach.icon} />
                      <span className="border border-platinum/35 bg-obsidian/92 px-2.5 py-0.5 font-mono text-[10px] font-medium tracking-[0.18em] text-platinum uppercase">
                        {ach.period}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-xl font-semibold text-platinum">
                      {ach.title}
                    </h3>
                    <p className="mt-1 font-mono text-[11px] font-medium tracking-[0.14em] text-platinum/90 uppercase">
                      {ach.issuer}
                    </p>
                  </div>
                  <p className="relative z-10 mt-4 text-xs leading-relaxed text-platinum/90 [text-shadow:0_2px_10px_rgba(5,6,7,0.98)]">
                    {ach.detail}
                  </p>
                </GlowCard>
              </ScrollReveal>
            ))}
          </div>

          {/* Executive Council Showcase — Joint Secretary for the CSE Department */}
          {LEADERSHIP_TIMELINE[0] && (
            <ScrollReveal>
              <GlowCard
                customSize
                className="mb-12 grid grid-cols-1 overflow-hidden rounded-xl border border-platinum/20 bg-black lg:grid-cols-12"
              >
                <div className="relative aspect-[4/3] w-full bg-black lg:col-span-7 lg:aspect-auto lg:min-h-[420px]">
                  <Image
                    src={LEADERSHIP_TIMELINE[0].coverImage}
                    alt={LEADERSHIP_TIMELINE[0].coverAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-contain object-bottom"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black to-transparent"
                  />
                  <div className="absolute top-4 left-4 z-10 rounded-md border border-platinum/30 bg-obsidian/90 px-3 py-1 font-mono text-[10px] font-medium tracking-[0.2em] text-platinum uppercase">
                    CSE Department · TechMatrix Executive Council
                  </div>
                </div>

                <div className="flex flex-col justify-between border-t border-gunmetal/70 bg-black-glass p-6 sm:p-8 lg:col-span-5 lg:border-t-0 lg:border-l">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gunmetal/70 pb-4">
                      <span className="rounded border border-platinum/35 bg-obsidian px-2.5 py-0.5 font-mono text-[10px] font-medium tracking-[0.2em] text-platinum uppercase">
                        Joint Secretary · CSE Dept
                      </span>
                      <span className="font-mono text-[10px] tracking-[0.18em] text-silver uppercase">
                        {LEADERSHIP_TIMELINE[0].period}
                      </span>
                    </div>

                    <h3 className="mt-6 font-display text-2xl font-semibold tracking-tight text-platinum sm:text-3xl">
                      Under the Leadership of Joint Secretary
                    </h3>
                    <p className="mt-1.5 font-mono text-xs tracking-[0.16em] text-silver uppercase">
                      {LEADERSHIP_TIMELINE[0].organization}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-platinum/90">
                      {LEADERSHIP_TIMELINE[0].summary}
                    </p>
                  </div>

                  <ul className="mt-6 space-y-2 rounded-lg border border-platinum/20 bg-obsidian/85 p-4 text-xs text-silver">
                    {LEADERSHIP_TIMELINE[0].contributions.map((item) => (
                      <li key={item}>
                        <span className="mr-2 font-mono text-platinum">→</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </GlowCard>
            </ScrollReveal>
          )}

          {/* Leadership & Event Coordination Timeline */}
          <div className="relative border-l border-gunmetal pl-6 sm:pl-10">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {LEADERSHIP_TIMELINE.map((entry, idx) => (
                <ScrollReveal key={entry.id} delay={idx * 0.05}>
                  <div className="relative h-full">
                    <span
                      className="absolute top-7 -left-[31px] z-20 h-2.5 w-2.5 border border-silver bg-obsidian sm:-left-[47px]"
                      aria-hidden="true"
                    />
                    <GlowCard
                      as="article"
                      customSize
                      className="chromium-panel chromium-panel-interactive group relative flex h-full flex-col justify-between overflow-hidden p-6"
                    >
                      <Image
                        src={entry.coverImage}
                        alt={entry.coverAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover object-top contrast-110 saturate-110 brightness-90 opacity-72 transition-all duration-700 group-hover:scale-[1.03] group-hover:opacity-88"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(5,6,7,0.82)_0%,rgba(5,6,7,0.46)_38%,rgba(5,6,7,0.85)_74%,rgba(5,6,7,0.97)_100%)]"
                      />

                      <div className="relative z-10 [text-shadow:0_2px_12px_rgba(5,6,7,0.98)]">
                        <div className="flex flex-wrap items-center justify-between gap-3 [text-shadow:none]">
                          <div className="flex items-center gap-2.5">
                            <SkillIcon icon={entry.icon} />
                            <span className="border border-platinum/35 bg-obsidian/92 px-2.5 py-0.5 font-mono text-[10px] font-medium tracking-[0.2em] text-platinum uppercase">
                              {entry.period}
                            </span>
                          </div>
                          <span className="rounded border border-platinum/25 bg-obsidian/88 px-2 py-0.5 font-mono text-[10px] font-medium tracking-[0.18em] text-platinum/90 uppercase">
                            {entry.category}
                          </span>
                        </div>

                        <h3 className="mt-4 font-display text-xl font-semibold text-platinum sm:text-2xl">
                          {entry.organization}
                        </h3>
                        <p className="mt-1 font-mono text-xs font-medium tracking-[0.16em] text-platinum/95 uppercase">
                          {entry.role}
                        </p>

                        <p className="mt-3 text-sm leading-relaxed text-platinum/90">
                          {entry.summary}
                        </p>
                      </div>

                      <ul className="relative z-10 mt-5 space-y-1.5 rounded-lg border border-platinum/20 bg-obsidian/86 p-3.5 text-xs text-silver">
                        {entry.contributions.map((item) => (
                          <li key={item}>
                            <span className="mr-2 font-mono text-platinum">→</span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </GlowCard>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
