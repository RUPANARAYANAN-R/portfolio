"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ensureGsapPlugins } from "@/components/motion/GsapProvider";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface AnimatedTypographyProps {
  text: string;
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  triggerOnLoad?: boolean;
  delay?: number;
}

export function AnimatedTypography({
  text,
  as: Tag = "h2",
  className = "",
  triggerOnLoad = false,
  delay = 0,
}: AnimatedTypographyProps) {
  const containerRef = useRef<HTMLHeadingElement & HTMLParagraphElement>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      ensureGsapPlugins();

      const words = containerRef.current.querySelectorAll("[data-word]");
      if (!words.length) return;

      const animConfig: gsap.TweenVars = {
        yPercent: 0,
        opacity: 1,
        duration: 0.78,
        stagger: 0.045,
        delay,
        ease: "power3.out",
        clearProps: "transform",
      };

      if (!triggerOnLoad) {
        animConfig.scrollTrigger = {
          trigger: containerRef.current,
          start: "top 88%",
          once: true,
        };
      }

      gsap.fromTo(
        words,
        { yPercent: 28, opacity: 0.12 },
        animConfig
      );
    },
    { scope: containerRef, dependencies: [reducedMotion, triggerOnLoad, delay] }
  );

  const tokens = text.split(" ");

  return (
    <Tag ref={containerRef} className={className}>
      {tokens.map((word, index) => (
        <span key={`${word}-${index}`} className="inline-block overflow-hidden align-top">
          <span data-word className="inline-block will-change-transform">
            {word}
            {index < tokens.length - 1 ? "\u00A0" : ""}
          </span>
        </span>
      ))}
    </Tag>
  );
}
