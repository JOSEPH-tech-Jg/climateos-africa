"use client";

import * as React from "react";
import * as TogglePrimitive from "@radix-ui/react-toggle";
import { cn } from "@/lib/utils";

const Toggle = React.forwardRef<
  React.ElementRef<typeof TogglePrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof TogglePrimitive.Root>
>(({ className, ...props }, ref) => (
  <TogglePrimitive.Root
    ref={ref}
    className={cn(
      "inline-flex h-11 w-20 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white data-[state=on]:bg-[#FFE2A8] data-[state=on]:text-[#1B1030] disabled:pointer-events-none disabled:opacity-50",
      className,
    )}
    {...props}
  />
));
Toggle.displayName = "Toggle";

export { Toggle };
