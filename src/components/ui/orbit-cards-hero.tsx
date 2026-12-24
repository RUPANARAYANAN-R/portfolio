"use client";

import { useLayoutEffect, useRef, type CSSProperties } from "react";
import Link from "next/link";
import { Newsreader } from "next/font/google";
import { ArrowDown, ArrowUpRight, Cpu, Eye, FileText, ShieldCheck, Users } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { ChromePortrait3DClient } from "@/components/hero/ChromePortrait3DClient";

const orbitNewsreader = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-orbit-newsreader",
  display: "swap",
});

const IMG = {
  portrait: "/images/chromium-portrait.jpg",
  vision:
    "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=400&q=80",
  compute:
    "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=400&q=80",
  metal:
    "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=400&q=80",
} as const;

const CSS = `
:where(.oh *){box-sizing:border-box;margin:0;padding:0}
.oh{position:relative;width:100%;height:calc(930px * var(--oh-s,1));overflow:hidden;background:#050607}
.oh .oh-stage{position:absolute;left:0;top:0;width:1440px;height:930px;transform:scale(var(--oh-s,1));transform-origin:0 0;font-family:var(--font-albert-sans),system-ui,sans-serif;color:#f2f3f4;-webkit-font-smoothing:antialiased;line-height:normal;letter-spacing:normal;text-align:left;font-weight:400}
.oh .oh-grid{position:absolute;inset:0;background:radial-gradient(circle at 50% 42%,rgba(200,205,209,.06) 0%,transparent 65%);pointer-events:none}
.oh .oh-glow{position:absolute;left:50%;top:495px;width:620px;height:620px;transform:translate(-50%,-50%);border-radius:50%;background:radial-gradient(circle,rgba(200,205,209,.14) 0%,rgba(52,58,64,.08) 42%,rgba(5,6,7,0) 72%);pointer-events:none}
.oh a{color:inherit;text-decoration:none}
.oh .abs{position:absolute}

/* top identity strip */
.oh .top-pill{left:84px;top:28px;height:36px;padding:0 16px;border-radius:18px;background:rgba(12,14,16,.88);box-shadow:inset 0 0 0 1px rgba(52,58,64,.85);display:flex;align-items:center;gap:10px;font-family:var(--font-geist-mono),monospace;font-size:11px;letter-spacing:.2em;color:#c8cdd1;text-transform:uppercase}
.oh .top-pill b{color:#f2f3f4;font-weight:600}
.oh .dept-pill{left:50%;top:28px;transform:translateX(-50%);height:36px;padding:0 18px;border-radius:18px;background:rgba(23,26,29,.92);box-shadow:inset 0 0 0 1px rgba(200,205,209,.28),0 8px 24px -10px rgba(0,0,0,.85);display:flex;align-items:center;gap:9px;font-family:var(--font-geist-mono),monospace;font-size:11px;letter-spacing:.18em;color:#f2f3f4;text-transform:uppercase;white-space:nowrap}
.oh .dept-dot{width:7px;height:7px;border-radius:50%;background:#f2f3f4;box-shadow:0 0 10px rgba(242,243,244,.8)}
.oh .app{left:1202px;top:28px;width:155px;height:36px;border-radius:18px;background:linear-gradient(180deg,#f2f3f4 0%,#c8cdd1 100%);color:#050607;display:flex;align-items:center;justify-content:center;gap:7px;font-family:var(--font-geist-mono),monospace;font-size:11px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;transition:filter .2s}
.oh .app:hover{filter:brightness(1.04)}
.oh .app svg,.oh .btn svg{width:13px;height:13px;transition:transform .3s cubic-bezier(.3,1.4,.5,1)}
.oh .app:hover svg{transform:translate(2px,-2px)}

/* headline */
.oh .h1{left:0;right:0;top:102px;text-align:center;color:#f2f3f4}
.oh .h1 .l1{display:block;font-family:var(--font-albert-sans),sans-serif;font-weight:400;font-size:84px;line-height:82px;letter-spacing:-.035em}
.oh .h1 .l2{display:block;font-family:var(--font-instrument-serif),Georgia,serif;font-style:italic;font-weight:400;font-size:94px;line-height:84px;letter-spacing:-.02em;background:linear-gradient(120deg,#f2f3f4 0%,#c8cdd1 44%,#92999f 72%,#f2f3f4 100%);-webkit-background-clip:text;background-clip:text;color:transparent}
.oh .sub{left:0;right:0;top:282px;text-align:center;font-size:16px;line-height:23px;color:#92999f;letter-spacing:-.005em}
.oh .sub strong{color:#f2f3f4;font-weight:500}
.oh .btn{top:348px;height:46px;border-radius:8px;display:flex;align-items:center;justify-content:center;gap:9px;font-family:var(--font-geist-mono),monospace;font-size:11.5px;font-weight:500;letter-spacing:.18em;text-transform:uppercase;cursor:pointer;transition:all .25s}
.oh .go{left:532px;width:192px;background:linear-gradient(180deg,#f2f3f4 0%,#c8cdd1 100%);color:#050607;box-shadow:0 14px 30px -12px rgba(242,243,244,.2)}
.oh .go:hover{filter:brightness(1.04)}
.oh .go:hover svg{transform:translateY(2px)}
.oh .watch{left:738px;width:170px;background:rgba(23,26,29,.88);color:#f2f3f4;box-shadow:inset 0 0 0 1px rgba(200,205,209,.28)}
.oh .watch:hover{box-shadow:inset 0 0 0 1px rgba(242,243,244,.65);background:#171a1d}

/* centre: chrome portrait bust in its 3D orbit of cards */
.oh .scene{left:0;top:0;width:1440px;height:930px;perspective:1980px;perspective-origin:907px 710px;pointer-events:none}
.oh .world{position:absolute;inset:0;transform-style:preserve-3d}
.oh .man{position:absolute;left:460px;top:394px;width:520px;height:520px;transform:translateZ(0)}
.oh .ringwrap{position:absolute;left:729px;top:650px;width:0;height:0;transform-style:preserve-3d}
.oh .orb{position:absolute;left:0;top:0;transform-style:preserve-3d;transform:rotateX(15.7deg) rotateZ(-2.8deg)}
.oh .spin,.oh .pnl{position:absolute;left:0;top:0;transform-style:preserve-3d}
.oh .path{position:absolute;border-radius:50%;box-shadow:inset 0 0 0 1px rgba(200,205,209,.22);clip-path:inset(0 0 50% 0)}
.oh .st{position:absolute;overflow:hidden;transition:opacity .5s}
.oh .pn{position:absolute;left:0;top:0;border-radius:14px;overflow:hidden}
.oh .pn.glass{background:linear-gradient(110deg,rgba(23,26,29,.94),rgba(12,14,16,.96) 52%,rgba(52,58,64,.55));box-shadow:inset 0 0 0 1px rgba(200,205,209,.26),inset 0 -14px 24px rgba(0,0,0,.45)}
.oh .pn.tile{background:#171a1d center/cover no-repeat;box-shadow:inset 0 0 0 1px rgba(200,205,209,.28);filter:grayscale(1) contrast(1.14) brightness(.7)}
.oh .pn.drk{background:linear-gradient(120deg,#0c0e10,#343a40 58%,#92999f);box-shadow:inset 0 0 0 1px rgba(242,243,244,.2)}
.oh .pn .ct{position:absolute;inset:0;transition:opacity .35s}
.oh .bk .pn .ct{opacity:0}
.oh .bk .pn,.oh .bk .pn.tile,.oh .bk .pn.drk{background:rgba(12,14,16,.92)!important;box-shadow:inset 0 0 0 1px rgba(52,58,64,.45)}
.oh .pn i{position:absolute;left:18px;top:50%;width:28px;height:28px;margin-top:-14px;border-radius:7px;display:grid;place-items:center;border:1px solid rgba(200,205,209,.28);background:#171a1d}
.oh .pn i svg{width:13px;height:13px}
.oh .pn b{position:absolute;left:56px;font-family:var(--font-albert-sans),sans-serif;font-size:18px;font-weight:500;letter-spacing:-.02em;color:#f2f3f4;line-height:20px}
.oh .pn small{position:absolute;left:56px;font-family:var(--font-geist-mono),monospace;font-size:10px;color:#92999f;letter-spacing:.04em;white-space:nowrap}
.oh .ic-silver{background:linear-gradient(145deg,#f2f3f4,#92999f);color:#050607}
.oh .ic-dark{background:linear-gradient(145deg,#343a40,#171a1d);color:#f2f3f4}
.oh .lines{left:0;top:0;width:1440px;height:930px;pointer-events:none;overflow:visible}
.oh .lines path{fill:none;stroke:#343a40;stroke-width:1.1}
.oh .lines .pulse{stroke:#c8cdd1;stroke-width:1.4;stroke-linecap:round;stroke-dasharray:26 600;animation:oh-pulse 5.5s cubic-bezier(.45,0,.3,1) 2.2s infinite both}
.oh .lines .pulse.r{animation-delay:4s}

/* floating metallic chrome glass cards */
.oh .card{position:absolute;border-radius:20px;background:linear-gradient(170deg,rgba(23,26,29,.92) 0%,rgba(12,14,16,.96) 100%);box-shadow:inset 0 1px 0 rgba(242,243,244,.14),0 0 0 1px rgba(52,58,64,.85),0 24px 48px -20px rgba(0,0,0,.95)}
.oh .cardL{left:98px;top:248px;width:232px;height:206px;transform:rotate(-5deg)}
.oh .cardR{left:1114px;top:338px;width:222px;height:196px;transform:rotate(6deg)}
.oh .cardL .wave{position:absolute;left:26px;top:26px;width:36px;height:36px;border-radius:10px;background:#171a1d;border:1px solid #343a40;display:flex;align-items:center;justify-content:center;gap:2.4px}
.oh .wave b{width:2px;border-radius:2px;background:#f2f3f4;animation:oh-eq 1.2s ease-in-out infinite}
.oh .wave b:nth-child(1){height:5px;animation-delay:-.2s}.oh .wave b:nth-child(2){height:11px;animation-delay:-.5s}.oh .wave b:nth-child(3){height:16px;animation-delay:-.1s}.oh .wave b:nth-child(4){height:11px;animation-delay:-.7s}.oh .wave b:nth-child(5){height:5px;animation-delay:-.35s}
.oh .card .eyebrow{position:absolute;left:72px;top:36px;font-family:var(--font-geist-mono),monospace;font-size:10px;letter-spacing:.18em;color:#92999f;text-transform:uppercase}
.oh .card h4{position:absolute;font-family:var(--font-albert-sans),sans-serif;font-size:18px;line-height:22px;font-weight:500;letter-spacing:-.02em;color:#f2f3f4}
.oh .card p{position:absolute;font-size:12.5px;line-height:17px;color:#92999f}
.oh .cardL h4{left:26px;top:82px}
.oh .cardL p{left:26px;top:134px}
.oh .cardR h4{left:26px;top:82px}
.oh .cardR p{left:26px;top:134px}
.oh .stack{position:absolute;left:26px;top:26px;display:flex;align-items:center;gap:8px}
.oh .stack-badge{width:36px;height:36px;border-radius:10px;background:#171a1d;border:1px solid #343a40;display:grid;place-items:center;color:#f2f3f4}
.oh .stack-tag{font-family:var(--font-geist-mono),monospace;font-size:10px;letter-spacing:.16em;color:#c8cdd1;text-transform:uppercase}

/* rotating orbital badge */
.oh .badge{left:1265px;top:145px;width:96px;height:96px}
.oh .badge .orb{width:96px;height:96px;animation:oh-spin 22s linear infinite}
.oh .badge text{font-family:var(--font-geist-mono),monospace;font-size:7.9px;font-weight:600;letter-spacing:.2em;fill:#c8cdd1}
.oh .badge .star{position:absolute;left:33.5px;top:33.5px;width:29px;height:29px}

/* corners */
.oh .tl-line{left:84px;top:725px;width:29px;height:2px;background:#343a40;border-radius:1px}
.oh .trusted{left:84px;top:742px;font-family:var(--font-geist-mono),monospace;font-size:12px;line-height:19px;letter-spacing:.12em;text-transform:uppercase;color:#92999f}
.oh .trusted strong{color:#f2f3f4;font-weight:600}
.oh .tags{left:84px;top:796px;display:flex;gap:8px}
.oh .tags span{border:1px solid #343a40;background:#0c0e10;border-radius:6px;padding:6px 10px;font-family:var(--font-geist-mono),monospace;font-size:10px;letter-spacing:.14em;color:#c8cdd1;text-transform:uppercase}

.oh .br-star{left:1271px;top:742px;width:22px;height:24px}
.oh .br-line{left:1224px;top:785px;width:28px;height:2px;background:#343a40;border-radius:1px}
.oh .calm{left:1270px;top:781px;font-family:var(--font-geist-mono),monospace;font-size:13px;line-height:19px;letter-spacing:.14em;text-transform:uppercase;color:#c8cdd1}

/* motion */
@keyframes oh-rise{from{opacity:0;translate:0 18px;filter:blur(10px)}to{opacity:1;translate:0 0;filter:blur(0)}}
@keyframes oh-drop{from{opacity:0;transform:translateY(-10px)}to{opacity:1;transform:none}}
@keyframes oh-head{from{opacity:0;transform:translateY(50px) scale(.96);filter:blur(10px)}to{opacity:1;transform:none;filter:none}}
@keyframes oh-popL{from{opacity:0;transform:rotate(-12deg) translate(-24px,16px) scale(.9)}to{opacity:1;transform:rotate(-5deg)}}
@keyframes oh-popR{from{opacity:0;transform:rotate(14deg) translate(24px,16px) scale(.9)}to{opacity:1;transform:rotate(6deg)}}
@keyframes oh-floatA{0%,100%{translate:0 0;rotate:0deg}50%{translate:0 -8px;rotate:-1deg}}
@keyframes oh-floatB{0%,100%{translate:0 0;rotate:0deg}50%{translate:0 -7px;rotate:1.1deg}}
@keyframes oh-draw{from{stroke-dashoffset:var(--len)}to{stroke-dashoffset:0}}
@keyframes oh-pulse{0%{stroke-dashoffset:26;opacity:0}8%{opacity:1}55%{opacity:1}70%,100%{stroke-dashoffset:-330;opacity:0}}
@keyframes oh-spin{to{transform:rotate(360deg)}}
@keyframes oh-twinkle{0%,100%{transform:scale(1) rotate(0)}50%{transform:scale(.8) rotate(45deg)}}
@keyframes oh-eq{0%,100%{transform:scaleY(1)}50%{transform:scaleY(.45)}}
@keyframes oh-pop{from{opacity:0;transform:scale(.7)}to{opacity:1;transform:none}}
@keyframes oh-ringin{from{transform:translateY(48px) scale(.76)}to{transform:none}}
@keyframes oh-facein{from{opacity:0}to{opacity:1}}

.oh .in-nav{animation:oh-drop .7s cubic-bezier(.2,.8,.2,1) .08s both}
.oh .h1 .l1{animation:oh-rise .9s cubic-bezier(.2,.8,.2,1) .18s both}
.oh .h1 .l2{animation:oh-rise .9s cubic-bezier(.2,.8,.2,1) .32s both}
.oh .sub{animation:oh-rise .8s cubic-bezier(.2,.8,.2,1) .48s both}
.oh .go{animation:oh-rise .75s cubic-bezier(.2,.8,.2,1) .62s both}
.oh .watch{animation:oh-rise .75s cubic-bezier(.2,.8,.2,1) .7s both}
.oh .man{animation:oh-head 1.2s cubic-bezier(.2,.8,.2,1) .35s both}
.oh .ringwrap{animation:oh-ringin 1.4s cubic-bezier(.2,.8,.2,1) .55s both}
.oh .st,.oh .path{animation:oh-facein 1s ease .75s both}
.oh .cardL{animation:oh-popL .95s cubic-bezier(.2,1.2,.35,1) .85s both}
.oh .cardR{animation:oh-popR .95s cubic-bezier(.2,1.2,.35,1) 1s both}
.oh .cardL .float{animation:oh-floatA 6s ease-in-out 2s infinite}
.oh .cardR .float{animation:oh-floatB 6.8s ease-in-out 2.4s infinite}
.oh .float{position:absolute;inset:0;border-radius:inherit}
.oh .lines .base{stroke-dasharray:var(--len);animation:oh-draw 1.2s cubic-bezier(.5,0,.2,1) 1.2s both}
.oh .badge{animation:oh-pop .85s cubic-bezier(.2,1.3,.4,1) .8s both}
.oh .badge .star,.oh .br-star{animation:oh-twinkle 4s ease-in-out 1.8s infinite}
.oh .corner{animation:oh-rise .9s cubic-bezier(.2,.8,.2,1) 1.05s both}

.oh.still *,.oh.still *::before{animation:none!important}
.oh.still .lines .pulse{display:none}
`;

