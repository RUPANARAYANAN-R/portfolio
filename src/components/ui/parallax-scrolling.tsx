"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { Compass } from "lucide-react";
import { cn } from "@/lib/utils";

const DEFAULT_BACK_IMAGE =
  "https://cdn.21st.dev/assets/mirror/a4/a43f4eae3459c461345ee676f12d6e1ddca65e8a5279a5af00d475b17ff83aea.webp";
const DEFAULT_MID_IMAGE =
  "https://cdn.21st.dev/assets/mirror/50/50ca6a0d36d2780bfcb469d6db7eaec0be7e0d2961ba69a63d2a1473b040338d.webp";
const DEFAULT_FRONT_IMAGE =
  "https://cdn.21st.dev/assets/mirror/e1/e1c8137b5f971c3b3ec1a0f9e79b9c17018767005f844a10082b890472afecfb.webp";

export interface ParallaxComponentProps {
  /** Hero headline sitting between the midground and foreground layers. */
  title?: string;
  /** Optional eyebrow label rendered above the title. */
  subtitle?: string;
  /** Background depth layer image (moves fastest on scroll: yPercent 70). */
  backImage?: string;
  /** Midground depth layer image (moves yPercent 55). */
  midImage?: string;
  /** Foreground depth layer image (moves slowest: yPercent 10). */
  frontImage?: string;
  /** Enables Lenis smooth scrolling on this standalone page. Keep false when embedded inside another Lenis host or smooth-scroll page. */
  enableLenis?: boolean;
  /** Optional content rendered inside the bottom section after the parallax fade. */
  children?: ReactNode;
  className?: string;
}

export function ParallaxComponent({
  title = "Parallax",
  subtitle,
  backImage = DEFAULT_BACK_IMAGE,
  midImage = DEFAULT_MID_IMAGE,
  frontImage = DEFAULT_FRONT_IMAGE,
  enableLenis = false,
  children,
  className,
}: ParallaxComponentProps) {
  const parallaxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = parallaxRef.current;
    if (!root) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    gsap.registerPlugin(ScrollTrigger);

    // Scope animations strictly to this component so other page ScrollTriggers stay intact.
    const ctx = gsap.context(() => {
      const triggerElement = root.querySelector("[data-parallax-layers]");
      if (!triggerElement) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: triggerElement,
          start: "0% 0%",
          end: "100% 0%",
          scrub: 0,
        },
      });

      const layers = [
        { layer: "1", yPercent: 70 },
        { layer: "2", yPercent: 55 },
        { layer: "3", yPercent: 40 },
        { layer: "4", yPercent: 10 },
      ];

      layers.forEach((layerObj, idx) => {
        const targets = triggerElement.querySelectorAll(
          `[data-parallax-layer="${layerObj.layer}"]`
        );
        if (targets.length === 0) return;
        tl.to(
          targets,
          { yPercent: layerObj.yPercent, ease: "none" },
          idx === 0 ? undefined : "<"
        );
      });
    }, parallaxRef);

    let lenis: Lenis | null = null;
    let onTick: ((time: number) => void) | null = null;

    if (enableLenis) {
      // Temporarily override CSS scroll-behavior: smooth to prevent double-smoothed jitter.
      const htmlEl = document.documentElement;
      const previousScrollBehavior = htmlEl.style.scrollBehavior;
      htmlEl.style.scrollBehavior = "auto";

      lenis = new Lenis();
      lenis.on("scroll", ScrollTrigger.update);
      onTick = (time: number) => {
        lenis?.raf(time * 1000);
      };
      gsap.ticker.add(onTick);
      gsap.ticker.lagSmoothing(0);

      return () => {
        if (onTick) gsap.ticker.remove(onTick);
        lenis?.off("scroll", ScrollTrigger.update);
        lenis?.destroy();
        htmlEl.style.scrollBehavior = previousScrollBehavior;
        ctx.revert();
      };
    }

    return () => {
      ctx.revert();
    };
  }, [enableLenis]);

  return (
    <div
      ref={parallaxRef}
      className={cn(
        "relative w-full overflow-x-clip bg-obsidian text-platinum",
        className
      )}
    >
      <section className="relative flex min-h-[100svh] items-center justify-center overflow-hidden">
        <div className="relative h-[100svh] w-full overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 z-20 h-2 bg-obsidian"
          />

          <div
            data-parallax-layers
            className="relative grid h-full w-full grid-cols-1 grid-rows-1 overflow-hidden"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={backImage}
              loading="eager"
              decoding="async"
              width={1600}
              height={900}
              data-parallax-layer="1"
              alt=""
              aria-hidden="true"
              className="pointer-events-none col-start-1 row-start-1 h-[115%] w-full object-cover object-center will-change-transform grayscale contrast-110 brightness-75"
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={midImage}
              loading="eager"
              decoding="async"
              width={1600}
              height={900}
              data-parallax-layer="2"
              alt=""
              aria-hidden="true"
              className="pointer-events-none col-start-1 row-start-1 h-[115%] w-full object-cover object-center will-change-transform grayscale contrast-115 brightness-85"
            />
            <div
              data-parallax-layer="3"
              className="z-10 col-start-1 row-start-1 flex flex-col items-center justify-center px-6 text-center will-change-transform"
            >
              {subtitle && (
                <p className="mb-3 font-mono text-xs tracking-[0.26em] text-silver uppercase [text-shadow:0_2px_16px_rgba(0,0,0,0.9)]">
                  {subtitle}
                </p>
              )}
              <h2 className="font-display text-[clamp(3.25rem,12vw,10rem)] leading-[0.9] font-semibold tracking-[-0.04em] text-platinum uppercase [text-shadow:0_8px_36px_rgba(0,0,0,0.85)]">
                {title}
              </h2>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={frontImage}
              loading="eager"
              decoding="async"
              width={1600}
              height={900}
              data-parallax-layer="4"
              alt=""
              aria-hidden="true"
              className="pointer-events-none z-20 col-start-1 row-start-1 h-[115%] w-full object-cover object-center will-change-transform grayscale contrast-125 brightness-70"
            />
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-[28%] bg-gradient-to-t from-obsidian via-obsidian/80 to-transparent"
          />
        </div>
      </section>

      <section className="relative z-10 flex min-h-[60svh] flex-col items-center justify-center px-6 py-24 text-center">
        {children ?? (
          <div className="flex flex-col items-center gap-6">
            <Compass
              className="h-20 w-20 text-silver/80"
              strokeWidth={1.1}
              aria-hidden="true"
            />
            <p className="max-w-md font-mono text-xs leading-relaxed tracking-[0.18em] text-titanium uppercase">
              Depth layers scrubbed with GSAP ScrollTrigger &amp; optional Lenis
              smoothing.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}

export default ParallaxComponent;
