"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {}

export const Skeleton = React.forwardRef<HTMLDivElement, SkeletonProps>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("animate-pulse rounded-md bg-white/10", className)} {...props} />
  ),
);
Skeleton.displayName = "Skeleton";

export const SkeletonCircle = React.forwardRef<HTMLDivElement, SkeletonProps>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn("h-4 w-4 animate-pulse rounded-full bg-white/10", className)}
      {...props}
    />
  ),
);
SkeletonCircle.displayName = "SkeletonCircle";

export interface SkeletonRectProps extends SkeletonProps {
  width?: string | number;
  height?: string | number;
}

export const SkeletonRect = React.forwardRef<HTMLDivElement, SkeletonRectProps>(
  ({ className, width = "100%", height = "1rem", style, ...props }, ref) => (
    <div
      ref={ref}
      className={cn("animate-pulse rounded-md bg-white/10", className)}
      style={{ width, height, ...style }}
      {...props}
    />
  ),
);
SkeletonRect.displayName = "SkeletonRect";
