"use client";
// beui.dev/components/motion/button

import Link from "next/link";
import { motion, useReducedMotion, type HTMLMotionProps } from "motion/react";
import { forwardRef, useState } from "react";
import { EASE_IN_OUT } from "@/components/ui/button-metallic-utils/ease";
import { cn } from "@/lib/utils";
import {
  Button,
  type ButtonProps,
  type ButtonSize,
} from "./button-metallic-utils/base";

export interface MetallicButtonProps extends Omit<
  ButtonProps,
  "ripple" | "variant"
> {
  /** Stops the traveling reflection while preserving the chrome rim. */
  paused?: boolean;
}

// GPU CSS animation handles the idle rim drift; hover shimmer runs only while hovered.
const CHROME_SHIMMER = {
  duration: 1.6,
  ease: EASE_IN_OUT,
};

const LINK_SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "h-9 rounded-lg px-3.5 text-xs",
  md: "h-11 rounded-lg px-5 text-sm",
  lg: "h-12 rounded-lg px-6 text-sm",
  icon: "h-9 w-9 rounded-full p-0",
};

function MetallicLayers({
  still,
  hovered,
}: {
  still: boolean;
  hovered: boolean;
}) {
  return (
    <>
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-y-0 left-[-18%] z-0 w-[136%] rounded-[inherit] bg-[linear-gradient(105deg,#111_0%,#737373_14%,#fafafa_26%,#525252_38%,#0a0a0a_50%,#a3a3a3_64%,#fff_75%,#404040_87%,#111_100%)]",
          !still && "chromium-silver-drift"
        )}
      />

      {!still && hovered && (
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-[-58%] z-[1] w-[52%] -skew-x-12 bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.45)_48%,transparent)] opacity-55"
          initial={{ x: "0%" }}
          animate={{ x: "310%" }}
          transition={CHROME_SHIMMER}
        />
      )}

      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-[2px] z-[2] rounded-[inherit] bg-background transition-colors group-hover:bg-muted/40"
      />

      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-[2px] z-[3] rounded-[inherit] shadow-[inset_0_1px_0_rgba(255,255,255,0.28),inset_0_-1px_0_rgba(0,0,0,0.16)]"
      />
    </>
  );
}

export const MetallicButton = forwardRef<
  HTMLButtonElement,
  MetallicButtonProps
>(function MetallicButton(
  {
    size = "md",
    paused = false,
    className,
    children,
    onHoverStart,
    onHoverEnd,
    ...rest
  },
  ref
) {
  const reduce = useReducedMotion();
  const still = paused || Boolean(reduce);
  const [hovered, setHovered] = useState(false);

  return (
    <Button
      ref={ref}
      variant="ghost"
      size={size}
      onHoverStart={(event, info) => {
        setHovered(true);
        onHoverStart?.(event, info);
      }}
      onHoverEnd={(event, info) => {
        setHovered(false);
        onHoverEnd?.(event, info);
      }}
      className={cn(
        "group relative isolate overflow-hidden border-0 bg-transparent text-foreground",
        "hover:bg-transparent hover:text-foreground",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        "shadow-[0_8px_22px_rgba(0,0,0,0.16)]",
        size === "icon" && "rounded-full",
        className
      )}
      {...rest}
    >
      <MetallicLayers still={still} hovered={hovered} />
      <span className="relative z-10 inline-flex items-center justify-center gap-2">
        {children}
      </span>
    </Button>
  );
});

export interface MetallicLinkProps
  extends Omit<HTMLMotionProps<"a">, "children" | "href"> {
  href: string;
  size?: ButtonSize;
  paused?: boolean;
  children: React.ReactNode;
}

const MotionNextLink = motion.create(Link);

export function MetallicLink({
  href,
  size = "md",
  paused = false,
  className,
  children,
  target,
  rel,
  download,
  onHoverStart,
  onHoverEnd,
  ...rest
}: MetallicLinkProps) {
  const reduce = useReducedMotion();
  const still = paused || Boolean(reduce);
  const [hovered, setHovered] = useState(false);

  const sharedClasses = cn(
    "group relative isolate inline-flex cursor-pointer items-center justify-center gap-2 overflow-hidden border-0 bg-transparent font-medium whitespace-nowrap text-foreground no-underline",
    "hover:bg-transparent hover:text-foreground",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
    "shadow-[0_8px_22px_rgba(0,0,0,0.16)]",
    LINK_SIZE_CLASSES[size],
    size === "icon" && "rounded-full",
    className
  );

  const isExternalOrFile =
    href.startsWith("http") ||
    href.startsWith("mailto:") ||
    href.startsWith("tel:") ||
    href.startsWith("#") ||
    Boolean(download);

  if (isExternalOrFile) {
    return (
      <motion.a
        href={href}
        target={target}
        rel={rel}
        download={download}
        onHoverStart={(event, info) => {
          setHovered(true);
          onHoverStart?.(event, info);
        }}
        onHoverEnd={(event, info) => {
          setHovered(false);
          onHoverEnd?.(event, info);
        }}
        className={sharedClasses}
        {...rest}
      >
        <MetallicLayers still={still} hovered={hovered} />
        <span className="relative z-10 inline-flex items-center justify-center gap-2">
          {children}
        </span>
      </motion.a>
    );
  }

  return (
    <MotionNextLink
      href={href}
      target={target}
      rel={rel}
      onHoverStart={(event, info) => {
        setHovered(true);
        onHoverStart?.(event, info);
      }}
      onHoverEnd={(event, info) => {
        setHovered(false);
        onHoverEnd?.(event, info);
      }}
      className={sharedClasses}
      {...rest}
    >
      <MetallicLayers still={still} hovered={hovered} />
      <span className="relative z-10 inline-flex items-center justify-center gap-2">
        {children}
      </span>
    </MotionNextLink>
  );
}

export default MetallicButton;
