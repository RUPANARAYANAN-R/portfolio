"use client";

interface ChromeFallbackSculptureProps {
  modeLabel?: string;
}

export function ChromeFallbackSculpture({
  modeLabel = "CHROME_CORE // STATIC_RENDER",
}: ChromeFallbackSculptureProps) {
  return (
    <div
      className="relative flex h-full w-full items-center justify-center select-none"
      aria-hidden="true"
    >
      {/* Ambient metallic radial field */}
      <div
        className="pointer-events-none absolute h-[76%] w-[76%] rounded-full opacity-55 blur-3xl"
        style={{
          background:
            "radial-gradient(circle at 38% 35%, rgba(242,243,244,0.22), rgba(146,153,159,0.12) 45%, rgba(5,6,7,0) 75%)",
        }}
      />

      {/* Precision outer reticle rings */}
      <div className="pointer-events-none absolute h-[84%] w-[84%] rounded-full border border-gunmetal/60" />
      <div className="pointer-events-none absolute h-[96%] w-[96%] rounded-full border border-dashed border-gunmetal/40" />

      {/* Liquid-chrome SVG centerpiece */}
      <svg
        viewBox="0 0 400 400"
        className="chrome-fallback-orb relative z-10 h-[74%] w-[74%] drop-shadow-[0_30px_60px_rgba(0,0,0,0.9)]"
      >
        <defs>
          <radialGradient id="chromeBody" cx="35%" cy="28%" r="68%">
            <stop offset="0%" stopColor="#F2F3F4" />
            <stop offset="22%" stopColor="#C8CDD1" />
            <stop offset="48%" stopColor="#4A5056" />
            <stop offset="72%" stopColor="#0C0E10" />
            <stop offset="92%" stopColor="#92999F" />
            <stop offset="100%" stopColor="#171A1D" />
          </radialGradient>
          <linearGradient id="chromeRibbon" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F2F3F4" stopOpacity="0.9" />
            <stop offset="45%" stopColor="#343A40" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#C8CDD1" stopOpacity="0.85" />
          </linearGradient>
          <filter id="chromeSoftGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="8" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        <path
          d="M200,48 C274,44 342,96 350,174 C359,256 306,338 220,350 C134,362 56,304 48,216 C40,128 118,52 200,48 Z"
          fill="url(#chromeBody)"
        />
        <path
          d="M92,162 C136,104 238,88 302,138 C332,162 344,212 316,256"
          fill="none"
          stroke="url(#chromeRibbon)"
          strokeWidth="2.2"
          filter="url(#chromeSoftGlow)"
        />
        <ellipse
          cx="148"
          cy="126"
          rx="42"
          ry="18"
          transform="rotate(-24 148 126)"
          fill="#F2F3F4"
          fillOpacity="0.38"
        />
      </svg>

      {/* Subtle architectural telemetry tag */}
      <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap border border-gunmetal/70 bg-black-glass/85 px-3 py-1 font-mono text-[10px] tracking-[0.2em] text-titanium uppercase">
        {modeLabel}
      </div>
    </div>
  );
}
