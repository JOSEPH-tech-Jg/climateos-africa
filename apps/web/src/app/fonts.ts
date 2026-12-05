import { Fraunces, Inter } from "next/font/google";

export const fraunces = Fraunces({
  weight: ["400", "700", "900"],
  variable: "--font-fraunces",
  display: "swap",
  preload: true,
});

export const inter = Inter({
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
  preload: true,
});
