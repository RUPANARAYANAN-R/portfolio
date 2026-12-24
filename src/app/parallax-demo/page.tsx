import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ParallaxComponent } from "@/components/ui/parallax-scrolling";

export const metadata: Metadata = {
  title: "Parallax Scrolling Preview",
  description:
    "Standalone integration preview for ParallaxComponent in src/components/ui/parallax-scrolling.tsx.",
  robots: { index: false, follow: false },
};

export default function ParallaxDemoPage() {
  return (
    <div className="w-full">
      <ParallaxComponent
        title="Parallax"
        subtitle="Depth Scroll Experience"
        enableLenis
      >
        <div className="flex max-w-lg flex-col items-center gap-5">
          <p className="font-mono text-xs tracking-[0.22em] text-titanium uppercase">
            Preview Route · Not Indexed
          </p>
          <p className="text-sm leading-relaxed text-silver">
            Scroll back up to inspect the four GSAP ScrollTrigger depth layers
            moving at different speeds with Lenis smoothing. Adapted from the
            Osmo Supply reference by{" "}
            <a
              href="https://www.osmo.supply/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-platinum underline underline-offset-4 transition-colors hover:text-silver"
            >
              Osmo
            </a>
            .
          </p>
          <Link
            href="/"
            className="mt-2 inline-flex items-center gap-2 rounded-md border border-gunmetal bg-graphite px-4 py-2 font-mono text-xs tracking-[0.16em] text-platinum uppercase transition-colors hover:border-silver"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to Portfolio
          </Link>
        </div>
      </ParallaxComponent>
    </div>
  );
}
