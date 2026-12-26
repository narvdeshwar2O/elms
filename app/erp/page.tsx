"use client";

import Link from "next/link";
import { Megaphone, UserPlus } from "lucide-react";
import { DashboardKpis } from "@/components/erp/dashboard/kpis";
import { DashboardRecentPanels } from "@/components/erp/dashboard/recent-panels";
import { useErp } from "@/lib/erp-store";
import { TRANSLATIONS, useLanguage } from "@/lib/i18n";

export default function ErpDashboardPage() {
  const { role } = useErp();
  const { lang } = useLanguage();
  const d = TRANSLATIONS[lang].erp.dashboard;

  return (
    <div className="space-y-6">
      <div className="animate-fade-up rounded-2xl sm:rounded-3xl bg-gradient-to-r from-blue-900 via-blue-800 to-sky-700 text-white p-4 sm:p-8 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-wider text-sky-200">
            {d.activeView} {role} {d.portalSuffix}
          </p>
          <h1 className="text-xl sm:text-3xl font-bold mt-1 break-words">{d.welcome}</h1>
          <p className="text-xs sm:text-sm text-blue-100 mt-1.5 max-w-2xl leading-relaxed">{d.desc}</p>
        </div>
        <div className="flex flex-wrap gap-2 sm:gap-2.5 shrink-0">
          <Link href="/erp/notices" className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 rounded-xl bg-white px-4 py-2 text-xs font-semibold text-blue-900 hover:bg-blue-50 transition-colors whitespace-nowrap">
            <Megaphone className="size-3.5" /> {d.postNotice}
          </Link>
          <Link href="/erp/students" className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/30 bg-white/10 px-4 py-2 text-xs font-semibold text-white hover:bg-white/20 transition-colors whitespace-nowrap">
            <UserPlus className="size-3.5" /> {d.addStudent}
          </Link>
        </div>
      </div>

      <div className="animate-fade-up delay-1"><DashboardKpis /></div>
      <div className="animate-fade-up delay-2"><DashboardRecentPanels /></div>
    </div>
  );
}
