import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { MetallicLink } from "@/components/ui/button-metallic";
import { GlowCard } from "@/components/ui/spotlight-card";

export default function NotFound() {
  return (
    <section className="chromium-grid-bg flex min-h-[70vh] items-center py-20">
      <div className="chromium-shell">
        <div className="chromium-content flex justify-center">
          <GlowCard
            customSize
            className="chromium-panel w-full max-w-xl p-8 text-center sm:p-12"
          >
            <p className="font-mono text-xs tracking-[0.26em] text-titanium uppercase">
              Error 404 // Route Not Found
            </p>
            <h1 className="mt-4 font-display text-4xl font-light tracking-[-0.03em] text-platinum sm:text-5xl">
              Page not found.
            </h1>
            <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-silver">
              The route you requested does not exist or may have moved. Head
              back to the portfolio overview or jump directly to selected work.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <MetallicLink
                href="/"
                size="md"
                className="font-mono text-xs tracking-[0.16em] uppercase"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Portfolio Home
              </MetallicLink>
              <Link
                href="/#chapter-04"
                className="inline-flex items-center gap-1.5 rounded-md border border-gunmetal bg-obsidian px-4 py-2 font-mono text-xs tracking-[0.16em] text-silver uppercase transition-colors hover:border-silver hover:text-platinum"
              >
                Selected Work
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </GlowCard>
        </div>
      </div>
    </section>
  );
}
