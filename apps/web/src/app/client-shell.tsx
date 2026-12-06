"use client";

import { AuthProvider } from "@/lib/auth";
import { I18nProvider, useI18n } from "@/lib/i18n";
import { ConsentBanner } from "@/components/ConsentBanner";
import { PwaRegister } from "@/components/PwaRegister";
import { PageViewTracker } from "@/components/PageViewTracker";

function SkipLink() {
  const { t } = useI18n();
  return (
    <a
      href="#main-content"
      className="skip-link"
      aria-label="Skip to main content"
    >
      {t("nav.skip")}
    </a>
  );
}

export function ClientShell({ children }: { children: React.ReactNode }) {
  return (
    <I18nProvider>
      <AuthProvider>
        <SkipLink />
        {children}
        <ConsentBanner />
        <PwaRegister />
        <PageViewTracker />
      </AuthProvider>
    </I18nProvider>
  );
}
