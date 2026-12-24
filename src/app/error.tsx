"use client";

import { useEffect } from "react";
import Link from "next/link";
import { RotateCcw, ArrowLeft } from "lucide-react";
import { MetallicButton } from "@/components/ui/button-metallic";
import { GlowCard } from "@/components/ui/spotlight-card";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Unhandled route error:", error);
  }, [error]);

  return (
    <section className="chromium-grid-bg flex min-h-[70vh] items-center py-20">
      <div className="chromium-shell">
        <div className="chromium-content flex justify-center">
          <GlowCard
            customSize
            className="chromium-panel w-full max-w-xl p-8 text-center sm:p-12"
          >
            <p className="font-mono text-xs tracking-[0.26em] text-titanium uppercase">
              Runtime Exception
            </p>
            <h1 className="mt-4 font-display text-3xl font-light tracking-[-0.03em] text-platinum sm:text-4xl">
              Something went wrong.
            </h1>
            <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-silver">
              An unexpected error interrupted this view. You can retry loading
              it or return safely to the portfolio overview.
            </p>
            {error.digest && (
              <p className="mt-3 font-mono text-[10px] tracking-[0.18em] text-titanium uppercase">
                Ref: {error.digest}
              </p>
            )}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <MetallicButton
                size="md"
                onClick={reset}
                className="font-mono text-xs tracking-[0.16em] uppercase"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Try Again
              </MetallicButton>
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 rounded-md border border-gunmetal bg-obsidian px-4 py-2 font-mono text-xs tracking-[0.16em] text-silver uppercase transition-colors hover:border-silver hover:text-platinum"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                Portfolio Home
              </Link>
            </div>
          </GlowCard>
        </div>
      </div>
    </section>
  );
}
