import type { Metadata } from "next";
import { OrbitHeroDemo } from "@/components/ui/orbit-cards-hero-demo";

export const metadata: Metadata = {
  title: "Orbit Hero Component Preview",
  description: "Standalone integration preview for OrbitHero in src/components/ui/orbit-cards-hero.tsx.",
  robots: { index: false, follow: false },
};

export default function OrbitDemoPage() {
  return <OrbitHeroDemo />;
}
