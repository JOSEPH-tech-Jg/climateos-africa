"use client";

import { AuthProvider, useAuth } from "@/lib/auth";
import { I18nProvider, useI18n } from "@/lib/i18n";
import { ConsentBanner } from "@/components/ConsentBanner";
import { PwaRegister } from "@/components/PwaRegister";
import { PageViewTracker } from "@/components/PageViewTracker";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";

/**
 * An operator-issued temporary password must be replaced before the rest of
 * the platform is usable. The API enforces this; this gate handles navigation.
 */
function PasswordChangeGate() {
  const { user, loading } = useAuth();
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    if (loading || !user?.mustChangePassword) return;
    if (pathname !== "/account/password") {
      router.replace("/account/password");
    }
  }, [loading, user?.mustChangePassword, pathname, router]);

  return null;
}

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
        <PasswordChangeGate />
        <SkipLink />
        {children}
        <ConsentBanner />
        <PwaRegister />
        <PageViewTracker />
      </AuthProvider>
    </I18nProvider>
  );
}
