import type { Metadata } from "next";
import { Toaster } from "sonner";
import "./globals.css";
import { ClientShell } from "./client-shell";
import { inter, fraunces } from "./fonts";

export const metadata: Metadata = {
  title: "ClimateOS Africa | The Living Land",
  description:
    "AI-powered operating system for climate resilience, food security, environmental restoration, agricultural finance, and agricultural commerce across Africa.",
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
