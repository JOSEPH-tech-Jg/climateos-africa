import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatNumber(num: number): string {
  return new Intl.NumberFormat("en-US", {
    notation: "compact",
    compactDisplay: "short",
  }).format(num);
}

export function formatCurrency(amount: number, currency = "KES"): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
  }).format(amount);
}

export function formatDate(date: string | Date): string {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(new Date(date));
}

export function getSeverityColor(severity: string): string {
  switch (severity) {
    case "info": return "text-primary-foreground";
    case "watch": return "text-warning";
    case "warning": return "text-warning";
    case "emergency": return "text-danger";
    default: return "text-primary-foreground";
  }
}

export function getSeverityBg(severity: string): string {
  switch (severity) {
    case "info": return "bg-primary/10 border-primary/20";
    case "watch": return "bg-warning/10 border-warning/20";
    case "warning": return "bg-warning/10 border-warning/20";
    case "emergency": return "bg-danger/10 border-danger/20";
    default: return "bg-primary/10 border-primary/20";
  }
}

export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): T {
  let timeout: NodeJS.Timeout | null = null;
  return ((...args: any[]) => {
    if (timeout) clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  }) as T;
}

export function generateId(): string {
  return Math.random().toString(36).substring(2, 15);
}

export function bytesToSize(bytes: number): string {
  const sizes = ["Bytes", "KB", "MB", "GB", "TB"];
  if (bytes === 0) return "0 Bytes";
  const i = Math.floor(Math.log(bytes) / Math.log(1024));
  return parseFloat((bytes / Math.pow(1024, i)).toFixed(2)) + " " + sizes[i];
}
