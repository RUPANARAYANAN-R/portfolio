"use client";

import { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface MagneticButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
  ariaLabel?: string;
  external?: boolean;
  download?: boolean;
  strength?: number;
}

export function MagneticButton({
  children,
  href,
  onClick,
  className = "",
  ariaLabel,
  external = false,
  download = false,
  strength = 0.24,
}: MagneticButtonProps) {
  const elRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reducedMotion || e.pointerType !== "mouse" || !elRef.current) return;
    const rect = elRef.current.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);

    gsap.to(elRef.current, {
      x: relX * strength,
      y: relY * strength,
      duration: 0.35,
      ease: "power2.out",
    });
  };

  const handlePointerLeave = () => {
    if (!elRef.current) return;
    gsap.to(elRef.current, {
      x: 0,
      y: 0,
      duration: 0.45,
      ease: "power3.out",
    });
  };

  if (href) {
    if (external || download || href.startsWith("mailto:") || href.startsWith("http")) {
      return (
        <a
          ref={elRef as React.RefObject<HTMLAnchorElement>}
          href={href}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
          download={download || undefined}
          aria-label={ariaLabel}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          className={className}
        >
          {children}
        </a>
      );
    }

    return (
      <Link
        ref={elRef as React.RefObject<HTMLAnchorElement>}
        href={href}
        aria-label={ariaLabel}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className={className}
      >
        {children}
      </Link>
    );
  }

  return (
    <button
      ref={elRef as React.RefObject<HTMLButtonElement>}
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={className}
    >
      {children}
    </button>
  );
}
