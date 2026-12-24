"use client";

import { forwardRef, type ReactNode } from "react";
import { motion, type HTMLMotionProps } from "motion/react";
import { cn } from "@/lib/utils";

export type ButtonSize = "sm" | "md" | "lg" | "icon";
export type ButtonVariant = "default" | "ghost" | "outline";

export interface ButtonProps extends Omit<HTMLMotionProps<"button">, "children"> {
  size?: ButtonSize;
  variant?: ButtonVariant;
  ripple?: boolean;
  children?: ReactNode;
}

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "h-9 rounded-lg px-3.5 text-xs",
  md: "h-11 rounded-lg px-5 text-sm",
  lg: "h-12 rounded-lg px-6 text-sm",
  icon: "h-9 w-9 rounded-full p-0",
};

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  default: "bg-platinum text-obsidian hover:bg-silver",
  ghost: "bg-transparent text-foreground hover:bg-muted/40",
  outline: "border border-gunmetal bg-transparent text-foreground hover:border-silver",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    size = "md",
    variant = "default",
    ripple: _ripple,
    type = "button",
    className,
    children,
    ...rest
  },
  ref
) {
  void _ripple;
  return (
    <motion.button
      ref={ref}
      type={type}
      className={cn(
        "inline-flex cursor-pointer items-center justify-center gap-2 font-medium whitespace-nowrap transition-colors disabled:pointer-events-none disabled:opacity-50",
        SIZE_CLASSES[size],
        VARIANT_CLASSES[variant],
        className
      )}
      {...rest}
    >
      {children}
    </motion.button>
  );
});

export default Button;
