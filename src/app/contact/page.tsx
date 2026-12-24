import type { Metadata } from "next";
import { ArrowUpRight, FileText, Mail, MapPin, Phone } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { ContactFormClient } from "@/components/contact/ContactFormClient";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { MetallicLink } from "@/components/ui/button-metallic";
import { GlowCard } from "@/components/ui/spotlight-card";

export const metadata: Metadata = {
  title: "Contact",
  description: `Connect with ${SITE_CONFIG.owner} for AI engineering, computer vision, and full-stack software opportunities.`,
};

export default function ContactPage() {
  return (
    <div className="chromium-grid-bg min-h-screen bg-obsidian/52 py-16 md:py-24">
      <div className="chromium-shell">
        <div className="chromium-content">
          <header className="mb-12">
            <p className="font-mono text-xs tracking-[0.24em] text-titanium uppercase">
              08 · Direct Contact
            </p>
            <h1 className="mt-3 font-display text-4xl font-light tracking-[-0.03em] text-platinum sm:text-6xl">
              Start a conversation.
            </h1>
            <p className="mt-4 max-w-2xl text-base text-silver">
              Reach out for AI/ML engineering roles, computer vision &amp; OCR
              R&amp;D, full-stack product builds, or technical collaboration.
            </p>
          </header>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <ContactFormClient />
            </div>

            <aside id="channels" className="space-y-6 lg:col-span-5">
              <GlowCard customSize className="chromium-panel p-6 sm:p-8">
                <p className="font-mono text-[11px] tracking-[0.22em] text-titanium uppercase">
                  Verified Channels
                </p>

                <div className="mt-5 space-y-3">
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="flex items-center justify-between border border-gunmetal bg-obsidian/80 p-4 transition-colors hover:border-silver"
                  >
                    <span className="flex items-center gap-3 text-sm text-platinum">
                      <Mail className="h-4 w-4 text-silver" aria-hidden="true" />
                      {SITE_CONFIG.email}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-titanium" aria-hidden="true" />
                  </a>

                  <a
                    href={`tel:${SITE_CONFIG.phone.replace(/\s+/g, "")}`}
                    className="flex items-center justify-between border border-gunmetal bg-obsidian/80 p-4 transition-colors hover:border-silver"
                  >
                    <span className="flex items-center gap-3 text-sm text-platinum">
                      <Phone className="h-4 w-4 text-silver" aria-hidden="true" />
                      {SITE_CONFIG.phone}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-titanium" aria-hidden="true" />
                  </a>

                  <a
                    href={SITE_CONFIG.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between border border-gunmetal bg-obsidian/80 p-4 transition-colors hover:border-silver"
                  >
                    <span className="flex items-center gap-3 text-sm text-platinum">
                      <LinkedInIcon className="h-4 w-4 text-silver" />
                      LinkedIn // Rupanarayanan R.
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-titanium" aria-hidden="true" />
                  </a>

                  <a
                    href={SITE_CONFIG.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between border border-gunmetal bg-obsidian/80 p-4 transition-colors hover:border-silver"
                  >
                    <span className="flex items-center gap-3 text-sm text-platinum">
                      <GitHubIcon className="h-4 w-4 text-silver" />
                      github.com/{SITE_CONFIG.githubHandle}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-titanium" aria-hidden="true" />
                  </a>

                  <div className="flex items-center justify-between border border-gunmetal bg-obsidian/80 p-4">
                    <span className="flex items-center gap-3 text-sm text-silver">
                      <MapPin className="h-4 w-4 text-titanium" aria-hidden="true" />
                      {SITE_CONFIG.location}
                    </span>
                    <span className="font-mono text-[10px] tracking-[0.16em] text-titanium uppercase">
                      IST (UTC+5:30)
                    </span>
                  </div>
                </div>
              </GlowCard>

              <GlowCard id="resume" customSize className="chromium-panel p-6 sm:p-8">
                <p className="font-mono text-[11px] tracking-[0.22em] text-titanium uppercase">
                  Curriculum Vitae
                </p>
                <h2 className="mt-2 font-display text-xl font-semibold text-platinum">
                  Résumé Document (PDF)
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-titanium">
                  Download the latest PDF résumé covering AI/ML engineering,
                  computer vision benchmarks, air-gapped OCR/LLM architecture,
                  and academic credentials.
                </p>
                <MetallicLink
                  href={SITE_CONFIG.resumePath}
                  download="RUPANARAYANAN_R_Resume.pdf"
                  size="md"
                  className="mt-5 font-mono text-xs tracking-[0.18em] uppercase"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  Download Resume PDF
                </MetallicLink>
              </GlowCard>
            </aside>
          </div>
        </div>
      </div>
    </div>
  );
}