const ICON_CHIP =
  '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="4" y="4" width="8" height="8" rx="1"/><path d="M6 1v3M10 1v3M6 12v3M10 12v3M1 6h3M1 10h3M12 6h3M12 10h3"/></svg>';

type CardMeta = [string, string, string, string?];
type Panel =
  | [number, number, number, number, "card", CardMeta]
  | [number, number, number, number, "tile", "vision" | "compute" | "metal"]
  | [number, number, number, number, "glass" | "drk"];

const P: Panel[] = [
  [-18.1, 33.5, -34.3, 84.2, "card", ["ic-silver", "YOLOv8", "92.33% mAP@50 • ~20 FPS", "metal"]],
  [-4.9, 29.2, 102, 74.5, "card", ["ic-dark", "Joint Sec.", "CSE Assoc. 2026–27"]],
  [47.3, 38.9, 43.6, 74.1, "card", ["ic-silver", "Qwen 2.5", "Air-gapped local LLM"]],
  [-41.5, 29.6, 86.4, 89.7, "tile", "vision"],
  [44.3, 29, 157.6, 75.6, "tile", "compute"],
  [-103.8, 24, -30, 92, "card", ["ic-dark", "Chandra OCR", "200–300 docs/day"]],
  [112.6, 20.8, -22, 90, "drk"],
  [-105.2, 21, 90.9, 73, "tile", "metal"],
  [-127.3, 16, 72.5, 78, "glass"],
  [115.5, 25, 120, 70, "card", ["ic-silver", "FastAPI", "Redis & PostgreSQL"]],
  [150, 22, -30, 92, "card", ["ic-dark", "XenoArc", "ComfyUI & SDXL SaaS"]],
  [178, 26, 70, 84, "tile", "vision"],
  [-150, 22, -25, 100, "glass"],
  [-175, 18, 150, 50, "glass"],
];

