"use client";

import React, { Component, useState } from "react";
import dynamic from "next/dynamic";
import { ChromeFallbackSculpture } from "@/components/hero/ChromeFallbackSculpture";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useWebGLSupport } from "@/hooks/useWebGLSupport";

const LazyLiquidChromeCanvas = dynamic(
  () => import("@/components/hero/LiquidChromeCanvas"),
  {
    ssr: false,
    loading: () => (
      <ChromeFallbackSculpture modeLabel="CHROME_CORE // INITIALIZING" />
    ),
  }
);

class WebGLErrorBoundary extends Component<
  { children: React.ReactNode; onError: () => void },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode; onError: () => void }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): { hasError: boolean } {
    return { hasError: true };
  }

  componentDidCatch(): void {
    this.props.onError();
  }

  render() {
    if (this.state.hasError) {
      return <ChromeFallbackSculpture modeLabel="CHROME_CORE // SAFE_FALLBACK" />;
    }
    return this.props.children;
  }
}

export function LiquidChromeHeroClient() {
  const webglSupported = useWebGLSupport();
  const reducedMotion = useReducedMotion();
  const [contextFailed, setContextFailed] = useState(false);

  const shouldRenderStatic =
    reducedMotion || webglSupported === false || contextFailed;

  if (webglSupported === null) {
    return <ChromeFallbackSculpture modeLabel="CHROME_CORE // STANDBY" />;
  }

  if (shouldRenderStatic) {
    return (
      <ChromeFallbackSculpture
        modeLabel={
          reducedMotion
            ? "CHROME_CORE // REDUCED_MOTION"
            : "CHROME_CORE // STATIC_FALLBACK"
        }
      />
    );
  }

  return (
    <WebGLErrorBoundary onError={() => setContextFailed(true)}>
      <LazyLiquidChromeCanvas onContextLost={() => setContextFailed(true)} />
    </WebGLErrorBoundary>
  );
}
