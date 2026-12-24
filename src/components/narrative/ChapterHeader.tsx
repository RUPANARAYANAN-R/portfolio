import { AnimatedTypography } from "@/components/motion/AnimatedTypography";

interface ChapterHeaderProps {
  code: string;
  label: string;
  headline: string;
  eyebrow?: string;
}

export function ChapterHeader({
  code,
  label,
  headline,
  eyebrow,
}: ChapterHeaderProps) {
  return (
    <div className="mb-14 md:mb-20">
      <div className="mb-5 flex flex-wrap items-center gap-3">
        <span className="font-mono text-[11px] font-medium tracking-[0.2em] text-platinum/75 uppercase">
          <strong className="font-semibold text-platinum">{code}</strong> / {label}
        </span>
        {eyebrow && (
          <span className="font-mono text-[11px] tracking-[0.2em] text-titanium uppercase">
            · {eyebrow}
          </span>
        )}
      </div>

      <AnimatedTypography
        text={headline}
        as="h2"
        className="max-w-4xl font-display text-3xl leading-[1.06] font-light tracking-[-0.028em] text-platinum sm:text-5xl lg:text-6xl"
      />

      <div className="chromium-hairline mt-10" aria-hidden="true" />
    </div>
  );
}