function renderPanelHtml(panel: Panel, widthStr: string, height: number): string {
  const kind = panel[4];
  if (kind === "card") {
    const meta = panel[5];
    const hz = meta[3]
      ? `background:linear-gradient(90deg,rgba(12,14,16,.96) 40%,rgba(23,26,29,.45)),url(${IMG.metal}) center/cover;`
      : "";
    return `<div class="pn glass" style="width:${widthStr}px;height:${height}px;${hz}"><div class="ct"><i class="${meta[0]}">${ICON_CHIP}</i><b style="top:${height / 2 - 21}px">${meta[1]}</b><small style="top:${height / 2 + 4}px">${meta[2]}</small></div></div>`;
  }
  if (kind === "tile") {
    const imgKey = panel[5];
    const pos = imgKey === "compute" ? "70% 100%" : "50% 40%";
    return `<div class="pn tile" style="width:${widthStr}px;height:${height}px;background-image:url(${IMG[imgKey]});background-position:${pos}"></div>`;
  }
  return `<div class="pn ${kind}" style="width:${widthStr}px;height:${height}px"></div>`;
}

export interface OrbitHeroProps {
  brand?: string;
  eyebrow?: string;
  titleLine1?: string;
  titleLine2?: string;
  subtitle?: string;
  primaryCta?: string;
  primaryHref?: string;
  secondaryCta?: string;
  secondaryHref?: string;
  headingLevel?: "h1" | "h2";
  ringSeconds?: number;
  className?: string;
}

