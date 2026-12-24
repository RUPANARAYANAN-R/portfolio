import type { Metadata, Viewport } from "next";
import {
  Albert_Sans,
  Geist_Mono,
  Instrument_Serif,
  Space_Grotesk,
} from "next/font/google";
import "@/styles/globals.css";
import { SITE_CONFIG } from "@/data/site";
import { GsapProvider } from "@/components/motion/GsapProvider";
import { ChromiumNav } from "@/components/navigation/ChromiumNav";
import { MotionFooter } from "@/components/navigation/MotionFooter";
import { MeteorGrid } from "@/components/ui/meteor-grid-background";

const albertSans = Albert_Sans({
  variable: "--font-albert-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "http://localhost:3000");

export const viewport: Viewport = {
  themeColor: "#050607",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${SITE_CONFIG.owner} — ${SITE_CONFIG.brand}`,
    template: `%s | ${SITE_CONFIG.owner}`,
  },
  description: SITE_CONFIG.roleStatement,
  keywords: [
    "RUPANARAYANAN R.",
    "AI Engineer",
    "Computer Vision",
    "YOLOv8",
    "Document AI",
    "Next.js",
    "Full-Stack Developer",
    "Nandha Engineering College",
  ],
  openGraph: {
    title: `${SITE_CONFIG.owner} — ${SITE_CONFIG.brand}`,
    description: SITE_CONFIG.roleStatement,
    type: "website",
    locale: "en_US",
    siteName: SITE_CONFIG.owner,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.owner} — ${SITE_CONFIG.brand}`,
    description: SITE_CONFIG.roleStatement,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${albertSans.variable} ${instrumentSerif.variable} ${spaceGrotesk.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-obsidian text-platinum">
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0"
        >
          <MeteorGrid
            backgroundColor="#050607"
            blockColor="#1d2126"
            glowColor="#596169"
            scanColor="#f2f3f4"
            meteorColor="#c8cdd1"
            shardColor="#ffffff"
            keyLightColor="#e5e9ed"
            fieldHeight={1.05}
            waves={2}
            waveDuration={9}
            waveWidth={13}
            waveLift={0.28}
            wallGlow={0.28}
            meteors
            meteorInterval={3.8}
            meteorFlight={2.3}
            clickPulse
            pulseSpeed={16}
            parallax={0.65}
            bloom={0}
            vignette={0.55}
            riseIn
            eventSource="window"
          />
        </div>

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:border focus:border-platinum focus:bg-obsidian focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:text-platinum focus:uppercase"
        >
          Skip to main content
        </a>

        <GsapProvider>
          <ChromiumNav />
          <main id="main-content" className="relative z-10 flex-1">
            {children}
          </main>
          <MotionFooter />
        </GsapProvider>
      </body>
    </html>
  );
}
