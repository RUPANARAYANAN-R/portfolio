import type { Metadata } from "next";
import { StoneHouseScrollHero } from "@/components/ui/stone-house-scroll-hero";

export const metadata: Metadata = {
  title: "Stone House Scroll Experience",
  description:
    "Integrated 21st.dev StoneHouseScrollHero component preview.",
  robots: { index: false, follow: false },
};

export default function StoneHousePage() {
  return (
    <div className="w-full">
      <StoneHouseScrollHero />
    </div>
  );
}
