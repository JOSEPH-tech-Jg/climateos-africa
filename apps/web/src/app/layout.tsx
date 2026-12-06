import type { Metadata, Viewport } from "next";
import { Toaster } from "sonner";
import "./globals.css";
import { ClientShell } from "./client-shell";
import { inter, fraunces } from "./fonts";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://climateos.africa";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "ClimateOS Africa | The Living Land",
    template: "%s | ClimateOS Africa",
  },
  description:
    "AI-powered operating system for climate resilience, food security, environmental restoration, agricultural finance, and agricultural commerce across Africa.",
  applicationName: "ClimateOS Africa",
  generator: "Next.js",
  referrer: "strict-origin-when-cross-origin",
  keywords: [
    "climate resilience",
    "agriculture",
    "Africa",
    "Kenya",
    "farmers",
    "weather",
    "agricultural finance",
    "carbon",
    "food security",
  ],
  authors: [{ name: "ClimateOS Africa" }],
  creator: "ClimateOS Africa",
  publisher: "ClimateOS Africa",
  formatDetection: {
    telephone: true,
    email: true,
    address: false,
  },
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/icons/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      {
        url: "/icons/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  },
  appleWebApp: {
    capable: true,
    title: "ClimateOS Africa",
    statusBarStyle: "black-translucent",
  },
  openGraph: {
    type: "website",
    siteName: "ClimateOS Africa",
    title: "ClimateOS Africa | The Living Land",
    description:
      "Live weather, crop advice, finance, insurance, markets and carbon for African farmers — even offline.",
    url: siteUrl,
    locale: "en_KE",
    alternateLocale: ["sw_KE"],
  },
  twitter: {
    card: "summary",
    title: "ClimateOS Africa | The Living Land",
    description:
      "Live weather, crop advice, finance, insurance, markets and carbon for African farmers — even offline.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  category: "technology",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  colorScheme: "dark",
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#1B1030" },
    { media: "(prefers-color-scheme: light)", color: "#FFE2A8" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${fraunces.variable}`}>
      <body>
        <ClientShell>{children}</ClientShell>
        <Toaster position="top-right" richColors theme="dark" />
      </body>
    </html>
  );
}
