"use client";

import { useEffect, useState } from "react";
import { useI18n } from "@/lib/i18n";
import { getConsent, setConsent } from "@/lib/analytics";

export function ConsentBanner() {
  const { t } = useI18n();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(getConsent() === null);
  }, []);

  if (!visible) return null;

  const choose = (value: "granted" | "essential") => {
    setConsent(value);
    setVisible(false);
  };

  return (
    <div
      className="fixed inset-x-3 bottom-3 z-[180] mx-auto max-w-2xl rounded-2xl border border-white/20 bg-[#0E081C]/95 p-4 text-white shadow-2xl backdrop-blur-md sm:inset-x-6"
      role="dialog"
      aria-label={t("consent.title")}
    >
      <p className="text-sm font-semibold">{t("consent.title")}</p>
      <p className="mt-1 text-xs leading-relaxed text-white/75">{t("consent.body")}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        <button
          type="button"
          className="pill-btn primary"
          onClick={() => choose("granted")}
        >
          {t("consent.accept")}
        </button>
        <button
          type="button"
          className="pill-btn"
          onClick={() => choose("essential")}
        >
          {t("consent.essential")}
        </button>
      </div>
    </div>
  );
}
