"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

const alertVariants = (
  variant: "default" | "success" | "warning" | "error" | "info" = "default",
) => {
  const base = "relative w-full rounded-2xl border p-4 text-sm [&>p]:m-0";
  const variants = {
    default: "border-white/20 bg-white/6 text-white",
    success: "border-[#3DD68C]/45 bg-[#3DD68C]/12 text-[#D6FFEA]",
    warning: "border-[#F6B94A]/50 bg-[#F6B94A]/12 text-[#FFE9BF]",
    error: "border-[#FF7A6B]/50 bg-[#FF7A6B]/12 text-[#FFD9D4]",
    info: "border-[#7CC7FF]/50 bg-[#7CC7FF]/12 text-[#DCF1FF]",
  } as const;
  return cn(base, variants[variant]);
};

interface AlertProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "success" | "warning" | "error" | "info";
  title?: string;
}

export const Alert = React.forwardRef<HTMLDivElement, AlertProps>(
  ({ className, variant = "default", title, children, ...props }, ref) => (
    <div ref={ref} role="alert" className={cn(alertVariants(variant), className)} {...props}>
      {title && <h5 className="mb-1 font-semibold text-white">{title}</h5>}
      <div className="text-white/85">{children}</div>
    </div>
  ),
);
Alert.displayName = "Alert";
