import { ArrowUpRight, Clock } from "lucide-react";
import { CERTIFICATIONS, LEARNING_TRACKS } from "@/data/education";
import { SITE_CONFIG } from "@/data/site";
import { ChapterHeader } from "@/components/narrative/ChapterHeader";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { TumbleDeckShowcase } from "@/components/ui/tumble-deck-showcase";
import { SkillIcon } from "@/components/ui/SkillIcon";
import { LinkedInIcon } from "@/components/ui/BrandIcons";
import { MetallicLink } from "@/components/ui/button-metallic";
import { GlowCard } from "@/components/ui/spotlight-card";

const CURRENT_FOCUS_AREAS = [
  "AI / ML Engineering",
  "Computer Vision (YOLOv8 / PyTorch)",
  "Vision-Language & Multimodal AI",
  "Large Language Models (NPTEL ELITE)",
  "OCR & Air-Gapped Document AI",
  "AWS Cloud Practitioner (CLF-C02)",
];

export function Chapter07Present() {
  const ongoingTracks = LEARNING_TRACKS.filter((t) => t.status === "In Progress");

  return (
    <section
      id="chapter-07"
      aria-labelledby="chapter-07-label"
      className="border-b border-gunmetal/70 bg-obsidian/58 py-20 md:py-28"
    >
      <div className="chromium-shell">
        <div className="chromium-content">
          <span id="chapter-07-label" className="sr-only">
            07 — Certifications &amp; Active Tracks
          </span>
          <ChapterHeader
            code="07"
            label="Certifications"
            headline="Verified credentials and active certification preparation."
            eyebrow={`${CERTIFICATIONS.length} Verified Certificates`}
          />

          {/* Current focus vectors + LinkedIn credentials link */}
          <ScrollReveal>
            <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-2">
                {CURRENT_FOCUS_AREAS.map((area) => (
                  <span
                    key={area}
                    className="rounded-md border border-gunmetal bg-graphite/70 px-3.5 py-2 font-mono text-xs tracking-[0.16em] text-silver uppercase"
                  >
                    {area}
                  </span>
                ))}
              </div>

              <MetallicLink
                href={SITE_CONFIG.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                size="sm"
                className="font-mono text-[11px] tracking-[0.16em] uppercase"
              >
                <LinkedInIcon className="h-3.5 w-3.5 text-silver" />
                <span>LinkedIn Credentials</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-titanium" aria-hidden="true" />
              </MetallicLink>
            </div>
          </ScrollReveal>

          {/* Interactive 3D Tumble Deck Showcase with all real certificates */}
          <TumbleDeckShowcase items={CERTIFICATIONS} />

          {/* Ongoing Certification Track */}
          <ScrollReveal delay={0.06}>
            <GlowCard customSize className="chromium-panel mt-10 p-6 sm:p-8">
              <div className="flex items-center justify-between border-b border-gunmetal/60 pb-4">
                <h3 className="font-display text-lg font-medium text-platinum uppercase">
                  Ongoing Course &amp; Certification
                </h3>
                <span className="inline-flex items-center gap-1.5 rounded border border-gunmetal bg-obsidian px-2.5 py-0.5 font-mono text-[10px] tracking-[0.16em] text-silver uppercase">
                  <Clock className="h-3 w-3" aria-hidden="true" />
                  In Progress
                </span>
              </div>

              <div className="mt-5 space-y-5">
                {ongoingTracks.map((track) => (
                  <article
                    key={track.id}
                    className="flex items-start gap-4 border-l-2 border-silver/50 pl-4"
                  >
                    <SkillIcon icon={track.icon} />
                    <div>
                      <p className="font-mono text-[10px] tracking-[0.18em] text-titanium uppercase">
                        {track.domain} · Active Study
                      </p>
                      <h4 className="mt-1 font-display text-lg font-medium text-platinum">
                        {track.title}
                      </h4>
                      <p className="mt-1 text-sm leading-relaxed text-silver/85">
                        {track.detail}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </GlowCard>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
