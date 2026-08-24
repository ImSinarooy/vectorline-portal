"use client";

import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "ghost" | "danger";
type Size = "sm" | "md";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  icon?: ReactNode;
  iconPosition?: "left" | "right";
}

const variants: Record<Variant, string> = {
  primary:
    "bg-navy-900 text-white border border-navy-900 hover:bg-navy-800 active:bg-navy-950",
  secondary:
    "bg-white text-ink-900 border border-line hover:border-line-strong hover:bg-surface-muted",
  ghost:
    "bg-transparent text-ink-700 border border-transparent hover:bg-surface-sunken",
  danger:
    "bg-white text-state-danger border border-state-danger/30 hover:bg-state-dangerBg",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-3.5 text-[13px] gap-2",
  md: "h-11 px-5 text-sm gap-2.5",
};

export function Button({
  variant = "secondary",
  size = "md",
  icon,
  iconPosition = "left",
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center rounded-control font-medium transition-colors duration-150",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-petrol-500/40 focus-visible:ring-offset-2",
        "disabled:cursor-not-allowed disabled:opacity-50",
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    >
      {icon && iconPosition === "left" ? icon : null}
      {children}
      {icon && iconPosition === "right" ? icon : null}
    </button>
  );
}
