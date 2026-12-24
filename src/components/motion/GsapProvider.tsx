"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let registered = false;

export function ensureGsapPlugins(): void {
  if (typeof window === "undefined" || registered) return;
  gsap.registerPlugin(ScrollTrigger);
  registered = true;
}

export function GsapProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    ensureGsapPlugins();
  }, []);

  return <>{children}</>;
}
