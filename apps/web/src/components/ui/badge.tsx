"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "secondary" | "success" | "warning" | "error" | "info";
}

const badgeVariants = (
  variant: NonNullable<BadgeProps["variant"]> = "default",
) => {
  const base =
    "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-semibold";
  const variants = {
    default: "border-white/25 bg-white/10 text-white",
    secondary: "border-white/30 bg-white/8 text-white/90",
    success: "border-[#3DD68C]/45 bg-[#3DD68C]/15 text-[#8BF0BC]",
    warning: "border-[#F6B94A]/50 bg-[#F6B94A]/15 text-[#FFD58A]",
    error: "border-[#FF7A6B]/50 bg-[#FF7A6B]/15 text-[#FFB4AA]",
    info: "border-[#7CC7FF]/50 bg-[#7CC7FF]/15 text-[#B9E4FF]",
  } as const;
  return cn(base, variants[variant]);
};

export const Badge = React.forwardRef<HTMLDivElement, BadgeProps>(
  ({ className, variant = "default", ...props }, ref) => (
    <div ref={ref} className={cn(badgeVariants(variant), className)} {...props} />
  ),
);
Badge.displayName = "Badge";
