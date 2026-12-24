import type { Metadata } from "next";
import { ArrowUpRight, FileText } from "lucide-react";
import { FOUR_DIMENSIONS, MINDSET_PRINCIPLES, SITE_CONFIG } from "@/data/site";
import { EDUCATION_TIMELINE, CERTIFICATIONS, LEARNING_TRACKS } from "@/data/education";
import { ACHIEVEMENTS, LEADERSHIP_TIMELINE } from "@/data/leadership";
import { SKILL_CATEGORIES } from "@/data/skills";
import { SkillIcon } from "@/components/ui/SkillIcon";
import { TechLogo } from "@/components/ui/TechLogo";
import { MetallicLink } from "@/components/ui/button-metallic";
import { GlowCard } from "@/components/ui/spotlight-card";

export const metadata: Metadata = {
  title: "Profile",
  description: `Engineering profile, education, achievements, leadership, and verified technical capabilities of ${SITE_CONFIG.owner}.`,
};

export default function ProfilePage() {
  return (
    <div className="chromium-grid-bg min-h-screen bg-obsidian/52 py-16 md:py-24">
      <div className="chromium-shell">
        <div className="chromium-content space-y-14">
          {/* Header */}
          <GlowCard as="header" customSize className="chromium-panel p-8 sm:p-10">
            <p className="font-mono text-xs tracking-[0.24em] text-titanium uppercase">
              Engineering Dossier · {SITE_CONFIG.brand}
            </p>
            <h1 className="mt-3 font-display text-4xl font-light tracking-[-0.03em] text-platinum uppercase sm:text-6xl">
              {SITE_CONFIG.owner}
            </h1>
            <p className="mt-2 font-mono text-xs tracking-[0.18em] text-silver uppercase">
              {SITE_CONFIG.specialtyLine}
            </p>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-silver sm:text-lg">
              {SITE_CONFIG.roleStatement}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-gunmetal/60 pt-5">
              <span className="font-mono text-xs tracking-[0.18em] text-titanium uppercase">
                {SITE_CONFIG.location}
              </span>
              <MetallicLink
                href={SITE_CONFIG.resumePath}
                download="RUPANARAYANAN_R_Resume.pdf"
                size="sm"
                className="font-mono text-xs tracking-[0.16em] uppercase"
              >
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                Résumé PDF
              </MetallicLink>
              <MetallicLink
                href="/contact"
                size="sm"
                paused
                className="font-mono text-xs tracking-[0.16em] uppercase"
              >
                Connect Directly
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </MetallicLink>
            </div>
          </GlowCard>

          {/* Four Dimensions */}
          <section aria-labelledby="profile-dimensions">
            <h2
              id="profile-dimensions"
              className="mb-6 font-mono text-xs tracking-[0.24em] text-titanium uppercase"
            >
              01 {"//"} Four Dimensions
            </h2>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
              {FOUR_DIMENSIONS.map((dim) => (
                <GlowCard key={dim.index} as="article" customSize className="chromium-panel p-6">
                  <div className="flex items-center justify-between">
                    <SkillIcon icon={dim.icon} />
                    <span className="font-mono text-xs text-titanium">
                      {dim.index}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-semibold text-platinum uppercase">
                    {dim.title}
                  </h3>
                  <p className="mt-1 font-mono text-[11px] text-silver uppercase">
                    {dim.focus}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-titanium">
                    {dim.description}
                  </p>
                </GlowCard>
              ))}
            </div>
          </section>

          {/* Education & Mindset */}
          <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <GlowCard customSize className="chromium-panel p-6 sm:p-8 lg:col-span-7">
              <h2 className="font-mono text-xs tracking-[0.24em] text-titanium uppercase">
                02 {"//"} Academic Origin
              </h2>
              <div className="mt-6 space-y-6">
                {EDUCATION_TIMELINE.map((edu) => (
                  <article
                    key={edu.id}
                    className="border-l border-gunmetal pl-5"
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[11px] tracking-[0.18em] text-silver uppercase">
                        {edu.period}
                      </span>
                      {edu.credentialBadge && (
                        <span className="border border-gunmetal bg-obsidian px-2 py-0.5 font-mono text-[10px] text-platinum uppercase">
                          {edu.credentialBadge}
                        </span>
                      )}
                    </div>
                    <h3 className="mt-1.5 font-display text-xl font-semibold text-platinum">
                      {edu.institution}
                    </h3>
                    <p className="font-mono text-xs text-titanium uppercase">
                      {edu.degree} — {edu.location}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-silver/90">
                      {edu.summary}
                    </p>
                  </article>
                ))}
              </div>
            </GlowCard>

            <GlowCard customSize className="chromium-panel p-6 sm:p-8 lg:col-span-5">
              <h2 className="font-mono text-xs tracking-[0.24em] text-titanium uppercase">
                03 {"//"} Engineering Loop
              </h2>
              <div className="mt-6 space-y-4">
                {MINDSET_PRINCIPLES.map((m) => (
                  <div
                    key={m.number}
                    className="border border-gunmetal/70 bg-obsidian/70 p-4"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <SkillIcon icon={m.icon} />
                        <span className="font-display text-lg font-bold text-platinum uppercase">
                          {m.number} {"//"} {m.title}
                        </span>
                      </div>
                      <span className="font-mono text-[10px] text-silver uppercase">
                        {m.summary}
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-titanium">
                      {m.practice}
                    </p>
                  </div>
                ))}
              </div>
            </GlowCard>
          </section>

          {/* Achievements & Leadership */}
          <section aria-labelledby="profile-leadership" className="space-y-6">
            <h2
              id="profile-leadership"
              className="font-mono text-xs tracking-[0.24em] text-titanium uppercase"
            >
              04 {"//"} Achievements &amp; Leadership
            </h2>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {ACHIEVEMENTS.map((ach) => (
                <GlowCard key={ach.id} as="article" customSize className="chromium-panel p-5">
                  <div className="flex items-center justify-between">
                    <SkillIcon icon={ach.icon} />
                    <span className="font-mono text-[10px] text-silver uppercase">
                      {ach.period}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-lg font-semibold text-platinum">
                    {ach.title}
                  </h3>
                  <p className="font-mono text-[10px] text-silver uppercase">
                    {ach.issuer}
                  </p>
                  <p className="mt-2.5 text-xs leading-relaxed text-titanium">
                    {ach.detail}
                  </p>
                </GlowCard>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {LEADERSHIP_TIMELINE.map((item) => (
                <GlowCard key={item.id} as="article" customSize className="chromium-panel p-5">
                  <div className="flex items-center justify-between gap-2">
                    <SkillIcon icon={item.icon} />
                    <span className="font-mono text-[10px] tracking-[0.18em] text-titanium uppercase">
                      {item.period} {"//"} {item.category}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-lg font-semibold text-platinum">
                    {item.organization}
                  </h3>
                  <p className="font-mono text-xs text-silver uppercase">
                    {item.role}
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-titanium">
                    {item.summary}
                  </p>
                </GlowCard>
              ))}
            </div>
          </section>

          {/* Evidence-Backed Capabilities & Current Focus */}
          <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <GlowCard customSize className="chromium-panel p-6 sm:p-8 lg:col-span-7">
              <h2 className="font-mono text-xs tracking-[0.24em] text-titanium uppercase">
                05 {"//"} Evidence-Backed Toolbox
              </h2>
              <div className="mt-6 space-y-6">
                {SKILL_CATEGORIES.map((cat) => (
                  <div
                    key={cat.id}
                    className="border-b border-gunmetal/60 pb-5 last:border-b-0"
                  >
                    <div className="flex items-center gap-2.5">
                      <SkillIcon icon={cat.icon} />
                      <h3 className="font-display text-base font-semibold text-platinum uppercase">
                        {cat.title}
                      </h3>
                    </div>
                    <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {cat.skills.map((skill) => (
                        <div
                          key={skill.name}
                          className="flex items-center gap-2.5 border border-gunmetal/80 bg-obsidian/80 px-3 py-2"
                        >
                          <TechLogo logo={skill.logo} name={skill.name} size="sm" />
                          <div className="min-w-0">
                            <p className="truncate font-mono text-[11px] text-platinum">
                              {skill.name}
                            </p>
                            <p className="truncate font-mono text-[9px] text-titanium uppercase">
                              {skill.tag}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </GlowCard>

            <GlowCard customSize className="chromium-panel p-6 sm:p-8 lg:col-span-5">
              <h2 className="font-mono text-xs tracking-[0.24em] text-titanium uppercase">
                06 {"//"} Certifications ({CERTIFICATIONS.length}) &amp; Active Tracks
              </h2>
              <div className="mt-6 max-h-[760px] space-y-4 overflow-y-auto pr-1">
                {CERTIFICATIONS.map((cert) => (
                  <div
                    key={cert.id}
                    className="rounded-lg border border-gunmetal/70 bg-obsidian/70 p-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <SkillIcon icon={cert.icon} framed={false} className="h-3.5 w-3.5 text-silver" />
                        <span className="font-mono text-[10px] text-titanium uppercase">
                          {cert.issuer}
                        </span>
                      </div>
                      <span className="rounded border border-gunmetal bg-graphite px-2 py-0.5 font-mono text-[10px] text-platinum uppercase">
                        {cert.date}
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-base font-medium text-platinum">
                      {cert.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-titanium">
                      {cert.detail}
                    </p>
                  </div>
                ))}

                {LEARNING_TRACKS.filter((t) => t.status === "In Progress").map((track) => (
                  <div
                    key={track.id}
                    className="rounded-lg border border-gunmetal/70 bg-obsidian/70 p-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <SkillIcon icon={track.icon} framed={false} className="h-3.5 w-3.5 text-silver" />
                        <span className="font-mono text-[10px] text-titanium uppercase">
                          {track.domain}
                        </span>
                      </div>
                      <span className="rounded border border-gunmetal bg-graphite px-2 py-0.5 font-mono text-[10px] text-silver uppercase">
                        {track.status}
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-base font-medium text-platinum">
                      {track.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-titanium">
                      {track.detail}
                    </p>
                  </div>
                ))}
              </div>
            </GlowCard>
          </section>
        </div>
      </div>
    </div>
  );
}
