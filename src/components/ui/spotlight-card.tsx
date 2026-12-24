"use client";

import { useEffect, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export type GlowColor =
  | "silver"
  | "blue"
  | "purple"
  | "green"
  | "red"
  | "orange";

export interface GlowCardProps {
  children?: ReactNode;
  className?: string;
  glowColor?: GlowColor;
  size?: "sm" | "md" | "lg";
  width?: string | number;
  height?: string | number;
  /** When true, ignores size/aspect defaults and lets className or width/height control sizing. */
  customSize?: boolean;
  as?: "div" | "article" | "section" | "header";
  id?: string;
  "aria-label"?: string;
}

const glowColorMap: Record<
  GlowColor,
  { base: number; spread: number; saturation: number; lightness: number }
> = {
  silver: { base: 210, spread: 0, saturation: 0, lightness: 86 },
  blue: { base: 220, spread: 200, saturation: 100, lightness: 70 },
  purple: { base: 280, spread: 300, saturation: 100, lightness: 70 },
  green: { base: 120, spread: 200, saturation: 100, lightness: 70 },
  red: { base: 0, spread: 200, saturation: 100, lightness: 70 },
  orange: { base: 30, spread: 200, saturation: 100, lightness: 70 },
};

const sizeMap = {
  sm: "w-48 h-64",
  md: "w-64 h-80",
  lg: "w-80 h-96",
};

// Shared single rAF-throttled listener that updates ONLY the active hovered GlowCard
let activeListeners = 0;
let activeCard: HTMLElement | null = null;
let rafId = 0;
let pendingEvent: PointerEvent | null = null;

function clearActiveCard() {
  if (!activeCard) return;
  activeCard.removeAttribute("data-glow-active");
  activeCard = null;
}

function flushPointerMove() {
  rafId = 0;
  const e = pendingEvent;
  pendingEvent = null;
  if (!e) return;

  const target = e.target instanceof Element ? e.target.closest<HTMLElement>("[data-glow]") : null;
  if (!target) {
    clearActiveCard();
    return;
  }

  if (activeCard && activeCard !== target) {
    activeCard.removeAttribute("data-glow-active");
  }
  activeCard = target;

  const rect = target.getBoundingClientRect();
  target.style.setProperty("--x", (e.clientX - rect.left).toFixed(1));
  target.style.setProperty("--y", (e.clientY - rect.top).toFixed(1));
  target.style.setProperty("--xp", ((e.clientX - rect.left) / Math.max(rect.width, 1)).toFixed(3));
  target.setAttribute("data-glow-active", "true");
}

function handleGlobalPointerMove(e: PointerEvent) {
  if (e.pointerType !== "mouse") return;
  pendingEvent = e;
  if (!rafId) {
    rafId = requestAnimationFrame(flushPointerMove);
  }
}

function handleGlobalPointerLeave() {
  pendingEvent = null;
  if (rafId) {
    cancelAnimationFrame(rafId);
    rafId = 0;
  }
  clearActiveCard();
}

export function GlowCard({
  children,
  className = "",
  glowColor = "silver",
  size = "md",
  width,
  height,
  customSize = false,
  as = "div",
  id,
  "aria-label": ariaLabel,
}: GlowCardProps) {
  useEffect(() => {
    if (activeListeners === 0) {
      document.addEventListener("pointermove", handleGlobalPointerMove, {
        passive: true,
      });
      document.documentElement.addEventListener("pointerleave", handleGlobalPointerLeave, {
        passive: true,
      });
    }
    activeListeners += 1;

    return () => {
      activeListeners = Math.max(0, activeListeners - 1);
      if (activeListeners === 0) {
        document.removeEventListener("pointermove", handleGlobalPointerMove);
        document.documentElement.removeEventListener("pointerleave", handleGlobalPointerLeave);
        handleGlobalPointerLeave();
      }
    };
  }, []);

  const { base, spread, saturation, lightness } = glowColorMap[glowColor];

  const inlineStyles: CSSProperties & Record<string, string | number> = {
    "--base": base,
    "--spread": spread,
    "--saturation": saturation,
    "--lightness": lightness,
    "--border-size": "1.5px",
    "--spotlight-size": "240px",
    "--hue": "calc(var(--base) + (var(--xp, 0) * var(--spread, 0)))",
    touchAction: "pan-y",
  };

  if (width !== undefined) {
    inlineStyles.width = typeof width === "number" ? `${width}px` : width;
  }
  if (height !== undefined) {
    inlineStyles.height = typeof height === "number" ? `${height}px` : height;
  }

  const Tag = as;

  return (
    <Tag
      id={id}
      aria-label={ariaLabel}
      data-glow=""
      style={inlineStyles}
      className={cn(
        "relative rounded-xl",
        !customSize &&
          `${sizeMap[size]} grid aspect-[3/4] grid-rows-[1fr_auto] gap-4 bg-black-glass/80 p-4 shadow-[0_1rem_2rem_-1rem_black]`,
        className
      )}
    >
      <span data-glow-aura="" aria-hidden="true" />
      {children}
    </Tag>
  );
}

export default GlowCard;
