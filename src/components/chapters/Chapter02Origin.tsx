import { GraduationCap } from "lucide-react";
import { EDUCATION_TIMELINE } from "@/data/education";
import { SITE_CONFIG } from "@/data/site";
import { ChapterHeader } from "@/components/narrative/ChapterHeader";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { GlowCard } from "@/components/ui/spotlight-card";

export function Chapter02Origin() {
  return (
    <section
      id="chapter-02"
      aria-labelledby="chapter-02-label"
      className="border-b border-gunmetal/70 bg-black-glass/62 py-20 md:py-28"
    >
      <div className="chromium-shell">
        <div className="chromium-content">
          <span id="chapter-02-label" className="sr-only">
            02 — Education &amp; Academic Foundation
          </span>
          <ChapterHeader
            code="02"
            label="Education"
            headline="Academic foundation in Computer Science & Engineering."
          />

          <div className="relative border-l border-gunmetal pl-6 sm:pl-10">
            <div className="space-y-8">
              {EDUCATION_TIMELINE.map((item, idx) => (
                <ScrollReveal key={item.id} delay={idx * 0.08}>
                  <div className="relative">
                    <span
                      className="absolute top-8 -left-[31px] z-20 h-3 w-3 border border-platinum bg-obsidian sm:-left-[47px]"
                      aria-hidden="true"
                    />
                    <GlowCard
                      as="article"
                      customSize
                      className="chromium-panel relative p-6 sm:p-8"
                    >

                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="inline-flex h-8 w-8 items-center justify-center border border-gunmetal bg-graphite text-silver">
                          <GraduationCap className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span className="border border-gunmetal bg-graphite px-2.5 py-1 font-mono text-[11px] tracking-[0.2em] text-silver uppercase">
                          {item.period}
                        </span>
                        {item.credentialBadge && (
                          <span className="border border-silver/40 bg-obsidian px-2.5 py-1 font-mono text-[11px] tracking-[0.16em] text-platinum uppercase">
                            {item.credentialBadge}
                          </span>
                        )}
                      </div>
                      <span className="font-mono text-[11px] tracking-[0.2em] text-titanium uppercase">
                        {item.location}
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-2xl font-semibold text-platinum sm:text-3xl">
                      {item.institution}
                    </h3>
                    <p className="mt-1 font-mono text-xs tracking-[0.16em] text-silver uppercase">
                      {item.degree}
                    </p>

                    <p className="mt-4 max-w-3xl text-sm leading-relaxed text-silver/90 sm:text-base">
                      {item.summary}
                    </p>

                    <ul className="mt-6 grid grid-cols-1 gap-3 border-t border-gunmetal/60 pt-5 md:grid-cols-3">
                      {item.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="text-xs leading-relaxed text-titanium"
                        >
                          <span className="mr-2 font-mono text-silver">{"//"}</span>
                          {highlight}
                        </li>
                      ))}
                    </ul>
                    </GlowCard>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>

          <ScrollReveal delay={0.1}>
            <GlowCard
              customSize
              className="mt-8 flex flex-wrap items-center justify-between gap-4 border border-gunmetal/70 bg-obsidian/70 px-6 py-4"
            >
              <span className="font-mono text-[11px] tracking-[0.2em] text-titanium uppercase">
                Spoken & Working Languages
              </span>
              <div className="flex flex-wrap gap-2">
                {SITE_CONFIG.languages.map((lang) => (
                  <span
                    key={lang}
                    className="border border-gunmetal bg-graphite/70 px-3 py-1 font-mono text-[11px] text-silver"
                  >
                    {lang}
                  </span>
                ))}
              </div>
            </GlowCard>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
