import { OrbitHero } from "@/components/ui/orbit-cards-hero";
import { SITE_CONFIG } from "@/data/site";

const settings = {
  brand: SITE_CONFIG.brand,
  titleLine1: "EVERY STORY",
  titleLine2: "starts somewhere.",
  subtitle:
    "RUPANARAYANAN R. — AI / ML Engineering, Computer Vision & Document AI.\nJoint Secretary, CSE Department Association (Nandha Engineering College).",
  primaryCta: "Explore Story",
  secondaryCta: "Résumé PDF",
  ringSeconds: 48,
};

export function OrbitHeroDemo(props: Partial<typeof settings>) {
  const s = { ...settings, ...props };
  return (
    <div className="w-full bg-obsidian">
      <OrbitHero
        headingLevel="h1"
        brand={s.brand}
        titleLine1={s.titleLine1}
        titleLine2={s.titleLine2}
        subtitle={s.subtitle}
        primaryCta={s.primaryCta}
        secondaryCta={s.secondaryCta}
        ringSeconds={s.ringSeconds}
      />
    </div>
  );
}

export default OrbitHeroDemo;
