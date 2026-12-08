"use client";

import Link from "next/link";
import { ArrowRight, LogOut, ShieldCheck } from "lucide-react";
import { useAuth } from "@/lib/auth";
import { useI18n } from "@/lib/i18n";
import { roleHome, roleLabel, roleLinks } from "@/lib/roles";

export function RoleDesk() {
  const { user, farmer, logout } = useAuth();
  const { t } = useI18n();

  if (!user) return null;

  const name = farmer?.name || user.fullName || user.email;
  const links = roleLinks(user.role);
  const home = roleHome(user.role);

  return (
    <section
      className="mb-6 rounded-2xl border border-[#FFD58A]/25 bg-[#0E081C]/60 p-3 backdrop-blur-md sm:p-4"
      aria-label={t("desk.title")}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="min-w-0">
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#FFE2A8]">
            {t("desk.title")}
          </p>
          <p className="mt-0.5 truncate text-sm font-semibold text-white">
            {name}
            <span className="ml-2 rounded-full border border-white/20 bg-white/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white/75">
              {roleLabel(user.role)}
            </span>
          </p>
        </div>
        <div className="flex flex-none items-center gap-2">
          <Link
            href="/status"
            className="hidden min-h-[36px] items-center gap-1.5 rounded-full border border-white/20 px-3 text-[11px] font-semibold text-white/75 hover:bg-white/10 sm:inline-flex"
          >
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            {t("desk.status")}
          </Link>
          <button
            type="button"
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-white/20 px-3 text-[11px] font-semibold text-white/75 hover:bg-white/10"
            onClick={() => {
              void logout().then(() => {
                window.location.href = "/";
              });
            }}
          >
            <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
            {t("action.signOut")}
          </button>
        </div>
      </div>

      <p className="mt-1 text-[11px] leading-relaxed text-white/55">{t("desk.subtitle")}</p>

      <div className="mt-2 grid grid-cols-2 gap-1.5 lg:grid-cols-4">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href === home ? home : link.href}
            className="group flex min-h-[52px] min-w-0 items-center gap-2 rounded-xl border border-white/12 bg-white/[0.05] px-2.5 py-2 hover:border-[#FFE2A8]/40 hover:bg-white/10"
          >
            <span className="min-w-0 flex-1">
              <span className="block truncate text-xs font-semibold text-white">
                {link.label}
              </span>
              <span className="block truncate text-[10px] text-white/50">{link.hint}</span>
            </span>
            <ArrowRight
              className="h-3.5 w-3.5 flex-none text-white/30 group-hover:text-[#FFE2A8]"
              aria-hidden="true"
            />
          </Link>
        ))}
      </div>
    </section>
  );
}