export function OrbitHero({
  brand = SITE_CONFIG.brand,
  eyebrow = "CHAPTER 01 — THE INTRODUCTION",
  titleLine1 = "HELLO, I'M",
  titleLine2 = "Rupanarayanan R.",
  subtitle = "Computer Science & Engineering student building applied AI/ML, real-time computer vision, and full-stack systems.\nJoint Secretary, TechMatrix CSE Association — Nandha Engineering College.",
  primaryCta = "Explore Work",
  primaryHref = "#chapter-04",
  secondaryCta = "Full Profile",
  secondaryHref = "/profile",
  headingLevel = "h2",
  ringSeconds = 48,
  className,
}: OrbitHeroProps) {
  const root = useRef<HTMLDivElement>(null);
  const spinRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const updateScale = () => {
      el.style.setProperty("--oh-s", String(el.clientWidth / 1440));
    };
    updateScale();
    const ro = new ResizeObserver(updateScale);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useLayoutEffect(() => {
    const rootEl = root.current;
    const spin = spinRef.current;
    if (!rootEl || !spin) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    if (navigator.webdriver || /[?&]still/.test(location.search) || prefersReduced) {
      rootEl.classList.add("still");
    }

    const R = 342;
    const MAXSTEP = 3.4;
    const SPEED = 360 / ringSeconds;
    spin.innerHTML = "";
    spin.parentNode?.querySelector(".path")?.remove();

    const path = document.createElement("div");
    path.className = "path";
    path.style.cssText = `width:${2 * (R + 3)}px;height:${2 * (R + 3)}px;left:${-(R + 3)}px;top:${-(R + 3)}px;transform:translateY(-52px) rotateX(90deg)`;
    spin.parentNode?.insertBefore(path, spin);

    const panels = P.map((p) => {
      const [phi, arc, y, H] = p;
      const n = Math.ceil(arc / MAXSTEP);
      const d = arc / n;
      const rad = Math.PI / 180;
      const W = R * arc * rad;
      const slice = W / n;
      const chord = 2 * R * Math.sin((d * rad) / 2) + 1.2;
      const el = document.createElement("div");
      let html = "";
      el.className = "pnl";

      for (let i = 0; i < n; i++) {
        const a = phi - arc / 2 + d * (i + 0.5);
        html += `<div class="st" style="width:${chord.toFixed(2)}px;height:${H}px;left:${(-chord / 2).toFixed(2)}px;top:${y - H / 2}px;transform:rotateY(${a.toFixed(3)}deg) translateZ(${(R * Math.cos((d * rad) / 2)).toFixed(2)}px)"><div style="position:absolute;top:0;left:${(-(i * slice) - (chord - slice) / 2).toFixed(2)}px">${renderPanelHtml(p, W.toFixed(1), H)}</div></div>`;
      }
      el.innerHTML = html;
      spin.appendChild(el);
      return { el, phi, back: null as boolean | null };
    });

    const place = (a: number) => {
      spin.style.transform = `rotateY(${a.toFixed(2)}deg)`;
      panels.forEach((p) => {
        const b = Math.cos(((p.phi + a) * Math.PI) / 180) < 0.02;
        if (b !== p.back) {
          p.back = b;
          p.el.classList.toggle("bk", b);
        }
      });
    };

    place(0);
    if (rootEl.classList.contains("still")) return () => path.remove();

    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      place(((now - t0) / 1000) * SPEED);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      path.remove();
    };
  }, [ringSeconds]);

  const sub = subtitle.split("\n");
  const HeadingTag = headingLevel;

  return (
    <div className={`${orbitNewsreader.variable} bg-obsidian`}>
      {/* Desktop & Tablet (md+): Full 3D Orbiting Chrome Hero Stage */}
      <div
        ref={root}
        className={`oh hidden md:block${className ? ` ${className}` : ""}`}
      >
        <style>{CSS}</style>
        <div className="oh-stage">
          <div className="oh-grid" aria-hidden="true" />
          <div className="oh-glow" aria-hidden="true" />

          {/* Top Bar */}
          <div className="abs top-pill in-nav">
            <b>{brand}</b>
            <span>{"//"}</span>
            <span>{eyebrow}</span>
          </div>

          <div className="abs dept-pill in-nav">
            <span className="dept-dot" aria-hidden="true" />
            <span>Joint Secretary — CSE Department (NEC)</span>
          </div>

          <Link className="abs app in-nav" href="#chapter-04">
            Projects <ArrowUpRight />
          </Link>

          {/* Center Headline */}
          <HeadingTag className="abs h1">
            <span className="l1">{titleLine1}</span>
            <span className="l2">{titleLine2}</span>
          </HeadingTag>
          <p className="abs sub">
            {sub.map((line, i) => (
              <span key={i}>
                {i > 0 && <br />}
                {i === 1 ? <strong>{line}</strong> : line}
              </span>
            ))}
          </p>

          <a className="abs btn go" href={primaryHref}>
            {primaryCta} <ArrowDown />
          </a>
          <Link className="abs btn watch" href={secondaryHref}>
            <FileText />
            {secondaryCta}
          </Link>

          {/* Connecting Pulse Lines */}
          <svg className="abs lines" viewBox="0 0 1440 930" aria-hidden="true">
            <path
              className="base"
              style={{ "--len": "240" } as CSSProperties}
              d="M219 446C219 520 262 598 420 612"
            />
            <path
              className="base"
              style={{ "--len": "230" } as CSSProperties}
              d="M1216 548C1214 604 1176 646 1016 662"
            />
            <path className="pulse" d="M219 446C219 520 262 598 420 612" />
            <path className="pulse r" d="M1216 548C1214 604 1176 646 1016 662" />
          </svg>

          {/* Center Animated 3D Chrome Portrait + 3D Orbiting Ring */}
          <div className="abs scene">
            <div className="world">
              <div className="man">
                <ChromePortrait3DClient
                  src={IMG.portrait}
                  alt="RUPANARAYANAN R. animated 3D chrome sculpture portrait"
                />
              </div>
              <div className="ringwrap">
                <div className="orb">
                  <div className="spin" ref={spinRef} />
                </div>
              </div>
            </div>
          </div>

          {/* Left Floating Card: Joint Secretary Leadership */}
          <div className="card cardL">
            <div
              className="float card"
              style={{
                position: "absolute",
                inset: 0,
                boxShadow: "none",
                background: "transparent",
              }}
            >
              <span className="wave" aria-hidden="true">
                <b />
                <b />
                <b />
                <b />
                <b />
              </span>
              <span className="eyebrow">CSE Leadership</span>
              <h4>
                Joint Secretary
                <br />
                CSE Department
              </h4>
              <p>
                TechMatrix Association
                <br />
                2026–27 • NEC Erode
              </p>
            </div>
          </div>

          {/* Right Floating Card: EcoSentinel AI Benchmark */}
          <div className="card cardR">
            <div
              className="float card"
              style={{
                position: "absolute",
                inset: 0,
                boxShadow: "none",
                background: "transparent",
              }}
            >
              <span className="stack" aria-hidden="true">
                <span className="stack-badge">
                  <Eye className="h-4 w-4" />
                </span>
                <span className="stack-tag">Vision AI</span>
              </span>
              <h4>
                EcoSentinel
                <br />
                92.33% mAP@50
              </h4>
              <p>
                ~20 FPS Real-Time
                <br />
                Innovation Day Finalist
              </p>
            </div>
          </div>

          {/* Rotating Metallic Seal */}
          <div className="abs badge" aria-hidden="true">
            <svg className="orb" viewBox="0 0 90 90">
              <defs>
                <path
                  id="oh-circ"
                  d="M45 45m-36 0a36 36 0 1 1 72 0a36 36 0 1 1 -72 0"
                />
              </defs>
              <text>
                <textPath href="#oh-circ" startOffset="0" textLength="222">
                  AI • VISION • DOCUMENT AI • CSE LEADER —
                </textPath>
              </text>
            </svg>
            <svg className="star" viewBox="-15 -15 30 30">
              <path
                d="M0-15C1-4 3-1.6 13 0C3 1.6 1 4 0 15C-1 4-3 1.6-13 0C-3-1.6-1-4 0-15Z"
                fill="#F2F3F4"
              />
            </svg>
          </div>

          {/* Bottom-Left Telemetry */}
          <span className="abs tl-line corner" />
          <p className="abs trusted corner">
            <strong>B.E. CSE (2024–2028)</strong>
            <br />
            CGPA 7.707 / 10 • Erode
          </p>
          <div className="abs tags corner">
            <span>YOLOv8</span>
            <span>Qwen 2.5</span>
            <span>Chandra OCR</span>
            <span>FastAPI</span>
          </div>

          {/* Bottom-Right Signoff */}
          <svg className="abs br-star" viewBox="-11 -12 22 24" aria-hidden="true">
            <path
              d="M0-12C.8-3.2 2.4-1.2 10 0C2.4 1.2.8 3.2 0 12C-.8 3.2-2.4 1.2-10 0C-2.4-1.2-.8-3.2 0-12Z"
              fill="#F2F3F4"
            />
          </svg>
          <span className="abs br-line corner" />
          <p className="abs calm corner">
            Precision.
            <br />
            Execution.
          </p>
        </div>
      </div>

      {/* Mobile (< md): Clean Responsive Chromium Portrait Hero */}
      <div className="chromium-grid-bg px-5 py-12 md:hidden">
        <div className="mx-auto max-w-lg space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gunmetal/70 pb-4">
            <span className="font-mono text-[10px] tracking-[0.22em] text-silver uppercase">
              {brand} {"//"} {SITE_CONFIG.owner}
            </span>
            <span className="border border-silver/35 bg-graphite px-2.5 py-1 font-mono text-[10px] tracking-[0.14em] text-platinum uppercase">
              Joint Secretary • CSE Dept
            </span>
          </div>

          <div>
            <p className="mb-2 font-mono text-[10px] tracking-[0.2em] text-titanium uppercase">
              {eyebrow}
            </p>
            <HeadingTag className="font-display text-4xl leading-[0.98] font-bold tracking-tight text-platinum uppercase">
              {titleLine1}{" "}
              <span className="chrome-text-gradient block font-normal italic">
                {titleLine2}
              </span>
            </HeadingTag>
            <p className="mt-4 text-sm leading-relaxed text-silver">
              AI / ML Engineering, Computer Vision &amp; Document AI.{" "}
              <strong className="text-platinum">
                Joint Secretary, TechMatrix CSE Association (Nandha Engineering College).
              </strong>
            </p>
          </div>

          {/* Animated 3D Chrome Portrait Frame */}
          <div className="chromium-panel relative mx-auto aspect-square max-w-[340px] overflow-hidden">
            <ChromePortrait3DClient
              src={IMG.portrait}
              alt="RUPANARAYANAN R. animated 3D chrome portrait"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-obsidian via-obsidian/65 to-transparent p-4">
              <p className="font-mono text-[10px] tracking-[0.18em] text-platinum uppercase">
                Joint Secretary {"//"} CSE Association
              </p>
            </div>
          </div>

          {/* Mobile Highlight Cards */}
          <div className="grid grid-cols-2 gap-3">
            <div className="chromium-panel p-3.5">
              <div className="flex items-center gap-2 text-platinum">
                <Users className="h-4 w-4 text-silver" aria-hidden="true" />
                <span className="font-mono text-[10px] tracking-[0.14em] uppercase">
                  Leadership
                </span>
              </div>
              <p className="mt-2 font-display text-sm font-semibold text-platinum">
                Joint Secretary
              </p>
              <p className="mt-0.5 text-[11px] text-titanium">
                CSE Dept (2026–27)
              </p>
            </div>

            <div className="chromium-panel p-3.5">
              <div className="flex items-center gap-2 text-platinum">
                <Cpu className="h-4 w-4 text-silver" aria-hidden="true" />
                <span className="font-mono text-[10px] tracking-[0.14em] uppercase">
                  EcoSentinel
                </span>
              </div>
              <p className="mt-2 font-display text-sm font-semibold text-platinum">
                92.33% mAP@50
              </p>
              <p className="mt-0.5 text-[11px] text-titanium">
                ~20 FPS • YOLOv8
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href={primaryHref}
              className="inline-flex items-center justify-center gap-2 border border-platinum bg-platinum px-5 py-3 font-mono text-xs font-semibold tracking-[0.18em] text-obsidian uppercase"
            >
              {primaryCta}
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>
            <Link
              href={secondaryHref}
              className="inline-flex items-center justify-center gap-2 border border-gunmetal bg-graphite px-5 py-3 font-mono text-xs tracking-[0.18em] text-platinum uppercase"
            >
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              {secondaryCta}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default OrbitHero;
