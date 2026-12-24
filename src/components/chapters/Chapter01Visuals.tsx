import { ArrowDown } from "lucide-react";

const STAGE_ITEMS = [
  {
    step: "01",
    label: "Edge Vision",
    sub: "Real-Time Detection",
    logos: [
      { src: "/logos/pytorch.svg", name: "PyTorch" },
      { src: "/logos/python.svg", name: "Python" },
    ],
    tags: ["YOLOv8", "OpenCV"],
    diagram: (
      <svg
        viewBox="0 0 112 58"
        className="h-12 w-24 shrink-0"
        fill="none"
        aria-hidden="true"
      >
        <rect
          x="3"
          y="5"
          width="106"
          height="48"
          rx="6"
          stroke="rgba(200,205,209,0.28)"
          strokeWidth="1"
          fill="rgba(5,6,7,0.85)"
        />
        <path
          d="M14 14h24v30H14z"
          stroke="rgba(146,153,159,0.35)"
          strokeDasharray="2 2"
        />
        {/* Detection bounding box */}
        <path
          d="M45 14h8m16 0h8v8m0 14v8h-8m-16 0h-8v-8m0-14v-8"
          stroke="#F2F3F4"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <rect
          x="52"
          y="21"
          width="18"
          height="16"
          rx="2"
          fill="rgba(200,205,209,0.18)"
          stroke="#C8CDD1"
          strokeWidth="1"
        />
        {/* Signal wave */}
        <path
          d="M84 36l4-10 4 14 4-18 4 14"
          stroke="#C8CDD1"
          strokeWidth="1.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    step: "02",
    label: "Air-Gapped AI",
    sub: "OCR + Local LLM",
    logos: [
      { src: "/logos/fastapi.svg", name: "FastAPI" },
      { src: "/logos/postgresql.svg", name: "PostgreSQL" },
      { src: "/logos/redis.svg", name: "Redis" },
    ],
    tags: ["Chandra OCR", "Qwen 2.5"],
    diagram: (
      <svg
        viewBox="0 0 112 58"
        className="h-12 w-24 shrink-0"
        fill="none"
        aria-hidden="true"
      >
        <rect
          x="3"
          y="5"
          width="106"
          height="48"
          rx="6"
          stroke="rgba(200,205,209,0.28)"
          strokeWidth="1"
          fill="rgba(5,6,7,0.85)"
        />
        {/* Document */}
        <rect
          x="13"
          y="14"
          width="22"
          height="30"
          rx="2"
          stroke="#C8CDD1"
          strokeWidth="1.2"
          fill="rgba(23,26,29,0.9)"
        />
        <path d="M17 21h14M17 27h14M17 33h9" stroke="#92999F" strokeWidth="1.2" />
        {/* Scan flow */}
        <path
          d="M39 29h11"
          stroke="#F2F3F4"
          strokeWidth="1.3"
          strokeDasharray="2 2"
        />
        {/* Shield vault */}
        <path
          d="M66 13l14 5v10c0 9-6 14-14 17-8-3-14-8-14-17V18l14-5z"
          fill="rgba(200,205,209,0.12)"
          stroke="#F2F3F4"
          strokeWidth="1.3"
        />
        <rect x="61" y="27" width="10" height="8" rx="1.5" fill="#C8CDD1" />
        <path
          d="M63 27v-3a3 3 0 016 0v3"
          stroke="#F2F3F4"
          strokeWidth="1.3"
        />
        {/* Output lines */}
        <path
          d="M84 22h16M84 29h12M84 36h15"
          stroke="#92999F"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    step: "03",
    label: "Live Launch",
    sub: "Web & Client Systems",
    logos: [
      { src: "/logos/nextjs.svg", name: "Next.js" },
      { src: "/logos/nodejs.svg", name: "Node.js" },
      { src: "/logos/docker.svg", name: "Docker" },
    ],
    tags: ["Full-Stack", "APIs"],
    diagram: (
      <svg
        viewBox="0 0 112 58"
        className="h-12 w-24 shrink-0"
        fill="none"
        aria-hidden="true"
      >
        <rect
          x="3"
          y="5"
          width="106"
          height="48"
          rx="6"
          stroke="rgba(200,205,209,0.28)"
          strokeWidth="1"
          fill="rgba(5,6,7,0.85)"
        />
        {/* Desktop wireframe */}
        <rect
          x="13"
          y="14"
          width="54"
          height="30"
          rx="3"
          stroke="#F2F3F4"
          strokeWidth="1.2"
          fill="rgba(23,26,29,0.8)"
        />
        <path d="M13 21h54" stroke="rgba(200,205,209,0.35)" strokeWidth="1" />
        <rect x="19" y="26" width="18" height="12" rx="1.5" fill="rgba(200,205,209,0.2)" />
        <path d="M42 28h19M42 33h14" stroke="#92999F" strokeWidth="1.4" strokeLinecap="round" />
        {/* Mobile wireframe */}
        <rect
          x="74"
          y="16"
          width="22"
          height="30"
          rx="3"
          stroke="#C8CDD1"
          strokeWidth="1.2"
          fill="rgba(12,14,16,0.95)"
        />
        <path d="M80 23h10M80 28h10M80 34h7" stroke="#C8CDD1" strokeWidth="1.2" strokeLinecap="round" />
        <circle cx="85" cy="42" r="1.4" fill="#F2F3F4" />
      </svg>
    ),
  },
];

export function ArchitecturePipelineDiagram() {
  return (
    <div className="space-y-2.5">
      {STAGE_ITEMS.map((stage, idx) => (
        <div key={stage.step}>
          <div className="flex items-center justify-between gap-3 rounded-lg border border-gunmetal/80 bg-obsidian/80 p-3">
            <div className="flex min-w-0 items-center gap-3">
              {stage.diagram}
              <div className="min-w-0">
                <p className="font-mono text-[10px] tracking-[0.18em] text-silver uppercase">
                  {stage.step} · {stage.label}
                </p>
                <p className="mt-0.5 text-xs font-medium text-platinum">
                  {stage.sub}
                </p>
                <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                  {stage.logos.map((logo) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      key={logo.name}
                      src={logo.src}
                      alt={logo.name}
                      title={logo.name}
                      className="h-3.5 w-3.5 object-contain"
                    />
                  ))}
                  {stage.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded border border-gunmetal bg-graphite/80 px-1.5 py-0.5 font-mono text-[8px] tracking-[0.12em] text-silver uppercase"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {idx < STAGE_ITEMS.length - 1 && (
            <div className="flex justify-center py-0.5" aria-hidden="true">
              <ArrowDown className="h-3.5 w-3.5 text-titanium/70" />
            </div>
          )}
        </div>
      ))}

      {/* Visual leadership anchor strip */}
      <div className="mt-3 flex items-center justify-between rounded-lg border border-platinum/20 bg-graphite/55 px-3.5 py-2.5">
        <div className="flex items-center gap-2.5">
          <svg viewBox="0 0 28 28" className="h-6 w-6 shrink-0" fill="none" aria-hidden="true">
            <circle cx="14" cy="14" r="12" stroke="rgba(200,205,209,0.35)" />
            <circle cx="14" cy="8" r="2.2" fill="#F2F3F4" />
            <circle cx="8" cy="18" r="2" fill="#C8CDD1" />
            <circle cx="20" cy="18" r="2" fill="#C8CDD1" />
            <path d="M14 10.5L9.5 16.5M14 10.5L18.5 16.5M10.2 18h7.6" stroke="#92999F" strokeWidth="1" />
          </svg>
          <div>
            <p className="font-mono text-[9px] tracking-[0.18em] text-silver uppercase">
              Leadership Bridge
            </p>
            <p className="text-[11px] font-medium text-platinum">
              Joint Secretary · TechMatrix CSE (NEC)
            </p>
          </div>
        </div>
        <span className="rounded border border-gunmetal bg-obsidian px-2 py-0.5 font-mono text-[9px] tracking-[0.14em] text-silver uppercase">
          2025–27
        </span>
      </div>
    </div>
  );
}

