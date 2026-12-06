import type { Metadata } from "next";
import "./globals.css";
import { SessionProvider } from "@/lib/session";
import { GovShell } from "@/components/GovShell";

export const metadata: Metadata = {
  title: "ClimateOS Africa | Government Command Center",
  description: "Food security, climate, allocation, disaster response and county rankings.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <SessionProvider>
          <GovShell>{children}</GovShell>
        </SessionProvider>
      </body>
    </html>
  );
}
