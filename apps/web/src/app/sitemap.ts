import type { MetadataRoute } from "next";

function siteUrl(): string {
  return (
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
    "https://climateos.africa"
  );
}

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  const now = new Date();

  const routes: Array<{ path: string; priority: number; changeFrequency: "daily" | "weekly" | "monthly" | "yearly" }> = [
    { path: "/", priority: 1, changeFrequency: "daily" },
    { path: "/climatepulse", priority: 0.9, changeFrequency: "daily" },
    { path: "/climateshield", priority: 0.9, changeFrequency: "daily" },
    { path: "/climatelivestock", priority: 0.8, changeFrequency: "weekly" },
    { path: "/climatefinance", priority: 0.8, changeFrequency: "weekly" },
    { path: "/climateinsurance", priority: 0.8, changeFrequency: "weekly" },
    { path: "/climatecarbon", priority: 0.8, changeFrequency: "weekly" },
    { path: "/climatemarket", priority: 0.8, changeFrequency: "daily" },
    { path: "/climatelogistics", priority: 0.7, changeFrequency: "weekly" },
    { path: "/climatewater", priority: 0.8, changeFrequency: "daily" },
    { path: "/climategov", priority: 0.7, changeFrequency: "weekly" },
    { path: "/climatecommunity", priority: 0.7, changeFrequency: "weekly" },
    { path: "/climateai", priority: 0.8, changeFrequency: "weekly" },
    { path: "/products", priority: 0.7, changeFrequency: "monthly" },
    { path: "/solutions/farmers", priority: 0.7, changeFrequency: "monthly" },
    { path: "/solutions/government", priority: 0.7, changeFrequency: "monthly" },
    { path: "/solutions/ngo", priority: 0.7, changeFrequency: "monthly" },
    { path: "/case-studies", priority: 0.6, changeFrequency: "monthly" },
    { path: "/blog", priority: 0.6, changeFrequency: "weekly" },
    { path: "/about", priority: 0.6, changeFrequency: "monthly" },
    { path: "/contact", priority: 0.6, changeFrequency: "yearly" },
    { path: "/request-demo", priority: 0.7, changeFrequency: "monthly" },
    { path: "/privacy", priority: 0.5, changeFrequency: "yearly" },
    { path: "/terms", priority: 0.5, changeFrequency: "yearly" },
    { path: "/security", priority: 0.5, changeFrequency: "yearly" },
  ];

  return routes.map((route) => ({
    url: `${base}${route.path}`,
    lastModified: now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
