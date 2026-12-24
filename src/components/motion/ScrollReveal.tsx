"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ensureGsapPlugins } from "@/components/motion/GsapProvider";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
}

export function ScrollReveal({
  children,
  className = "",
  delay = 0,
  yOffset = 22,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion || !ref.current) return;
      ensureGsapPlugins();

      gsap.fromTo(
        ref.current,
        { y: yOffset, opacity: 0.15 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          delay,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: ref.current,
            start: "top 88%",
            once: true,
          },
        }
      );
    },
    { scope: ref, dependencies: [reducedMotion, delay, yOffset] }
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