export function DimensionVectorGraphic({ index }: { index: string }) {
  if (index === "01") {
    // Engineer: Neural layers + container pipeline schematic
    return (
      <svg
        viewBox="0 0 260 112"
        className="h-24 w-full rounded-lg border border-gunmetal/75 bg-obsidian/90"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <pattern id="eng-grid" width="16" height="16" patternUnits="userSpaceOnUse">
            <path d="M 16 0 L 0 0 0 16" stroke="rgba(146,153,159,0.08)" strokeWidth="0.7" />
          </pattern>
        </defs>
        <rect width="260" height="112" fill="url(#eng-grid)" />
        {/* Connections */}
        <path
          d="M42 30L98 24M42 30L98 56M42 56L98 24M42 56L98 56M42 56L98 86M42 82L98 56M42 82L98 86M98 24L154 40M98 56L154 40M98 56L154 72M98 86L154 72"
          stroke="rgba(200,205,209,0.34)"
          strokeWidth="1"
        />
        <path d="M154 40h28M154 72h28" stroke="#F2F3F4" strokeWidth="1.2" strokeDasharray="3 2" />
        {/* Input / Hidden / Output nodes */}
        {[30, 56, 82].map((y) => (
          <circle key={`in-${y}`} cx="42" cy={y} r="6" fill="#0C0E10" stroke="#C8CDD1" strokeWidth="1.4" />
        ))}
        {[24, 56, 86].map((y) => (
          <circle key={`hd-${y}`} cx="98" cy={y} r="6" fill="#171A1D" stroke="#F2F3F4" strokeWidth="1.4" />
        ))}
        {[40, 72].map((y) => (
          <circle key={`ot-${y}`} cx="154" cy={y} r="6" fill="#F2F3F4" />
        ))}
        {/* API / Container stack */}
        <rect x="184" y="22" width="56" height="20" rx="4" fill="#171A1D" stroke="#C8CDD1" strokeWidth="1.1" />
        <text x="212" y="35" textAnchor="middle" fill="#F2F3F4" fontSize="8" fontFamily="monospace">
          FASTAPI
        </text>
        <rect x="184" y="48" width="56" height="20" rx="4" fill="#0C0E10" stroke="#92999F" strokeWidth="1.1" />
        <text x="212" y="61" textAnchor="middle" fill="#C8CDD1" fontSize="8" fontFamily="monospace">
          REDIS
        </text>
        <rect x="184" y="74" width="56" height="20" rx="4" fill="#0C0E10" stroke="#92999F" strokeWidth="1.1" />
        <text x="212" y="87" textAnchor="middle" fill="#C8CDD1" fontSize="8" fontFamily="monospace">
          DOCKER
        </text>
      </svg>
    );
  }

  if (index === "02") {
    // Creator: Responsive desktop/mobile UI frames + generative curve
    return (
      <svg
        viewBox="0 0 260 112"
        className="h-24 w-full rounded-lg border border-gunmetal/75 bg-obsidian/90"
        fill="none"
        aria-hidden="true"
      >
        <rect x="20" y="16" width="144" height="80" rx="6" fill="#0C0E10" stroke="#C8CDD1" strokeWidth="1.2" />
        <path d="M20 29h144" stroke="rgba(200,205,209,0.28)" />
        <circle cx="30" cy="22.5" r="2" fill="#92999F" />
        <circle cx="38" cy="22.5" r="2" fill="#92999F" />
        <circle cx="46" cy="22.5" r="2" fill="#C8CDD1" />
        {/* Layout blocks */}
        <rect x="30" y="38" width="66" height="48" rx="4" fill="rgba(200,205,209,0.1)" stroke="rgba(200,205,209,0.35)" />
        <path d="M36 74c14-24 28-6 40-26 6-10 12 4 14 2" stroke="#F2F3F4" strokeWidth="1.5" strokeLinecap="round" />
        <rect x="104" y="38" width="50" height="21" rx="3" fill="#171A1D" stroke="#92999F" strokeWidth="0.9" />
        <rect x="104" y="65" width="50" height="21" rx="3" fill="#171A1D" stroke="#92999F" strokeWidth="0.9" />
        {/* Mobile preview */}
        <rect x="182" y="20" width="58" height="78" rx="8" fill="#171A1D" stroke="#F2F3F4" strokeWidth="1.2" />
        <rect x="192" y="32" width="38" height="26" rx="3" fill="rgba(242,243,244,0.14)" />
        <path d="M192 66h38M192 74h26M192 82h32" stroke="#C8CDD1" strokeWidth="2" strokeLinecap="round" />
        <circle cx="211" cy="91" r="2" fill="#F2F3F4" />
      </svg>
    );
  }

  if (index === "03") {
    // Leader: Joint Secretary hub connected to association & symposia nodes
    return (
      <svg
        viewBox="0 0 260 112"
        className="h-24 w-full rounded-lg border border-gunmetal/75 bg-obsidian/90"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="130" cy="56" r="42" stroke="rgba(146,153,159,0.18)" strokeDasharray="3 3" />
        {/* Spokes */}
        <path
          d="M130 56L54 28M130 56L206 28M130 56L54 84M130 56L206 84"
          stroke="rgba(200,205,209,0.5)"
          strokeWidth="1.1"
        />
        {/* Satellite nodes */}
        {[
          { x: 54, y: 28, label: "TECHMATRIX" },
          { x: 206, y: 28, label: "AURA '26" },
          { x: 54, y: 84, label: "SYNECTICS" },
          { x: 206, y: 84, label: "IC2NC" },
        ].map((n) => (
          <g key={n.label}>
            <rect
              x={n.x - 36}
              y={n.y - 11}
              width="72"
              height="22"
              rx="11"
              fill="#0C0E10"
              stroke="#C8CDD1"
              strokeWidth="1"
            />
            <text
              x={n.x}
              y={n.y + 3}
              textAnchor="middle"
              fill="#F2F3F4"
              fontSize="7.5"
              fontFamily="monospace"
            >
              {n.label}
            </text>
          </g>
        ))}
        {/* Center hub */}
        <circle cx="130" cy="56" r="21" fill="#171A1D" stroke="#F2F3F4" strokeWidth="1.6" />
        <text x="130" y="54" textAnchor="middle" fill="#F2F3F4" fontSize="8" fontWeight="700" fontFamily="monospace">
          JOINT
        </text>
        <text x="130" y="64" textAnchor="middle" fill="#C8CDD1" fontSize="7" fontFamily="monospace">
          SEC.
        </text>
      </svg>
    );
  }

  // 04 Innovator: Detection radar + Innovation Day milestone diamond
  return (
    <svg
      viewBox="0 0 260 112"
      className="h-24 w-full rounded-lg border border-gunmetal/75 bg-obsidian/90"
      fill="none"
      aria-hidden="true"
    >
      {/* Radar rings */}
      <circle cx="88" cy="56" r="40" stroke="rgba(146,153,159,0.22)" />
      <circle cx="88" cy="56" r="26" stroke="rgba(200,205,209,0.34)" strokeDasharray="3 3" />
      <circle cx="88" cy="56" r="12" stroke="#F2F3F4" strokeWidth="1.2" />
      <path d="M88 56L119 32" stroke="#F2F3F4" strokeWidth="1.4" />
      <path d="M88 56L128 56A40 40 0 00119 32Z" fill="rgba(242,243,244,0.12)" />
      <circle cx="106" cy="41" r="3.5" fill="#F2F3F4" />
      {/* Signal bridge */}
      <path d="M128 56h34" stroke="#C8CDD1" strokeWidth="1.2" strokeDasharray="3 2" />
      {/* Finalist diamond badge */}
      <path d="M196 22l28 34-28 34-28-34z" fill="rgba(23,26,29,0.9)" stroke="#F2F3F4" strokeWidth="1.3" />
      <text x="196" y="53" textAnchor="middle" fill="#F2F3F4" fontSize="8" fontWeight="700" fontFamily="monospace">
        TOP
      </text>
      <text x="196" y="64" textAnchor="middle" fill="#C8CDD1" fontSize="6.5" fontFamily="monospace">
        ID &apos;26
      </text>
    </svg>
  );
}
