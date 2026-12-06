import type { Metadata } from "next";
import "./globals.css";
import { SessionProvider } from "@/lib/session";
import { ConsoleShell } from "@/components/ConsoleShell";

export const metadata: Metadata = {
  title: "ClimateOS Africa | Operations Console",
  description: "Tenant-aware operator console for ClimateOS Africa.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <SessionProvider>
          <ConsoleShell>{children}</ConsoleShell>
        </SessionProvider>
      </body>
    </html>
  );
}
