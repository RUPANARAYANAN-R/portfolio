"use client";

import Image from "next/image";

interface ChromePortrait3DClientProps {
  src?: string;
  alt?: string;
  className?: string;
}

export function ChromePortrait3DClient({
  src = "/images/chromium-portrait.jpg",
  alt = "RUPANARAYANAN R. portrait",
  className = "",
}: ChromePortrait3DClientProps) {
  return (
    <div className={`relative h-full w-full ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        preload
        sizes="(max-width: 768px) 340px, 520px"
        className="object-cover object-top"
        style={{
          maskImage:
            "linear-gradient(to bottom, rgba(0,0,0,1) 72%, rgba(0,0,0,0) 100%), radial-gradient(ellipse 80% 90% at 50% 45%, #000 66%, transparent 100%)",
          maskComposite: "intersect",
          WebkitMaskComposite: "source-in",
        }}
      />
    </div>
  );
}
