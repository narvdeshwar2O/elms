"use client";

import Link from "next/link";
import { Bell, Menu } from "lucide-react";
import { useErp } from "@/lib/erp-store";
import { LanguageSwitcher, TRANSLATIONS, useLanguage } from "@/lib/i18n";
import { UserRole } from "@/lib/mock-data";

const ROLES: UserRole[] = ["Admin", "Dean", "Faculty", "Finance", "Student"];

export function ErpTopbar({ onOpenMenu }: { onOpenMenu: () => void }) {
  const { role, setRole, notices } = useErp();
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang];

  return (
    <header className="sticky top-0 z-20 h-16 bg-white/95 backdrop-blur border-b border-blue-100 px-3 sm:px-6 flex items-center justify-between gap-2 sm:gap-4">
      <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
        <button
          onClick={onOpenMenu}
          className="lg:hidden rounded-xl border border-slate-200 p-2 text-slate-700 hover:bg-slate-100 shrink-0"
          aria-label="Open navigation"
        >
          <Menu className="size-4" />
        </button>
        <div className="min-w-0">
          <p className="text-xs sm:text-sm font-bold text-slate-900 truncate">{t.brand.fullName}</p>
          <p className="text-[11px] text-blue-700 font-medium hidden md:block truncate">{t.erp.headerSub}</p>
        </div>
      </div>

      <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
        <LanguageSwitcher variant="light" className="hidden sm:inline-flex" />
        <label className="hidden md:flex items-center gap-2 text-xs text-slate-600">
          <span className="font-medium">{t.erp.previewRole}</span>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value as UserRole)}
            className="rounded-lg border border-blue-200 bg-blue-50 px-2.5 py-1.5 text-xs font-semibold text-blue-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
          >
            {ROLES.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </label>
        <Link
          href="/erp/notices"
          className="relative rounded-xl border border-slate-200 p-2 text-slate-600 hover:bg-blue-50 hover:text-blue-700 transition-colors"
          aria-label={t.erp.nav.notices}
        >
          <Bell className="size-4" />
          <span className="absolute -top-1 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-blue-700 px-1 text-[10px] font-bold text-white">
            {notices.length}
          </span>
        </Link>
      </div>
    </header>
  );
}
