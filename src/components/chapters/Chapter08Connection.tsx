import { ArrowUpRight, FileText, Mail, Phone } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { ChapterHeader } from "@/components/narrative/ChapterHeader";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { MetallicLink } from "@/components/ui/button-metallic";
import { GlowCard } from "@/components/ui/spotlight-card";

export function Chapter08Connection() {
  return (
    <section
      id="chapter-08"
      aria-labelledby="chapter-08-label"
      className="chromium-grid-bg bg-black-glass/52 py-24 md:py-32"
    >
      <div className="chromium-shell">
        <div className="chromium-content">
          <span id="chapter-08-label" className="sr-only">
            08 — Direct Contact
          </span>
          <ChapterHeader
            code="08"
            label="Contact"
            headline="Open for AI engineering roles and collaborative systems work."
          />

          <ScrollReveal>
            <GlowCard customSize className="chromium-panel p-8 sm:p-12">
              <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <p className="font-mono text-[11px] tracking-[0.22em] text-titanium uppercase">
                    Open for Opportunities & Engineering Collaboration
                  </p>
                  <h3 className="mt-4 font-display text-2xl font-semibold text-platinum sm:text-3xl">
                    AI / ML Engineering, Computer Vision, Document AI & Full-Stack Systems.
                  </h3>
                  <p className="mt-4 max-w-2xl text-base leading-relaxed text-silver">
                    Whether you are hiring for AI/software engineering roles,
                    building an applied computer vision or air-gapped LLM
                    system, or exploring a collaborative product build, let&apos;s
                    connect directly.
                  </p>

                  <div className="mt-8 flex flex-wrap gap-4">
                    <MetallicLink
                      href="/contact"
                      size="lg"
                      className="font-mono text-xs tracking-[0.18em] uppercase"
                    >
                      Open Contact Console
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </MetallicLink>

                    <MetallicLink
                      href={SITE_CONFIG.resumePath}
                      download="RUPANARAYANAN_R_Resume.pdf"
                      size="lg"
                      paused
                      className="font-mono text-xs tracking-[0.18em] uppercase"
                    >
                      <FileText className="h-4 w-4" aria-hidden="true" />
                      Download Résumé PDF
                    </MetallicLink>
                  </div>
                </div>

                <div className="flex flex-col justify-between gap-3 border-t border-gunmetal/70 pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
                  <a
                    href={SITE_CONFIG.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between border border-gunmetal bg-obsidian/80 px-4 py-3.5 transition-colors hover:border-silver"
                  >
                    <span className="inline-flex items-center gap-3 text-sm text-platinum">
                      <LinkedInIcon className="h-4 w-4 text-silver" />
                      LinkedIn // Rupanarayanan R.
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-titanium" aria-hidden="true" />
                  </a>

                  <a
                    href={SITE_CONFIG.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between border border-gunmetal bg-obsidian/80 px-4 py-3.5 transition-colors hover:border-silver"
                  >
                    <span className="inline-flex items-center gap-3 text-sm text-platinum">
                      <GitHubIcon className="h-4 w-4 text-silver" />
                      GitHub // {SITE_CONFIG.githubHandle}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-titanium" aria-hidden="true" />
                  </a>

                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="flex items-center justify-between border border-gunmetal bg-obsidian/80 px-4 py-3.5 transition-colors hover:border-silver"
                  >
                    <span className="inline-flex items-center gap-3 text-sm text-platinum">
                      <Mail className="h-4 w-4 text-silver" aria-hidden="true" />
                      {SITE_CONFIG.email}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-titanium" aria-hidden="true" />
                  </a>

                  <a
                    href={`tel:${SITE_CONFIG.phone.replace(/\s+/g, "")}`}
                    className="flex items-center justify-between border border-gunmetal bg-obsidian/80 px-4 py-3.5 transition-colors hover:border-silver"
                  >
                    <span className="inline-flex items-center gap-3 text-sm text-platinum">
                      <Phone className="h-4 w-4 text-silver" aria-hidden="true" />
                      {SITE_CONFIG.phone}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-titanium" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </GlowCard>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
