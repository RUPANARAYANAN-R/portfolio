"use client";

import Link from "next/link";
import { ArrowUp, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { SITE_CONFIG } from "@/data/site";
import { ChromiumWordmark } from "@/components/ui/ChromiumWordmark";
import { MetallicButton } from "@/components/ui/button-metallic";

export function MotionFooter() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative z-10 border-t border-gunmetal/70 bg-black-glass/72">
      <div className="chromium-shell py-14">
        <div className="chromium-content grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-6">
            <ChromiumWordmark size="nav" />
            <p className="mt-5 max-w-md font-display text-sm font-medium tracking-[0.06em] text-silver uppercase">
              {SITE_CONFIG.tagline}
            </p>
            <p className="mt-3 max-w-md text-xs leading-relaxed text-titanium">
              {SITE_CONFIG.roleStatement}
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="font-mono text-[11px] tracking-[0.22em] text-titanium uppercase">
              Sections
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-silver">
              <li>
                <Link href="/" className="transition-colors hover:text-platinum">
                  Portfolio Overview
                </Link>
              </li>
              <li>
                <Link
                  href="/#chapter-04"
                  className="transition-colors hover:text-platinum"
                >
                  Selected Projects
                </Link>
              </li>
              <li>
                <Link
                  href="/#chapter-07"
                  className="transition-colors hover:text-platinum"
                >
                  Certifications
                </Link>
              </li>
              <li>
                <Link
                  href="/profile"
                  className="transition-colors hover:text-platinum"
                >
                  Engineering Profile
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="transition-colors hover:text-platinum"
                >
                  Contact &amp; Résumé
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="font-mono text-[11px] tracking-[0.22em] text-titanium uppercase">
              Direct Channels
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-silver">
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="inline-flex items-center gap-2 transition-colors hover:text-platinum"
                >
                  <Mail className="h-3.5 w-3.5 text-titanium" aria-hidden="true" />
                  <span>{SITE_CONFIG.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-platinum"
                >
                  <GitHubIcon className="h-3.5 w-3.5 text-titanium" />
                  <span>github.com/{SITE_CONFIG.githubHandle}</span>
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-platinum"
                >
                  <LinkedInIcon className="h-3.5 w-3.5 text-titanium" />
                  <span>LinkedIn Profile</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="chromium-content mt-12 flex flex-col items-start justify-between gap-4 border-t border-gunmetal/60 pt-6 sm:flex-row sm:items-center">
          <p className="font-mono text-[11px] tracking-[0.18em] text-titanium uppercase">
            © 2026 {SITE_CONFIG.owner} · {SITE_CONFIG.location}
          </p>
          <MetallicButton
            size="sm"
            onClick={scrollToTop}
            className="font-mono text-[11px] tracking-[0.16em] uppercase"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </MetallicButton>
        </div>
      </div>
    </footer>
  );
}
