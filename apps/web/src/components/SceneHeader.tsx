"use client";

import { VoiceOrb } from "@/components/VoiceOrb";

export function SceneHeader({
  label,
  sublabel,
  lang,
  onLangChange,
  onMenu,
  onAsk,
  showOrb = true,
}: {
  label: string;
  sublabel?: string;
  lang: "en" | "sw";
  onLangChange: (lang: "en" | "sw") => void;
  onMenu: () => void;
  onAsk?: () => void;
  showOrb?: boolean;
}) {
  return (
    <header className="fixed inset-x-0 top-0 z-40">
      <div className="mx-auto flex w-full max-w-scene items-center justify-between gap-3 px-3 py-3 sm:px-4">
        <a
          href="/"
          className="glass flex min-w-0 items-center gap-3 rounded-full py-1.5 pl-1.5 pr-4"
          aria-label="ClimateOS Africa home"
        >
          <span className="grid h-9 w-9 flex-none place-items-center rounded-full bg-[#FFE2A8] font-bold text-[#1B1030]">
            C
          </span>
          <span className="flex min-w-0 flex-col leading-tight">
            <span className="truncate text-[10px] font-bold uppercase tracking-[0.18em] text-[#FFE2A8]">
              {label}
            </span>
            {sublabel && (
              <span className="truncate text-[11px] text-white/70">{sublabel}</span>
            )}
          </span>
        </a>

        <div className="flex flex-none items-center gap-2">
          <div className="lang-switch" role="group" aria-label="Language">
            <button
              type="button"
              className={lang === "en" ? "active" : ""}
              aria-pressed={lang === "en"}
              onClick={() => onLangChange("en")}
            >
              EN
            </button>
            <button
              type="button"
              className={lang === "sw" ? "active" : ""}
              aria-pressed={lang === "sw"}
              onClick={() => onLangChange("sw")}
            >
              KI
            </button>
          </div>

          {onAsk && (
            <button
              type="button"
              onClick={onAsk}
              className="glass hidden items-center gap-2 rounded-full px-3 py-2 text-xs font-semibold text-white hover:bg-white/15 sm:flex"
              aria-label="Ask a question (Ctrl or Command + K)"
            >
              <span aria-hidden="true">⌘K</span>
              <span className="hidden lg:inline">Ask</span>
            </button>
          )}

          {showOrb && (
            <div className="hidden md:block">
              <VoiceOrb size="desktop" lang={lang} />
            </div>
          )}

          <button
            type="button"
            onClick={onMenu}
            className="glass grid h-11 w-11 place-items-center rounded-full text-white hover:bg-white/15"
            aria-label="All modules"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
