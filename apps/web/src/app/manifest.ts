import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "ClimateOS Africa — The Living Land",
    short_name: "ClimateOS",
    description:
      "AI-powered operating system for climate resilience, food security, agricultural finance and commerce across Africa.",
    id: "/",
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "portrait-primary",
    background_color: "#0E081C",
    theme_color: "#1B1030",
    lang: "en",
    dir: "ltr",
    categories: ["weather", "productivity", "finance", "education"],
    icons: [
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
    shortcuts: [
      {
        name: "Live weather",
        short_name: "Weather",
        url: "/climatepulse",
      },
      {
        name: "Ask ClimateAI",
        short_name: "Ask",
        url: "/climateai",
      },
    ],
  };
}
