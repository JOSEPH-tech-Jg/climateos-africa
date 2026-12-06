import type { Metadata } from "next";
import "./globals.css";
import { SessionProvider } from "@/lib/session";
import { AnalyticsShell } from "@/components/AnalyticsShell";

export const metadata: Metadata = {
  title: "ClimateOS Africa | Analytics Platform",
  description: "BI reports, forecast reports, exports and predictive analytics.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <SessionProvider>
          <AnalyticsShell>{children}</AnalyticsShell>
        </SessionProvider>
      </body>
    </html>
  );
}
