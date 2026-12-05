"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

type ButtonVariant =
  | "default"
  | "secondary"
  | "outline"
  | "ghost"
  | "danger"
  | "success";
type ButtonSize = "default" | "comfortable" | "large";

const buttonVariants = (
  variant: ButtonVariant = "default",
  size: ButtonSize = "default",
) => {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-pill border font-semibold transition-colors disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-white focus-visible:outline-offset-2";
  const variants: Record<ButtonVariant, string> = {
    default: "border-transparent bg-[#FFE2A8] text-[#1B1030] hover:bg-[#FFD58A]",
    secondary: "border-white/35 bg-white/12 text-white hover:bg-white/20",
    outline: "border-white/45 bg-transparent text-white hover:bg-white/10",
    ghost: "border-transparent bg-transparent text-white hover:bg-white/10",
    danger: "border-transparent bg-[#B3261E] text-white hover:bg-[#9d211a]",
    success: "border-transparent bg-[#2E7D4F] text-white hover:bg-[#276b43]",
  };
  const sizes: Record<ButtonSize, string> = {
    default: "min-h-[44px] px-5 py-2.5 text-sm",
    comfortable: "min-h-[48px] px-6 py-3 text-base",
    large: "min-h-[56px] px-8 py-4 text-base",
  };
  return cn(base, variants[variant], sizes[size]);
};

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  asChild?: boolean;
  variant?: ButtonVariant;
  size?: ButtonSize;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", asChild = false, ...props }, ref) => {
    const classes = cn(buttonVariants(variant, size), className);
    if (asChild && React.isValidElement(props.children)) {
      return React.cloneElement(props.children as React.ReactElement, {
        className: cn(classes, (props.children as React.ReactElement).props?.className),
      });
    }
    return (
      <button
        ref={ref}
        className={classes}
        type={props.type ?? "button"}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";

export { buttonVariants, Button };
