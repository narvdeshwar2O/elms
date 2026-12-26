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
      <div className="animate-fade-up rounded-3xl bg-gradient-to-r from-blue-900 via-blue-800 to-sky-700 text-white p-6 sm:p-8 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-sky-200">
            {d.activeView} {role} {d.portalSuffix}
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold mt-1">{d.welcome}</h1>
          <p className="text-sm text-blue-100 mt-1.5 max-w-2xl">{d.desc}</p>
        </div>
        <div className="flex flex-wrap gap-2.5 shrink-0">
          <Link href="/erp/notices" className="inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-2 text-xs font-semibold text-blue-900 hover:bg-blue-50 transition-colors">
            <Megaphone className="size-3.5" /> {d.postNotice}
          </Link>
          <Link href="/erp/students" className="inline-flex items-center gap-1.5 rounded-xl border border-white/30 bg-white/10 px-4 py-2 text-xs font-semibold text-white hover:bg-white/20 transition-colors">
            <UserPlus className="size-3.5" /> {d.addStudent}
          </Link>
        </div>
      </div>

      <div className="animate-fade-up delay-1"><DashboardKpis /></div>
      <div className="animate-fade-up delay-2"><DashboardRecentPanels /></div>
    </div>
  );
}
