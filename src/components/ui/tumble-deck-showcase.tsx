"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Maximize2,
  X,
} from "lucide-react";
import type { CertificationRecord } from "@/types/chromium";
import { SkillIcon } from "@/components/ui/SkillIcon";
import { MetallicButton, MetallicLink } from "@/components/ui/button-metallic";
import { GlowCard } from "@/components/ui/spotlight-card";

interface TumbleDeckShowcaseProps {
  items: CertificationRecord[];
}

const EASE_TUMBLE = [0.22, 1, 0.36, 1] as const;

export function TumbleDeckShowcase({ items }: TumbleDeckShowcaseProps) {
  const reducedMotion = useReducedMotion() ?? false;
  const visualItems = items.filter((item) => Boolean(item.image));
  const deckItems = visualItems.length > 0 ? visualItems : items;
  const total = deckItems.length;

  const [[activeIndex, direction], setDeckState] = useState<[number, number]>([
    0, 1,
  ]);
  const [inspectOpen, setInspectOpen] = useState(false);
  const pointerStartRef = useRef<{ x: number; y: number } | null>(null);
  const didSwipeRef = useRef(false);

  const stepDeck = useCallback(
    (delta: number) => {
      if (total <= 1) return;
      setDeckState(([prev]) => {
        const next = (prev + delta + total) % total;
        return [next, delta >= 0 ? 1 : -1];
      });
    },
    [total]
  );

  const jumpTo = useCallback(
    (targetIdx: number) => {
      if (targetIdx < 0 || targetIdx >= total) return;
      setDeckState(([prev]) => {
        if (targetIdx === prev) return [prev, 1];
        return [targetIdx, targetIdx > prev ? 1 : -1];
      });
    },
    [total]
  );

  useEffect(() => {
    if (!inspectOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setInspectOpen(false);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        stepDeck(1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        stepDeck(-1);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [inspectOpen, stepDeck]);

  if (total === 0) return null;

  const activeItem = deckItems[activeIndex] ?? deckItems[0];
  const nextIndex = (activeIndex + 1) % total;
  const nextItem = deckItems[nextIndex];
  const visibleDepth = Math.min(4, total);

  // Build visible deck slots from back (visibleDepth - 1) to front (0)
  const slots = Array.from({ length: visibleDepth }, (_, slot) => {
    const itemIndex = (activeIndex + slot) % total;
    return {
      slot,
      itemIndex,
      item: deckItems[itemIndex],
    };
  }).reverse();

  return (
    <div
      className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center"
      tabIndex={0}
      aria-label="Interactive certificate tumble deck showcase"
      onKeyDown={(e) => {
        if (inspectOpen) return;
        if (e.key === "ArrowRight" || e.key === "ArrowDown") {
          e.preventDefault();
          stepDeck(1);
        } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
          e.preventDefault();
          stepDeck(-1);
        }
      }}
    >
      {/* Left: 3D Standing Tumble Deck */}
      <div className="lg:col-span-7">
        <GlowCard
          customSize
          className="chromium-panel relative overflow-hidden px-5 pt-8 pb-7 sm:px-8 sm:pt-10 sm:pb-8"
        >
          {/* Top deck controls & count */}
          <div className="mb-20 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="font-mono text-[10px] tracking-[0.22em] text-platinum uppercase">
                Tumble Deck · {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {String(total).padStart(2, "0")}
              </span>
              {nextItem && total > 1 && (
                <button
                  type="button"
                  onClick={() => stepDeck(1)}
                  className="hidden items-center gap-1 rounded border border-gunmetal bg-obsidian/90 px-2.5 py-1 font-mono text-[9px] tracking-[0.14em] text-silver uppercase transition-colors hover:border-silver/60 hover:text-platinum sm:inline-flex"
                >
                  <span>Next: {nextItem.indexLabel}</span>
                  <ArrowRight className="h-2.5 w-2.5" aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-2">
              <MetallicButton
                size="icon"
                onClick={() => stepDeck(-1)}
                aria-label="Previous certificate"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              </MetallicButton>
              <MetallicButton
                size="icon"
                onClick={() => stepDeck(1)}
                aria-label="Next certificate"
              >
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </MetallicButton>
            </div>
          </div>

          {/* 3D Perspective Stage */}
          <div
            className="relative mx-auto aspect-[16/11] w-full max-w-[600px] touch-pan-y"
            style={{ perspective: "1400px" }}
          >
            <AnimatePresence initial={false} custom={direction}>
              {slots.map(({ slot, item }) => {
                const isFront = slot === 0;
                const yOffset = -slot * 22;
                const scale = 1 - slot * 0.045;
                const opacity = Math.max(0.45, 1 - slot * 0.16);

                return (
                  <motion.div
                    key={item.id}
                    custom={direction}
                    style={{
                      zIndex: visibleDepth - slot,
                      transformOrigin: "bottom center",
                    }}
                    initial={
                      isFront && !reducedMotion && direction < 0
                        ? {
                            rotateX: -72,
                            y: 70,
                            scale: 0.96,
                            opacity: 0,
                          }
                        : {
                            y: yOffset - 16,
                            scale: Math.max(0.75, scale - 0.04),
                            opacity: 0,
                            rotateX: 0,
                          }
                    }
                    animate={{
                      y: yOffset,
                      scale,
                      opacity,
                      rotateX: 0,
                    }}
                    exit={
                      isFront && !reducedMotion
                        ? {
                            rotateX: -72,
                            y: 85,
                            scale: 0.95,
                            opacity: 0,
                            transition: {
                              duration: 0.36,
                              ease: EASE_TUMBLE,
                            },
                          }
                        : {
                            opacity: 0,
                            scale: 0.85,
                            y: -48,
                            transition: { duration: 0.25, ease: EASE_TUMBLE },
                          }
                    }
                    transition={{
                      duration: reducedMotion ? 0.18 : 0.42,
                      ease: EASE_TUMBLE,
                    }}
                    onPointerDown={(e) => {
                      if (!isFront) return;
                      didSwipeRef.current = false;
                      pointerStartRef.current = { x: e.clientX, y: e.clientY };
                    }}
                    onPointerUp={(e) => {
                      if (!isFront || !pointerStartRef.current) return;
                      const dx = e.clientX - pointerStartRef.current.x;
                      const dy = e.clientY - pointerStartRef.current.y;
                      pointerStartRef.current = null;
                      if (Math.abs(dx) > 36 || Math.abs(dy) > 36) {
                        didSwipeRef.current = true;
                        stepDeck(dx < 0 || dy > 0 ? 1 : -1);
                      }
                    }}
                    onClick={() => {
                      if (!isFront) return;
                      if (didSwipeRef.current) {
                        didSwipeRef.current = false;
                        return;
                      }
                      stepDeck(1);
                    }}
                    className={`absolute inset-0 overflow-hidden rounded-xl border bg-black-glass shadow-[0_26px_60px_-18px_rgba(0,0,0,0.95)] ${
                      isFront
                        ? "cursor-pointer border-platinum/45"
                        : "pointer-events-none border-platinum/28 brightness-90"
                    }`}
                  >
                    {item.image ? (
                      <div className="relative h-full w-full bg-obsidian p-1 sm:p-1.5">
                        <div className="relative h-full w-full overflow-hidden rounded-lg bg-black-glass">
                          <Image
                            src={item.image}
                            alt={`${item.title} certificate issued by ${item.issuer}`}
                            fill
                            sizes="(max-width: 768px) 92vw, 600px"
                            className="object-contain select-none"
                            draggable={false}
                            loading={isFront || slot === 1 ? "eager" : "lazy"}
                          />
                        </div>
                      </div>
                    ) : (
                      <div className="flex h-full flex-col justify-center p-8 text-center">
                        <p className="font-display text-2xl text-platinum">
                          {item.title}
                        </p>
                      </div>
                    )}

                    {/* Subtle front edge badge */}
                    {isFront && (
                      <div className="pointer-events-none absolute inset-x-3 bottom-3 flex items-center justify-between rounded-md border border-gunmetal/80 bg-obsidian/94 px-3 py-1.5">
                        <span className="truncate font-mono text-[10px] tracking-[0.16em] text-platinum uppercase">
                          {item.indexLabel} · {item.title}
                        </span>
                        <span className="ml-3 shrink-0 font-mono text-[9px] tracking-[0.16em] text-silver uppercase">
                          Click / Next →
                        </span>
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

          {/* Floor reflection & inspect control */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-gunmetal/60 pt-4">
            <div className="flex max-w-sm flex-wrap items-center gap-1.5">
              {deckItems.map((cert, idx) => (
                <button
                  key={cert.id}
                  type="button"
                  onClick={() => jumpTo(idx)}
                  aria-label={`Show certificate ${cert.indexLabel}: ${cert.title}`}
                  className={`h-1.5 rounded-full transition-all ${
                    idx === activeIndex
                      ? "w-6 bg-platinum"
                      : "w-2 bg-gunmetal hover:bg-silver"
                  }`}
                />
              ))}
            </div>

            {activeItem.image && (
              <MetallicButton
                size="sm"
                onClick={() => setInspectOpen(true)}
                className="font-mono text-[10px] tracking-[0.16em] uppercase"
              >
                <Maximize2 className="h-3 w-3" aria-hidden="true" />
                Inspect Certificate
              </MetallicButton>
            )}
          </div>
        </GlowCard>
      </div>

      {/* Right: Verified Credential Ledger & Quick Index */}
      <div className="lg:col-span-5">
        <GlowCard customSize className="chromium-panel p-6 sm:p-8">
          <div className="flex items-center justify-between border-b border-gunmetal/60 pb-4">
            <div className="flex items-center gap-3">
              <SkillIcon icon={activeItem.icon} />
              <div>
                <p className="font-mono text-[10px] tracking-[0.2em] text-titanium uppercase">
                  Credential {activeItem.indexLabel} · {activeItem.category}
                </p>
                <p className="font-mono text-[11px] tracking-[0.14em] text-silver uppercase">
                  {activeItem.date}
                </p>
              </div>
            </div>
          </div>

          <h3 className="mt-5 font-display text-2xl font-medium tracking-tight text-platinum">
            {activeItem.title}
          </h3>
          <p className="mt-1 font-mono text-xs tracking-[0.12em] text-silver uppercase">
            {activeItem.issuer}
          </p>

          <p className="mt-4 text-sm leading-relaxed text-titanium">
            {activeItem.detail}
          </p>

          {activeItem.credentialId && (
            <p className="mt-3 font-mono text-[11px] tracking-[0.14em] text-silver">
              ID / Ref: {activeItem.credentialId}
            </p>
          )}

          <div className="mt-4 flex flex-wrap gap-1.5">
            {activeItem.highlights.map((tag) => (
              <span
                key={tag}
                className="rounded border border-gunmetal bg-obsidian px-2.5 py-1 font-mono text-[10px] tracking-[0.14em] text-silver uppercase"
              >
                {tag}
              </span>
            ))}
          </div>

          {activeItem.verifyUrl && (
            <div className="mt-5">
              <MetallicLink
                href={activeItem.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                size="sm"
                className="font-mono text-[11px] tracking-[0.16em] uppercase"
              >
                Verify Portal
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </MetallicLink>
            </div>
          )}

          {/* Quick selector index across all visual certificates */}
          <div className="mt-6 border-t border-gunmetal/60 pt-4">
            <div className="mb-2.5 flex items-center justify-between">
              <p className="font-mono text-[10px] tracking-[0.2em] text-titanium uppercase">
                All Certificates ({deckItems.length})
              </p>
              <span className="font-mono text-[9px] tracking-[0.14em] text-titanium uppercase">
                Scroll list
              </span>
            </div>
            <div className="max-h-[240px] space-y-1.5 overflow-y-auto pr-1">
              {deckItems.map((cert, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={cert.id}
                    type="button"
                    onClick={() => jumpTo(idx)}
                    className={`flex w-full items-center justify-between rounded-md border px-3 py-2 text-left transition-colors ${
                      isSelected
                        ? "border-silver/50 bg-graphite text-platinum"
                        : "border-transparent bg-obsidian/60 text-titanium hover:border-gunmetal hover:text-silver"
                    }`}
                  >
                    <span className="truncate font-display text-xs font-medium">
                      <span className="mr-2 font-mono text-[10px] text-silver">
                        {cert.indexLabel}
                      </span>
                      {cert.title}
                    </span>
                    <span className="ml-2 shrink-0 font-mono text-[9px] uppercase">
                      {cert.date}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </GlowCard>
      </div>

      {/* Fullscreen Certificate Lightbox */}
      {inspectOpen && activeItem.image && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={() => setInspectOpen(false)}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-obsidian/92 p-4 backdrop-blur-md sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl rounded-xl border border-gunmetal bg-black-glass p-4 sm:p-6"
          >
            <div className="mb-3 flex items-center justify-between gap-4 border-b border-gunmetal/60 pb-3">
              <div className="min-w-0">
                <p className="font-mono text-[10px] tracking-[0.18em] text-titanium uppercase">
                  {activeItem.indexLabel} / {String(total).padStart(2, "0")} ·{" "}
                  {activeItem.issuer} · {activeItem.date}
                </p>
                <p className="truncate font-display text-base font-medium text-platinum">
                  {activeItem.title}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <MetallicButton
                  size="icon"
                  onClick={() => stepDeck(-1)}
                  aria-label="Previous certificate in lightbox"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </MetallicButton>
                <MetallicButton
                  size="icon"
                  onClick={() => stepDeck(1)}
                  aria-label="Next certificate in lightbox"
                >
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </MetallicButton>
                <MetallicButton
                  size="icon"
                  onClick={() => setInspectOpen(false)}
                  aria-label="Close certificate preview"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </MetallicButton>
              </div>
            </div>
            <div className="relative aspect-[16/11] w-full overflow-hidden rounded-lg bg-obsidian">
              <Image
                src={activeItem.image}
                alt={`${activeItem.title} full certificate`}
                fill
                sizes="(max-width: 1024px) 95vw, 900px"
                className="object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
