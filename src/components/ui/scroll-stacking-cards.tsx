"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { ArrowUpRight, CheckCircle2, Clock } from "lucide-react";
import type { IconKey } from "@/types/chromium";
import { SkillIcon } from "@/components/ui/SkillIcon";
import { MetallicLink } from "@/components/ui/button-metallic";

export interface StackingCertificationItem {
  id: string;
  indexLabel: string;
  title: string;
  issuer: string;
  domain: string;
  period: string;
  status: "Completed" | "In Progress";
  icon: IconKey;
  detail: string;
  tags: string[];
  href?: string;
  hrefLabel?: string;
}

interface StackingCardProps {
  item: StackingCertificationItem;
  index: number;
  total: number;
  progress: MotionValue<number>;
}

function CertificationDeckCard({
  item,
  index,
  total,
  progress,
}: StackingCardProps) {
  const step = 0.88 / Math.max(1, total - 1);
  const myLand = index * step;
  const myStart = Math.max(0.01, myLand - step * 0.85);
  const myPre = Math.max(0, myStart - 0.04);
  const mySinkEnd = Math.min(0.99, myLand + step * 1.15);
  const restScale = Math.max(0.84, 1 - (total - 1 - index) * 0.028);

  const yPercent = useTransform(
    progress,
    index === 0 ? [0, 1] : [myPre, myStart, myLand, 1],
    index === 0 ? [0, 0] : [112, 112, 0, 0]
  );
  const y = useTransform(yPercent, (v) => `${v}%`);

  const rotateX = useTransform(
    progress,
    index === 0 ? [0, step, 1] : [myStart, myLand, mySinkEnd, 1],
    index === 0 ? [0, -1.5, -2] : [14, 0, -1.5, -2]
  );

  const scale = useTransform(
    progress,
    index === 0 ? [0, step, 1] : [myStart, myLand, mySinkEnd, 1],
    index === 0
      ? [1, 0.95, Math.max(0.84, 1 - (total - 1) * 0.028)]
      : [0.95, 1, 0.95, restScale]
  );

  const opacity = useTransform(
    progress,
    index === 0 ? [0, 1] : [myPre, myStart + (myLand - myStart) * 0.35, myLand, 1],
    index === 0 ? [1, 1] : [0, 0.6, 1, 1]
  );

  const dimOpacity = useTransform(
    progress,
    index === total - 1 ? [0, 1] : [myLand, mySinkEnd, 1],
    index === total - 1 ? [0, 0] : [0, 0.38, 0.48]
  );

  const stackTopOffset = index * 14;
  const isCompleted = item.status === "Completed";

  return (
    <motion.div
      style={{
        y,
        rotateX,
        scale,
        opacity,
        top: `${stackTopOffset}px`,
        zIndex: index + 1,
        transformOrigin: "50% 10%",
      }}
      className="absolute inset-x-0 mx-auto w-full max-w-4xl will-change-transform"
    >
      <article className="relative overflow-hidden rounded-2xl border border-gunmetal bg-black-glass shadow-[0_28px_64px_-24px_rgba(0,0,0,0.95),inset_0_1px_0_rgba(242,243,244,0.12)]">
        {/* Monochrome subtle chrome grid + sheen inside card */}
        <div
          className="pointer-events-none absolute inset-0 opacity-35"
          style={{
            backgroundImage:
              "radial-gradient(ellipse 70% 50% at 80% 15%, rgba(200,205,209,0.12) 0%, transparent 70%), linear-gradient(to right, rgba(52,58,64,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(52,58,64,0.22) 1px, transparent 1px)",
            backgroundSize: "100% 100%, 48px 48px, 48px 48px",
          }}
          aria-hidden="true"
        />

        {/* Depth scrim as newer cards stack over this card */}
        <motion.div
          style={{ opacity: dimOpacity }}
          className="pointer-events-none absolute inset-0 z-20 bg-obsidian"
          aria-hidden="true"
        />

        {/* Top peeking strip so stacked cards show title & status cleanly */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-b border-gunmetal/80 bg-graphite/92 px-5 py-3 sm:px-8">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="font-mono text-[11px] font-semibold tracking-[0.2em] text-platinum uppercase">
              {item.indexLabel}
            </span>
            <span className="text-gunmetal" aria-hidden="true">
              /
            </span>
            <span className="truncate font-mono text-[11px] tracking-[0.15em] text-silver uppercase">
              {item.issuer}
            </span>
          </div>

          <span
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-md border px-2.5 py-0.5 font-mono text-[10px] tracking-[0.18em] uppercase ${
              isCompleted
                ? "border-silver/45 bg-obsidian text-platinum"
                : "border-gunmetal bg-obsidian/90 text-titanium"
            }`}
          >
            {isCompleted ? (
              <CheckCircle2 className="h-3 w-3 text-platinum" aria-hidden="true" />
            ) : (
              <Clock className="h-3 w-3 text-titanium" aria-hidden="true" />
            )}
            {item.status}
          </span>
        </div>

        {/* Main card content + architectural cut-out action corner */}
        <div className="relative z-10 grid grid-cols-1 gap-5 p-5 sm:p-8 md:grid-cols-12 md:items-center">
          <div className="md:col-span-8">
            <p className="font-mono text-[10px] tracking-[0.2em] text-titanium uppercase">
              {item.domain} · {item.period}
            </p>

            <h4 className="mt-2.5 font-display text-xl leading-tight font-medium tracking-tight text-platinum sm:text-3xl">
              {item.title}
            </h4>

            <p className="mt-2.5 text-sm leading-relaxed text-silver">
              {item.detail}
            </p>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {item.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded border border-gunmetal bg-obsidian/90 px-2.5 py-1 font-mono text-[10px] tracking-[0.14em] text-silver uppercase"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Right metallic emblem + cut-out corner action */}
          <div className="flex flex-row items-center justify-between gap-4 md:col-span-4 md:flex-col md:items-end">
            <div className="hidden h-20 w-20 items-center justify-center rounded-2xl border border-silver/25 bg-gradient-to-br from-graphite to-obsidian shadow-[inset_0_1px_0_rgba(242,243,244,0.14)] md:flex">
              <SkillIcon icon={item.icon} framed={false} className="h-9 w-9 text-platinum" />
            </div>

            {item.href && (
              <MetallicLink
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                size="sm"
                className="font-mono text-[11px] tracking-[0.16em] uppercase"
              >
                {item.hrefLabel ?? "Verify Credential"}
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </MetallicLink>
            )}
          </div>
        </div>
      </article>
    </motion.div>
  );
}

export function ScrollStackingCards({
  items,
  label = "Licenses, Certifications & Verified Tracks",
}: {
  items: StackingCertificationItem[];
  label?: string;
}) {
  const reducedMotion = useReducedMotion() ?? false;
  const trackRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    mass: 0.45,
  });

  if (reducedMotion || items.length <= 1) {
    return (
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2" aria-label={label}>
        {items.map((item) => (
          <article
            key={item.id}
            className="chromium-panel chromium-panel-interactive flex flex-col justify-between p-6"
          >
            <div>
              <div className="flex items-center justify-between gap-2 border-b border-gunmetal/60 pb-3">
                <span className="font-mono text-[10px] tracking-[0.2em] text-silver uppercase">
                  {item.indexLabel} · {item.issuer}
                </span>
                <span className="rounded border border-gunmetal bg-obsidian px-2 py-0.5 font-mono text-[10px] text-platinum uppercase">
                  {item.status}
                </span>
              </div>
              <h4 className="mt-4 font-display text-xl font-medium text-platinum">
                {item.title}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-titanium">{item.detail}</p>
            </div>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {item.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded border border-gunmetal bg-obsidian px-2 py-0.5 font-mono text-[9px] text-silver uppercase"
                >
                  {tag}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    );
  }

  return (
    <div
      ref={trackRef}
      aria-label={label}
      className="relative"
      style={{ height: `${Math.max(200, items.length * 64)}vh` }}
    >
      <div className="sticky top-20 flex min-h-[calc(100vh-5rem)] flex-col justify-center py-6">
        <div
          className="relative mx-auto min-h-[430px] w-full max-w-4xl pb-16 sm:min-h-[390px]"
          style={{ perspective: "1200px" }}
        >
          {items.map((item, idx) => (
            <CertificationDeckCard
              key={item.id}
              item={item}
              index={idx}
              total={items.length}
              progress={smoothProgress}
            />
          ))}
        </div>

        <p className="mt-4 text-center font-mono text-[10px] tracking-[0.24em] text-titanium uppercase">
          Scroll to stack through {items.length} credentials {"//"} Completed vs In Progress
        </p>
      </div>
    </div>
  );
}
