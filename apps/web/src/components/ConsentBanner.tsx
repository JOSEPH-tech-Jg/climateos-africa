"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { X } from "lucide-react";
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
      className="fixed inset-x-0 bottom-0 z-[180] border-t border-white/20 bg-[#0E081C]/95 px-3 pb-[calc(10px+env(safe-area-inset-bottom))] pt-2 text-white shadow-[0_-12px_40px_-24px_rgba(0,0,0,0.9)] backdrop-blur-md sm:px-6"
      role="region"
      aria-label={t("consent.title")}
    >
      <div className="mx-auto flex w-full max-w-scene flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
        <p className="min-w-0 flex-1 text-[11px] leading-snug text-white/75 sm:text-xs">
          <span className="font-semibold text-white">{t("consent.title")}. </span>
          {t("consent.body")}{" "}
          <Link href="/privacy" className="underline hover:text-white">
            Privacy
          </Link>
        </p>
        <div className="flex flex-none items-center gap-2">
          <button
            type="button"
            className="pill-btn primary !min-h-[40px] !px-3 !text-xs"
            onClick={() => choose("granted")}
          >
            {t("consent.accept")}
          </button>
          <button
            type="button"
            className="pill-btn !min-h-[40px] !px-3 !text-xs"
            onClick={() => choose("essential")}
          >
            {t("consent.essential")}
          </button>
          <button
            type="button"
            onClick={() => choose("essential")}
            className="grid h-10 w-10 flex-none place-items-center rounded-full text-white/70 hover:bg-white/10 hover:text-white"
            aria-label={t("nav.close")}
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
